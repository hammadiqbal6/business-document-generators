import { useEffect, useMemo, useState } from 'react';
import type { ClauseItem, FieldDef, LineItem, ToolDefinition } from '../../data/tools/types';
import { emptyLineItem } from '../../data/tools/line-item-defaults';
import { validateForm } from '../../lib/validation';
import { trackEvent } from '../../lib/analytics';
import { withTodayDateDefaults } from '../../lib/todayDefaults';
import { toolDisclaimerBanner } from '../../lib/disclaimers';
import {
  ESTIMATE_TOOL_SLUG,
  INVOICE_TOOL_SLUG,
  consumeInvoiceHandoff,
  draftStorageKey,
  invoiceHandoffHref,
  isEstimateHandoffUrl,
  mapEstimateToInvoiceValues,
  writeInvoiceHandoff,
} from '../../lib/estimateToInvoiceHandoff';
import { buildDocumentBlocks } from './documentModel';
import './generator.css';

/** Max data-URL size for logos (~384 KiB) so localStorage drafts stay reliable. */
const LOGO_MAX_BYTES = 384 * 1024;

function freshDefaults(tool: ToolDefinition): Record<string, unknown> {
  return withTodayDateDefaults(tool.fields, tool.defaults);
}

interface Props {
  tool: ToolDefinition;
  embed?: boolean;
}

function storageKey(slug: string) {
  return draftStorageKey(slug);
}

/** Omit bulky logo data URLs from share links (still saved in local drafts). */
function valuesForShare(values: Record<string, unknown>): Record<string, unknown> {
  const { companyLogo: _logo, ...rest } = values;
  return rest;
}

function serializeState(values: Record<string, unknown>): string {
  try {
    return btoa(unescape(encodeURIComponent(JSON.stringify(values))));
  } catch {
    return '';
  }
}

function deserializeState(raw: string | null): Record<string, unknown> | null {
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(escape(atob(raw))));
  } catch {
    try {
      return JSON.parse(decodeURIComponent(raw));
    } catch {
      return null;
    }
  }
}

