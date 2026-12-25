import React, { useId } from 'react';

export type HostExpression = 'neutral' | 'happy' | 'curious' | 'focused';

export interface BandanaHostCharacterProps {
  /** Ukuran lebar dan tinggi komponen dalam pixel (default: 400) */
  size?: number;
  /** Nomor frame untuk animasi deterministik (kompatibel dengan Remotion useCurrentFrame) */
  frame?: number;
  /** Frame rate video dalam fps (default: 30) */
  fps?: number;
  /** Status apakah karakter sedang berbicara (animasi lip-sync otomatis) */
  talking?: boolean;
  /** Nilai bukaan mulut manual 0..1 (opsional, menimpa animasi otomatis) */
  mouthOpen?: number;
  /** Nilai energi suara RMS 0..1 untuk efek pantul dan gelombang suara */
  audioEnergy?: number;
  /** Ekspresi wajah host */
  expression?: HostExpression;
  /** Tampilkan bingkai lingkaran biru minimalis di sekitar karakter */
  showHud?: boolean;
  /** Aktifkan gerakan bernapas, kedipan mata, dan pantul halus */
  enableIdleMotion?: boolean;
  /** Class CSS tambahan */
  className?: string;
  /** Inline style tambahan */
  style?: React.CSSProperties;
}

/**
 * BandanaHostCharacter — Komponen avatar host flat-vector minimalis murni (React + SVG).
 * Diadaptasi dari karakter referensi: pria ceria berambut hitam pendek dengan ikat kepala
 * biru royal, janggut dagu rapi, pipi hangat kemerahan, dan kaus lengan panjang hitam arang.
 *
 * Tanpa dependensi eksternal selain React — siap dipakai di Remotion, React, dan Next.js.
 */
