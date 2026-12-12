/** Static ESP32 + MAX485 + SHT20 diagram for the Modbus logger. Phase 2 swaps this for an uploaded image or SVG field. */
function Box({ x, y, w, h, t, s }: { x: number; y: number; w: number; h: number; t: string; s: string }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontFamily="var(--f-display)" fontWeight="600" fontSize="15" fill="var(--ink)">{t}</text>
      <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize="12" fill="var(--mute)">{s}</text>
    </>
  )
}

function Wire({ d, c, label, lx, ly }: { d: string; c: string; label: string; lx: number; ly: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={c} strokeWidth="2.5" />
      <text x={lx} y={ly} fontSize="12" fill="var(--mute)" textAnchor="middle">{label}</text>
    </>
  )
}

export function WiringDiagram({ title, note }: { title: string; note: string }) {
  return (
    <svg viewBox="0 0 720 260" role="img" aria-label={title}>
      <Box x={20} y={70} w={170} h={120} t="ESP32" s="DevKit V1" />
      <Box x={290} y={90} w={140} h={80} t="MAX485" s="RS485" />
      <Box x={530} y={90} w={170} h={80} t="SHT20" s="Modbus RTU" />
      <Box x={290} y={200} w={140} h={50} t="MicroSD" s="SPI" />
      <Wire d="M190 110 H290" c="var(--ink)" label="GPIO16 RO" lx={240} ly={102} />
      <Wire d="M190 130 H290" c="#b8a800" label="GPIO17 DI" lx={240} ly={148} />
      <Wire d="M190 160 H250 V150 H290" c="#7a5af8" label="GPIO4 DE/RE" lx={240} ly={178} />
      <Wire d="M430 115 H530" c="#16a34a" label="A" lx={480} ly={108} />
      <Wire d="M430 145 H530" c="#ca8a04" label="B" lx={480} ly={162} />
      <Wire d="M105 190 V225 H290" c="#64748b" label="SPI + CS GPIO5" lx={190} ly={240} />
      <text x="20" y="40" fontFamily="var(--f-display)" fontWeight="600" fontSize="15" fill="var(--ink)">{note}</text>
    </svg>
  )
}