export default function DocumentGenerator({ tool, embed = false }: Props) {
  const [values, setValues] = useState<Record<string, unknown>>(() => freshDefaults(tool));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');
  const [exporting, setExporting] = useState<'pdf' | 'docx' | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    trackEvent('tool_opened', { tool_slug: tool.slug, embed: embed ? '1' : '0' });
  }, [tool.slug, embed]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const base = freshDefaults(tool);
    const params = new URLSearchParams(window.location.search);
    const fromQuery = deserializeState(params.get('d'));
    if (fromQuery) {
      setValues({ ...base, ...fromQuery });
      return;
    }

    // Estimate → invoice handoff: consume one-shot key, then fall back to draft.
    if (tool.slug === INVOICE_TOOL_SLUG) {
      const handoff = consumeInvoiceHandoff();
      if (handoff) {
        setValues({ ...base, ...handoff });
        setStatus(
          isEstimateHandoffUrl(window.location.search, window.location.hash)
            ? 'Loaded from estimate (Convert to invoice). Review dates and payment terms before export.'
            : 'Loaded from estimate handoff. Review dates and payment terms before export.',
        );
        return;
      }
    }

    try {
      const raw = localStorage.getItem(storageKey(tool.slug));
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        setValues({ ...base, ...parsed });
        setStatus(
          tool.slug === INVOICE_TOOL_SLUG &&
            isEstimateHandoffUrl(window.location.search, window.location.hash)
            ? 'Draft restored from estimate handoff (this browser only).'
            : 'Draft restored from this browser.',
        );
        return;
      }
    } catch {
      /* ignore */
    }
    setValues(base);
  }, [tool.slug, tool.defaults, tool.fields]);

  const blocks = useMemo(() => buildDocumentBlocks(tool, values), [tool, values]);

  const sections = useMemo(() => {
    const map = new Map<string, FieldDef[]>();
    for (const field of tool.fields) {
      const key = field.section || 'Details';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(field);
    }
    return [...map.entries()];
  }, [tool.fields]);

  function update(id: string, value: unknown) {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function saveLocal() {
    try {
      localStorage.setItem(storageKey(tool.slug), JSON.stringify(values));
      setSavedFlash(true);
      setStatus('Saved in this browser only (localStorage).');
      window.setTimeout(() => setSavedFlash(false), 1600);
    } catch {
      setStatus('Could not save locally (storage full or blocked).');
    }
  }

  function clearLocal() {
    localStorage.removeItem(storageKey(tool.slug));
    setValues(freshDefaults(tool));
    setStatus('Draft cleared; sample defaults restored with today’s dates.');
  }

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.searchParams.set('d', serializeState(valuesForShare(values)));
    return url.toString();
  }

  function shareUrl() {
    const href = buildShareUrl();
    navigator.clipboard?.writeText(href).then(
      () => {
        trackEvent('tool_copy_share_link', { tool_slug: tool.slug });
        setStatus('Shareable link copied (logo omitted from URL). Canonical page stays unparameterized for SEO.');
      },
      () => {
        trackEvent('tool_copy_share_link', { tool_slug: tool.slug, method: 'fallback' });
        setStatus(href);
      },
    );
  }

  function shareEmail() {
    const href = buildShareUrl();
    const subject = encodeURIComponent(`${tool.documentTitle} from ${tool.shortName}`);
    const body = encodeURIComponent(
      `Here is a draft ${tool.documentTitle.toLowerCase()} (opens in the browser; nothing is uploaded):\n\n${href}\n`,
    );
    trackEvent('tool_share_email', { tool_slug: tool.slug });
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  function convertToInvoice() {
    if (tool.slug !== ESTIMATE_TOOL_SLUG) return;
    if (!runValidation()) return;
    try {
      const mapped = mapEstimateToInvoiceValues(values);
      writeInvoiceHandoff(mapped);
      trackEvent('tool_convert_to_invoice', { tool_slug: tool.slug });
      setStatus('Opening contractor invoice with your line items (localStorage handoff)…');
      window.location.assign(invoiceHandoffHref());
    } catch {
      setStatus('Could not hand off to invoice (storage full or blocked). Try Save locally first.');
    }
  }

  function runValidation(): boolean {
    const list = validateForm(tool.fields, values);
    const map: Record<string, string> = {};
    for (const e of list) map[e.fieldId] = e.message;
    setErrors(map);
    if (list.length) {
      setStatus(list[0].message);
      return false;
    }
    return true;
  }

  async function onExportPdf() {
    if (!runValidation()) return;
    setExporting('pdf');
    setStatus('Loading PDF engine…');
    try {
      const { exportPdf } = await import('./exportPdf');
      await exportPdf(`${tool.slug}.pdf`, blocks);
      setStatus('PDF downloaded.');
      trackEvent('tool_export_pdf', { tool_slug: tool.slug });
      // One conversion signal per successful download (mark as GA4 key event).
      trackEvent('document_downloaded', { tool_slug: tool.slug, export_format: 'pdf' });
    } catch (err) {
      console.error(err);
      setStatus('PDF export failed. Try again or use print.');
    } finally {
      setExporting(null);
    }
  }

  async function onExportDocx() {
    if (!runValidation()) return;
    setExporting('docx');
    setStatus('Loading DOCX engine…');
    try {
      const { exportDocx } = await import('./exportDocx');
      await exportDocx(`${tool.slug}.docx`, blocks);
      setStatus('DOCX downloaded.');
      trackEvent('tool_export_docx', { tool_slug: tool.slug });
      trackEvent('document_downloaded', { tool_slug: tool.slug, export_format: 'docx' });
    } catch (err) {
      console.error(err);
      setStatus('DOCX export failed.');
    } finally {
      setExporting(null);
    }
  }

  function printPreview() {
    window.print();
  }

  const disclaimer = toolDisclaimerBanner(tool);

  return (
    <div className={`generator ${embed ? 'generator--embed' : ''}`}>
      {disclaimer && (
        <p className="generator__legal" role="note">
          {disclaimer}
        </p>
      )}

      <div className="generator__tabs" role="tablist" aria-label="Editor views">
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'edit'}
          onClick={() => setMobileTab('edit')}
        >
          Edit
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'preview'}
          onClick={() => setMobileTab('preview')}
        >
          Preview
        </button>
      </div>

      <div className="generator__layout" data-mobile-tab={mobileTab}>
        <form
          className="generator__form"
          onSubmit={(e) => {
            e.preventDefault();
            void onExportPdf();
          }}
          noValidate
        >
          {sections.map(([section, fields]) => (
            <fieldset key={section} className="generator__section">
              <legend>{section}</legend>
              {fields.map((field) => (
                <FieldControl
                  key={field.id}
                  field={field}
                  value={values[field.id]}
                  error={errors[field.id]}
                  onChange={(v) => update(field.id, v)}
                />
              ))}
            </fieldset>
          ))}

          <div className="generator__actions">
            <button type="button" className="btn btn--primary" onClick={() => void onExportPdf()} disabled={!!exporting}>
              {exporting === 'pdf' ? 'Exporting…' : 'Export PDF'}
            </button>
            <button type="button" className="btn" onClick={() => void onExportDocx()} disabled={!!exporting}>
              {exporting === 'docx' ? 'Exporting…' : 'Export DOCX'}
            </button>
            <button type="button" className="btn" onClick={printPreview}>
              Print
            </button>
            {tool.slug === ESTIMATE_TOOL_SLUG && !embed && (
              <button type="button" className="btn" onClick={convertToInvoice} disabled={!!exporting}>
                Convert to invoice
              </button>
            )}
            <button type="button" className={`btn ${savedFlash ? 'btn--flash' : ''}`} onClick={saveLocal}>
              Save locally
            </button>
            <button type="button" className="btn btn--ghost" onClick={clearLocal}>
              Reset
            </button>
            {!embed && (
              <>
                <button type="button" className="btn btn--ghost" onClick={shareUrl}>
                  Copy share link
                </button>
                <button type="button" className="btn btn--ghost" onClick={shareEmail}>
                  Email share link
                </button>
              </>
            )}
          </div>
          <p className="generator__status" role="status" aria-live="polite" aria-atomic="true">
            {status}
          </p>
          <p className="generator__privacy">
            Privacy: processing stays in your browser. Optional drafts and logos use localStorage on this device
            only—nothing is uploaded to our servers.
            {tool.slug === ESTIMATE_TOOL_SLUG
              ? ' Convert to invoice copies fields into the contractor invoice tool via the same local handoff (?from=estimate#handoff).'
              : ''}
          </p>
        </form>

        <aside className="generator__preview" aria-label="Live document preview">
          <div className="generator__preview-bar">
            <strong id="preview-heading">Live preview</strong>
            <span>Updates as you type</span>
          </div>
          <div
            className="doc-preview"
            id="doc-preview"
            role="region"
            aria-label="Scrollable document preview"
            aria-labelledby="preview-heading"
            aria-live="polite"
            aria-relevant="additions text"
            tabIndex={0}
          >
            {blocks.map((block, i) => (
              <PreviewBlock key={i} block={block} />
            ))}
          </div>
        </aside>
      </div>

      <div className="generator__mobile-bar">
        <button
          type="button"
          className="btn"
          onClick={() => setMobileTab(mobileTab === 'edit' ? 'preview' : 'edit')}
        >
          {mobileTab === 'edit' ? 'Preview' : 'Edit'}
        </button>
        <button type="button" className="btn btn--primary" onClick={() => void onExportPdf()} disabled={!!exporting}>
          {exporting === 'pdf' ? 'Exporting…' : 'Export PDF'}
        </button>
      </div>
    </div>
  );
}

