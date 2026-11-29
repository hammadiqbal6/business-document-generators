import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ADS_TXT_BODY, ADS_TXT_GOOGLE_LINE } from '../src/lib/adsTxt';

const publicAdsTxt = path.resolve('public/ads.txt');

describe('public/ads.txt', () => {
  it('is committed with the exact Google seller line (no BOM, single trailing newline)', () => {
    const buf = fs.readFileSync(publicAdsTxt);
    expect(buf[0]).not.toBe(0xef); // no UTF-8 BOM
    const body = buf.toString('utf8');
    expect(body).toBe(ADS_TXT_BODY);
    expect(body.trimEnd()).toBe(ADS_TXT_GOOGLE_LINE);
    expect(body.endsWith('\n')).toBe(true);
    expect(body.includes('\r')).toBe(false);
  });

  it('matches the constant used by the AdSense audit', () => {
    expect(ADS_TXT_GOOGLE_LINE).toBe(
      'google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0',
    );
  });
});
