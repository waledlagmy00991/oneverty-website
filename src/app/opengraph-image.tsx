/* eslint-disable @next/next/no-img-element */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Oneverty — Enterprise AI Engineering & Custom Model Development';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), 'public', 'images', 'oneverty-logo.png')
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAFCFF',
          padding: '64px 72px',
          border: '1px solid #E2E8F0',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img
            src={logoDataUri}
            alt="Oneverty"
            width={160}
            height={121}
            style={{ objectFit: 'contain' }}
          />
          <div
            style={{
              fontSize: '18px',
              color: '#0052FF',
              backgroundColor: '#E0F2FE',
              padding: '8px 18px',
              borderRadius: '8px',
              fontWeight: 600,
            }}
          >
            oneverty.com
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 700,
              color: '#0F172A',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Enterprise AI built to run in production.
          </div>
          <div style={{ fontSize: '23px', color: '#334155', lineHeight: 1.45 }}>
            Custom ML Models | Enterprise AI Agents | AI Product Engineering | AI Strategy
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E2E8F0',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#334155',
          }}
        >
          <span>Founded by Waleed Elagmy, Founder and CEO</span>
          <span style={{ color: '#0F172A', fontWeight: 600 }}>Bilingual EN / AR</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
