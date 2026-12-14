import React from 'react';
import { buildQrMatrix } from '../utils/ticketCanvas';

export function QRCodeSVG({ value = 'VP-TICKET-001', size = 148, className = '' }) {
  const matrix = buildQrMatrix(value);
  const cell = size / 21;

  return (
    <div className={`inline-flex flex-col items-center bg-white p-2.5 border-2 border-ink shadow-hard-xs ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`QR verification code for pass ${value}`}
      >
        <rect width={size} height={size} fill="#FFFFFF" />
        {matrix.map((row, r) =>
          row.map((on, c) =>
            on ? (
              <rect
                key={`${r}-${c}`}
                x={c * cell}
                y={r * cell}
                width={cell + 0.35}
                height={cell + 0.35}
                fill="#121110"
              />
            ) : null
          )
        )}
      </svg>
      <span className="mt-1.5 font-mono text-[10px] font-bold tracking-widest text-[#121110] uppercase">
        {value}
      </span>
    </div>
  );
}
