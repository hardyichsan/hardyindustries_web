import { useId } from 'react'
import type { ArtKind } from '@/lib/types'

/**
 * Black and yellow line drawings used as placeholder project photos.
 * Ported from the approved mockup; real photos come from Payload Media in Phase 2.
 */
function shadow(x: number, y: number, w: number, h: number) {
  return `<ellipse cx="${x + w / 2 + 14}" cy="${y + h + 6}" rx="${w / 2 + 10}" ry="10" fill="#000" opacity=".25"/>`
}

function drawing(kind: ArtKind, id: string, v: number): string {
  const r = v % 2 ? -6 : 0
  switch (kind) {
    case 'board':
      return `${shadow(90, 90, 220, 140)}<g transform="rotate(${r} 200 160)"><rect x="90" y="90" width="220" height="140" rx="8" fill="#0f6e4a"/><rect x="90" y="90" width="220" height="12" rx="6" fill="#139a66"/><rect x="150" y="120" width="100" height="80" rx="4" fill="#d8dde8"/><rect x="160" y="130" width="80" height="60" rx="3" fill="url(#${id}m)" stroke="#9aa6c2"/><text x="200" y="166" text-anchor="middle" font-family="Space Grotesk Variable, sans-serif" font-size="13" fill="#38425c">ESP32</text>${Array.from({ length: 12 }, (_, i) => `<rect x="${104 + i * 16}" y="214" width="8" height="12" fill="#f2c14e"/><rect x="${104 + i * 16}" y="96" width="8" height="10" fill="#f2c14e"/>`).join('')}<rect x="262" y="124" width="36" height="22" rx="3" fill="#222"/><rect x="262" y="160" width="36" height="34" rx="3" fill="#3a3a36"/><circle cx="110" cy="150" r="6" fill="#FFF000"/></g><path d="M310 120 L360 80 M310 200 L370 230" stroke="#fff" stroke-dasharray="4 5" opacity=".6"/><text x="364" y="74" fill="#fff" font-size="12" font-family="Inter Variable, sans-serif" text-anchor="end" opacity=".8">RS485</text><text x="372" y="248" fill="#fff" font-size="12" font-family="Inter Variable, sans-serif" text-anchor="end" opacity=".8">MQTT</text>`
    case 'print':
      return `${shadow(120, 150, 170, 90)}<rect x="60" y="40" width="280" height="14" rx="4" fill="#c9d3f5"/><g transform="translate(${v * 20} 0)"><rect x="170" y="54" width="60" height="44" rx="6" fill="url(#${id}m)"/><path d="M190 98h20l-6 18h-8z" fill="#FFF000"/></g><path d="M120 240 L120 170 Q120 150 140 150 L270 150 Q290 150 290 170 L290 240 Z" fill="url(#${id}m)"/>${Array.from({ length: 14 }, (_, i) => `<line x1="120" x2="290" y1="${236 - i * 6}" y2="${236 - i * 6}" stroke="#8b98c4" stroke-opacity=".45"/>`).join('')}<path d="M120 240 L120 170 Q120 150 140 150 L150 150 L150 240Z" fill="#000" opacity=".12"/><circle cx="250" cy="190" r="14" fill="#3a3a36"/><circle cx="250" cy="190" r="6" fill="#c9d3f5"/><rect x="60" y="240" width="280" height="10" rx="3" fill="#2a2a26"/>`
    case 'laser':
      return `${shadow(110, 120, 190, 120)}<path d="M110 140 L200 110 L300 140 L210 172 Z" fill="#dfe6ff" opacity=".92"/><path d="M110 140 L210 172 L210 250 L110 216 Z" fill="#b9c6f4" opacity=".9"/><path d="M210 172 L300 140 L300 214 L210 250 Z" fill="#94a6ea" opacity=".9"/><path d="M210 172 l0 10 l8 -3 l0 10 l-8 3 l0 10 l8 -3 l0 10 l-8 3 l0 10 l8 -3 l0 10 l-8 3" fill="none" stroke="#fff" stroke-width="2"/><rect x="140" y="160" width="40" height="30" rx="3" fill="#2a2a26" opacity=".55" transform="skewY(18)"/><line x1="255" y1="20" x2="255" y2="126" stroke="#FFF000" stroke-width="3"/><circle cx="255" cy="128" r="6" fill="#ffd2bf"/><rect x="235" y="6" width="40" height="18" rx="4" fill="#c9d3f5"/>`
    case 'rack':
      return `${shadow(130, 50, 140, 200)}<rect x="130" y="50" width="140" height="200" rx="8" fill="#1a1a18"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="142" y="${64 + i * 36}" width="116" height="28" rx="4" fill="url(#${id}m)"/><circle cx="154" cy="${78 + i * 36}" r="4" fill="${i === v % 5 ? '#FFF000' : '#22c27a'}"/>${Array.from({ length: 6 }, (_, j) => `<rect x="${172 + j * 12}" y="${72 + i * 36}" width="8" height="12" rx="1" fill="#8b98c4"/>`).join('')}`).join('')}<path d="M300 90 q30 30 0 60 q-30 30 0 60" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><polyline points="40,220 60,200 75,210 95,170 110,185" fill="none" stroke="#FFF000" stroke-width="3"/>`
    case 'sensor':
      return `${shadow(120, 90, 160, 150)}<rect x="120" y="90" width="160" height="150" rx="18" fill="url(#${id}m)"/><rect x="138" y="108" width="124" height="70" rx="6" fill="#e9ecef" stroke="#9aa6c2"/><text x="200" y="150" text-anchor="middle" font-family="Space Grotesk Variable, sans-serif" font-weight="600" font-size="30" fill="#1a1a18">12</text><text x="200" y="168" text-anchor="middle" font-family="Inter Variable, sans-serif" font-size="10" fill="#566070">PM2.5 µg/m³</text>${Array.from({ length: 5 }, (_, i) => `<rect x="${144 + i * 24}" y="196" width="14" height="28" rx="4" fill="#9aa6c2"/>`).join('')}${[0, 1, 2].map((i) => `<path d="M${40 + i * 8} ${120 + i * 30} q40 -14 70 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`).join('')}<circle cx="262" cy="100" r="5" fill="#FFF000"/>`
    default:
      return `${shadow(80, 150, 240, 80)}<rect x="80" y="150" width="240" height="80" rx="8" fill="url(#${id}m)"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${96 + (i % 3) * 72}" y="${158 + Math.floor(i / 3) * 34}" width="60" height="26" rx="3" fill="#0f6e4a"/><rect x="${100 + (i % 3) * 72}" y="${150 + Math.floor(i / 3) * 34}" width="52" height="8" fill="#1a1a18"/>`).join('')}<path d="M300 60 L240 140" stroke="#c9d3f5" stroke-width="10" stroke-linecap="round"/><path d="M240 140 L232 152" stroke="#FFF000" stroke-width="4" stroke-linecap="round"/>`
  }
}

export function ProjectArt({ kind, variant = 0, label }: { kind: ArtKind; variant?: number; label?: string }) {
  const id = 'a' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const defs = `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1c1a"/><stop offset="1" stop-color="#000000"/></linearGradient><pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#FFF000" stroke-opacity=".09"/></pattern><linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d3f5"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id}b)"/><rect width="400" height="300" fill="url(#${id}p)"/>`
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label ?? kind}
      dangerouslySetInnerHTML={{ __html: defs + drawing(kind, id, variant) }}
    />
  )
}