function FieldControl({
  field,
  value,
  error,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  error?: string;
  onChange: (v: unknown) => void;
}) {
  const id = `field-${field.id}`;
  const describedBy = error ? `${id}-error` : field.help ? `${id}-help` : undefined;

  if (field.type === 'lineItems') {
    const items = (value as LineItem[]) || [];
    return (
      <div className="field field--stack">
        <span className="field__label">{field.label}</span>
        <div className="line-items">
          {items.map((item, idx) => (
            <div className="line-items__row" key={idx}>
              <div className="line-items__cell line-items__desc">
                <label htmlFor={`${id}-desc-${idx}`}>Description</label>
                <input
                  id={`${id}-desc-${idx}`}
                  value={item.description}
                  placeholder="Description"
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], description: e.target.value };
                    onChange(next);
                  }}
                />
              </div>
              <div className="line-items__cell">
                <label htmlFor={`${id}-qty-${idx}`}>Qty</label>
                <input
                  id={`${id}-qty-${idx}`}
                  type="number"
                  inputMode="decimal"
                  value={item.quantity}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], quantity: Number(e.target.value) };
                    onChange(next);
                  }}
                />
              </div>
              <div className="line-items__cell">
                <label htmlFor={`${id}-unit-${idx}`}>Unit</label>
                <input
                  id={`${id}-unit-${idx}`}
                  value={item.unit}
                  placeholder="hr / ls"
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], unit: e.target.value };
                    onChange(next);
                  }}
                />
              </div>
              <div className="line-items__cell">
                <label htmlFor={`${id}-rate-${idx}`}>Rate</label>
                <input
                  id={`${id}-rate-${idx}`}
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  value={item.rate}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], rate: Number(e.target.value) };
                    onChange(next);
                  }}
                />
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--icon line-items__remove"
                aria-label={`Remove line ${idx + 1}`}
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                ×
              </button>
            </div>
          ))}
          <button type="button" className="btn" onClick={() => onChange([...items, emptyLineItem()])}>
            Add line
          </button>
        </div>
        {error && (
          <p className="field__error" id={`${id}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }

  if (field.type === 'clauses') {
    const clauses = (value as ClauseItem[]) || [];
    return (
      <div className="field field--stack">
        <span className="field__label">{field.label}</span>
        <div className="clauses">
          {clauses.map((clause, idx) => (
            <div className="clauses__item" key={clause.id}>
              <label className="clauses__toggle">
                <input
                  type="checkbox"
                  checked={clause.enabled}
                  onChange={(e) => {
                    const next = [...clauses];
                    next[idx] = { ...clause, enabled: e.target.checked };
                    onChange(next);
                  }}
                />
                <span>Include</span>
              </label>
              <input
                className="clauses__title"
                value={clause.title}
                aria-label={`Clause ${idx + 1} title`}
                onChange={(e) => {
                  const next = [...clauses];
                  next[idx] = { ...clause, title: e.target.value };
                  onChange(next);
                }}
              />
              <textarea
                rows={4}
                value={clause.body}
                aria-label={`Clause ${idx + 1} body`}
                onChange={(e) => {
                  const next = [...clauses];
                  next[idx] = { ...clause, body: e.target.value };
                  onChange(next);
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === 'checkbox') {
    return (
      <div className="field field--check">
        <label htmlFor={id}>
          <input
            id={id}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
          />
          <span>{field.label}</span>
        </label>
      </div>
    );
  }

  if (field.type === 'logo') {
    return (
      <LogoFieldControl
        id={id}
        field={field}
        value={value}
        error={error}
        describedBy={describedBy}
        onChange={onChange}
      />
    );
  }

  const common = {
    id,
    name: field.id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    required: field.required,
    placeholder: field.placeholder,
    className: error ? 'has-error' : undefined,
  } as const;

  return (
    <div className="field">
      <label htmlFor={id}>{field.label}</label>
      {field.type === 'textarea' ? (
        <textarea
          {...common}
          rows={field.rows || 3}
          value={str(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : field.type === 'select' ? (
        <select {...common} value={str(value)} onChange={(e) => onChange(e.target.value)}>
          {(field.options || []).map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={field.type === 'currency' ? 'number' : field.type}
          inputMode={
            (field.inputMode as React.HTMLAttributes<HTMLInputElement>['inputMode']) ||
            (field.type === 'number' || field.type === 'currency' ? 'decimal' : undefined)
          }
          min={field.min}
          max={field.max}
          step={field.step ?? (field.type === 'currency' ? '0.01' : undefined)}
          value={value == null ? '' : String(value)}
          onChange={(e) =>
            onChange(
              field.type === 'number' || field.type === 'currency'
                ? e.target.value === ''
                  ? ''
                  : Number(e.target.value)
                : e.target.value,
            )
          }
        />
      )}
      {field.help && (
        <p className="field__help" id={`${id}-help`}>
          {field.help}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function str(v: unknown) {
  return v == null ? '' : String(v);
}

function LogoFieldControl({
  id,
  field,
  value,
  error,
  describedBy,
  onChange,
}: {
  id: string;
  field: FieldDef;
  value: unknown;
  error?: string;
  describedBy?: string;
  onChange: (v: unknown) => void;
}) {
  const [localError, setLocalError] = useState('');
  const src = typeof value === 'string' ? value : '';
  const helpId = field.help ? `${id}-help` : undefined;
  const errId = error || localError ? `${id}-error` : undefined;

  return (
    <div className="field field--stack">
      <label htmlFor={id}>{field.label}</label>
      <div className="logo-field">
        <input
          id={id}
          name={field.id}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          aria-describedby={[describedBy, helpId, errId].filter(Boolean).join(' ') || undefined}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (file.size > LOGO_MAX_BYTES) {
              setLocalError('Logo must be under ~375 KB (stays in this browser only).');
              onChange('');
              e.target.value = '';
              return;
            }
            const reader = new FileReader();
            reader.onload = () => {
              const result = typeof reader.result === 'string' ? reader.result : '';
              if (!result.startsWith('data:image/') || result.length > LOGO_MAX_BYTES * 1.4) {
                setLocalError('Could not read that image. Try a smaller PNG or JPEG.');
                onChange('');
                return;
              }
              setLocalError('');
              onChange(result);
            };
            reader.onerror = () => {
              setLocalError('Could not read that image.');
              onChange('');
            };
            reader.readAsDataURL(file);
          }}
        />
        {src ? (
          <div className="logo-field__preview">
            <img src={src} alt="Uploaded logo preview" className="logo-field__img" />
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setLocalError('');
                onChange('');
              }}
            >
              Remove logo
            </button>
          </div>
        ) : null}
      </div>
      {field.help && (
        <p className="field__help" id={helpId}>
          {field.help}
        </p>
      )}
      {(error || localError) && (
        <p className="field__error" id={errId}>
          {error || localError}
        </p>
      )}
    </div>
  );
}

function PreviewBlock({ block }: { block: ReturnType<typeof buildDocumentBlocks>[number] }) {
  // Use non-heading elements so sample/live preview copy does not pollute page H2/H3 hierarchy.
  if (block.type === 'image' && block.src) {
    return (
      <div className="doc-preview__logo">
        <img src={block.src} alt={block.text || 'Company logo'} />
      </div>
    );
  }
  if (block.type === 'heading') return <p className="doc-preview__h">{block.text}</p>;
  if (block.type === 'subheading') return <p className="doc-preview__h3">{block.text}</p>;
  if (block.type === 'paragraph') return <p className="doc-preview__p">{block.text}</p>;
  if (block.type === 'hr') return <hr />;
  if (block.type === 'kv') {
    return (
      <dl className="doc-preview__kv">
        {block.pairs?.map((p) => (
          <div key={p.label}>
            <dt>{p.label}</dt>
            <dd>{p.value}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (block.type === 'table' && block.rows) {
    return (
      <table className="doc-preview__table">
        <tbody>
          {block.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) =>
                i === 0 ? <th key={j}>{cell}</th> : <td key={j}>{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (block.type === 'totals') {
    return (
      <ul className="doc-preview__totals">
        {block.totals?.map((t) => (
          <li key={t.label} className={t.emphasize ? 'is-strong' : undefined}>
            <span>{t.label}</span>
            <span>{t.value}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'clauses') {
    return (
      <div className="doc-preview__clauses">
        {block.clauses?.map((c) => (
          <section key={c.id}>
            <p className="doc-preview__clause-title">
              <strong>{c.title}</strong>
            </p>
            <p>{c.body}</p>
          </section>
        ))}
      </div>
    );
  }
  return null;
}
