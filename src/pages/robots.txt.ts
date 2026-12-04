import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

/** Build-time robots.txt — Sitemap origin from PUBLIC_SITE_URL. */
export const GET: APIRoute = () => {
  const origin = siteConfig.siteUrl.replace(/\/$/, '');
  // No Disallow on embeds: they carry noindex + canonical to the tool page.
  // Avoid per-bot Allow-only groups that would cancel Disallows for Googlebot/Bingbot.
  // Do not Disallow hidden/noindex URLs — Google must crawl them to see noindex.
  // Googlebot / Bingbot inherit User-agent: * Allow. AI bots listed explicitly.
  // GPTBot + Google-Extended remain Allow (owner can flip later; note in AGENTS.md).
  const body = `User-agent: *
Allow: /

# AI search / answer engines (allow citations)
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: Applebot
Allow: /
User-agent: Bingbot
Allow: /

# AI model training — allowed (including CCBot / Common Crawl); see AGENTS.md AI search
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: CCBot
Allow: /

Sitemap: ${origin}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