export const BandanaHostCharacter: React.FC<BandanaHostCharacterProps> = ({
  size = 400,
  frame = 0,
  fps = 30,
  talking = false,
  mouthOpen,
  audioEnergy,
  expression = 'neutral',
  showHud = true,
  enableIdleMotion = true,
  className,
  style,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const time = frame / Math.max(fps, 1);

  // Energi bicara (manual RMS atau simulasi saat talking=true)
  const autoTalkEnergy = talking
    ? Math.max(
        0.1,
        Math.min(
          1,
          0.45 +
            Math.sin(time * 16.5) * 0.28 +
            Math.sin(time * 22.8 + 1.1) * 0.2 +
            Math.cos(time * 9.5) * 0.08
        )
      )
    : 0;
  const energy = audioEnergy !== undefined ? Math.max(0, Math.min(1, audioEnergy)) : autoTalkEnergy;
  const openAmt = mouthOpen !== undefined ? Math.max(0, Math.min(1, mouthOpen)) : energy;

  // Gerakan bernapas, pantul ritme suara, dan kemiringan halus
  const breatheY = enableIdleMotion ? Math.sin(time * 2.2) * 2.2 : 0;
  const talkBounceY = enableIdleMotion ? -energy * 6.5 : 0;
  const headTilt = enableIdleMotion
    ? Math.sin(time * 1.2) * 1.2 + (talking || energy > 0.1 ? Math.sin(time * 5.2) * 2.0 : 0)
    : 0;

  // Kedipan mata natural tiap ~3.5 detik
  const blinkCycle = time % 3.5;
  const isBlinking = enableIdleMotion && blinkCycle > 3.34 && blinkCycle < 3.47 && openAmt < 0.72;
  const eyeScaleY = isBlinking ? 0.12 : expression === 'happy' ? 0.85 : 1;

  // Posisi alis berdasarkan ekspresi
  const leftBrowY =
    expression === 'curious' ? -5.5 : expression === 'happy' ? -3 : expression === 'focused' ? 3 : -openAmt * 3.5;
  const rightBrowY =
    expression === 'curious' ? -1.5 : expression === 'happy' ? -3 : expression === 'focused' ? 3 : -openAmt * 3.5;
  const leftBrowRot =
    expression === 'curious' ? -7 : expression === 'focused' ? 6 : 0;
  const rightBrowRot =
    expression === 'curious' ? 2 : expression === 'focused' ? -6 : 0;

  // Kurva senyum saat diam
  const smileDepth = expression === 'happy' ? 14 : expression === 'focused' ? 4 : expression === 'curious' ? 6 : 10;

  // Ukuran cincin berdenyut halus mengikuti suara
  const pulseRadius = 216 + (enableIdleMotion ? energy * 10 : 0);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'block', ...style }}
      role="img"
      aria-label="BandanaHostCharacter"
    >
      <defs>
        <clipPath id={`circleClip-${uid}`}>
          <circle cx="256" cy="256" r="198" />
        </clipPath>
      </defs>

      {/* Halo suara halus di luar bingkai */}
      {showHud && (
        <g>
          <circle
            cx="256"
            cy="256"
            r={pulseRadius}
            fill="#3B82F6"
            opacity={0.08 + energy * 0.18}
          />
          <circle
            cx="256"
            cy="256"
            r="212"
            stroke="#2B529E"
            strokeWidth="12"
            fill="#FFFFFF"
          />
          <circle
            cx="256"
            cy="256"
            r="198"
            fill="#E3ECF0"
          />
        </g>
      )}

      {/* Area karakter dalam klip lingkaran */}
      <g clipPath={showHud ? `url(#circleClip-${uid})` : undefined}>
        {/* Tubuh & kaus hitam arang */}
        <g transform={`translate(0 ${breatheY + talkBounceY * 0.55})`}>
          {/* Leher */}
          <path
            d="M 218 320 L 294 320 L 302 390 Q 256 418 210 390 Z"
            fill="#F4B78B"
            stroke="#231F20"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Bayangan bawah dagu */}
          <path
            d="M 220 330 Q 256 368 292 330 L 295 348 Q 256 382 217 348 Z"
            fill="#DE996E"
          />

          {/* Bahu & lengan kaus hitam arang */}
          <path
            d="M 96 476
               Q 112 372 178 358
               L 216 346
               Q 256 388 296 346
               L 334 358
               Q 400 372 416 476 Z"
            fill="#373A3E"
            stroke="#231F20"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Kerah crewneck */}
          <path
            d="M 206 348 Q 256 402 306 348"
            fill="none"
            stroke="#231F20"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 196 353 Q 256 414 316 353"
            fill="none"
            stroke="#4A4E54"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Garis lipatan bahu sederhana */}
          <path d="M 142 396 L 132 456" stroke="#231F20" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          <path d="M 370 396 L 380 456" stroke="#231F20" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
        </g>

        {/* Kepala & ekspresi wajah */}
        <g transform={`translate(256 238) rotate(${headTilt}) translate(-256 ${-238 + breatheY + talkBounceY})`}>
          {/* Telinga kiri & kanan */}
          <path
            d="M 184 228 Q 160 226 164 256 Q 168 282 188 284"
            fill="#F4B78B"
            stroke="#231F20"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 180 242 Q 173 254 179 268"
            stroke="#C98258"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 328 228 Q 352 226 348 256 Q 344 282 324 284"
            fill="#F4B78B"
            stroke="#231F20"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 332 242 Q 339 254 333 268"
            stroke="#C98258"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Bentuk wajah */}
          <path
            d="M 184 218
               Q 184 156 256 156
               Q 328 156 328 218
               Q 328 296 300 322
               Q 278 342 256 342
               Q 234 342 212 322
               Q 184 296 184 218 Z"
            fill="#F9C69C"
            stroke="#231F20"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />

          {/* Pipi hangat kemerahan */}
          <ellipse cx="208" cy="264" rx="22" ry="16" fill="#EF9A7B" opacity="0.52" />
          <ellipse cx="304" cy="264" rx="22" ry="16" fill="#EF9A7B" opacity="0.52" />

          {/* Rambut hitam pendek agak acak-acakan */}
          <path
            d="M 178 228
               L 172 194
               L 184 180
               L 178 164
               L 202 152
               L 198 134
               L 234 128
               L 228 112
               L 264 118
               L 288 106
               L 286 124
               L 322 128
               L 314 148
               L 336 168
               L 328 188
               L 336 226
               L 324 224
               L 324 198
               Q 256 178 188 198
               L 188 224 Z"
            fill="#342E2D"
            stroke="#231F20"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* Ikat kepala / bandana biru royal */}
          <path
            d="M 178 190
               Q 256 154 334 190
               L 330 220
               Q 256 184 182 220 Z"
            fill="#2B62B8"
            stroke="#231F20"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Lipatan halus bandana */}
          <path
            d="M 194 202 Q 256 174 318 202"
            stroke="#4A82DB"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Alis Kiri & Kanan */}
          <g transform={`translate(222 ${224 + leftBrowY}) rotate(${leftBrowRot})`}>
            <path
              d="M -18 2 Q -2 -7 18 1"
              stroke="#231F20"
              strokeWidth="7.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g transform={`translate(290 ${224 + rightBrowY}) rotate(${rightBrowRot})`}>
            <path
              d="M -18 1 Q 2 -7 18 2"
              stroke="#231F20"
              strokeWidth="7.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Mata Kiri */}
          <g transform={`translate(224 244) scale(1 ${eyeScaleY})`}>
            {isBlinking ? (
              <path d="M -14 2 Q 0 10 14 2" stroke="#231F20" strokeWidth="5" strokeLinecap="round" fill="none" />
            ) : (
              <>
                <ellipse cx="0" cy="0" rx="14" ry="9" fill="#FFFFFF" stroke="#231F20" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="6.8" fill="#231F20" />
                <circle cx="-2.4" cy="-2.2" r="2.2" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Mata Kanan */}
          <g transform={`translate(288 244) scale(1 ${eyeScaleY})`}>
            {isBlinking ? (
              <path d="M -14 2 Q 0 10 14 2" stroke="#231F20" strokeWidth="5" strokeLinecap="round" fill="none" />
            ) : (
              <>
                <ellipse cx="0" cy="0" rx="14" ry="9" fill="#FFFFFF" stroke="#231F20" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="6.8" fill="#231F20" />
                <circle cx="-2.4" cy="-2.2" r="2.2" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Hidung */}
          <path
            d="M 244 266 Q 240 278 256 280 Q 272 278 268 266"
            stroke="#231F20"
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Mulut (tertutup tersenyum / terbuka berbicara lip-sync) */}
          <g transform="translate(256 298)">
            {openAmt > 0.1 ? (
              <g>
                <path
                  d={`M -26 -1 Q 0 ${-5 - openAmt * 3} 26 -1 Q 0 ${8 + openAmt * 22} -26 -1 Z`}
                  fill="#6E2429"
                  stroke="#231F20"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Baris gigi atas putih bersih */}
                <path
                  d={`M -18 -1 Q 0 -3 18 -1 L 15 ${4 + openAmt * 4.5} Q 0 ${6 + openAmt * 4} -15 ${4 + openAmt * 4.5} Z`}
                  fill="#FFFFFF"
                />
                {/* Lidah lembut saat terbuka lebar */}
                {openAmt > 0.45 && (
                  <ellipse cx="0" cy={8 + openAmt * 9} rx="12" ry={4 + openAmt * 3.5} fill="#D96B70" />
                )}
              </g>
            ) : (
              <g>
                <path
                  d={`M -28 0 Q 0 ${smileDepth * 1.4} 28 0`}
                  stroke="#231F20"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Garis lesung kecil ujung senyum */}
                <path d="M -32 -4 Q -30 2 -25 4" stroke="#C98258" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M 32 -4 Q 30 2 25 4" stroke="#C98258" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </g>
            )}
          </g>

          {/* Soul patch & janggut dagu rapi */}
          <path d="M 248 313 Q 256 310 264 313 L 260 321 Q 256 323 252 321 Z" fill="#2B2524" />
          <path
            d="M 228 326
               Q 240 320 256 322
               Q 272 320 284 326
               Q 282 346 268 352
               Q 256 356 244 352
               Q 230 346 228 326 Z"
            fill="#2B2524"
            stroke="#231F20"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
};

export default BandanaHostCharacter;
