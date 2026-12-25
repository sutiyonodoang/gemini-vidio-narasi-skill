import React, { useId } from 'react';

export type HostExpression = 'neutral' | 'happy' | 'curious' | 'focused';

export interface QlcHostCharacterProps {
  /** Ukuran lebar dan tinggi komponen dalam pixel (default: 400) */
  size?: number;
  /** Nomor frame untuk animasi deterministik (kompatibel dengan Remotion useCurrentFrame) */
  frame?: number;
  /** Frame rate video dalam fps (default: 30) */
  fps?: number;
  /** Apakah karakter sedang berbicara (mengaktifkan animasi lip-sync mulut) */
  talking?: boolean;
  /** Nilai bukaan mulut manual 0..1 (opsional, menimpa animasi otomatis talking) */
  mouthOpen?: number;
  /** Ekspresi wajah host */
  expression?: HostExpression;
  /** Tampilkan lingkaran latar belakang HUD teknologi */
  showHud?: boolean;
  /** Aktifkan gerakan bernapas, kedipan mata, dan rotasi HUD halus */
  enableIdleMotion?: boolean;
  /** Class CSS tambahan */
  className?: string;
  /** Inline style tambahan */
  style?: React.CSSProperties;
}

/**
 * QlcHostCharacter — Komponen karakter host avatar berbasis vektor SVG murni.
 * Diadaptasi dari ilustrasi profil IT: pria berambut hitam pendek, kemeja putih
 * di atas kaus merah marun, janggut dagu rapi, kacamata hitam menggantung di
 * leher dengan tali, dan latar belakang HUD sirkuit siber biru-cyan-ungu.
 *
 * Tanpa dependensi eksternal selain React — siap dipakai di Remotion maupun React/Next.js.
 */
export const QlcHostCharacter: React.FC<QlcHostCharacterProps> = ({
  size = 400,
  frame = 0,
  fps = 30,
  talking = false,
  mouthOpen,
  expression = 'neutral',
  showHud = true,
  enableIdleMotion = true,
  className,
  style,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const time = frame / Math.max(fps, 1);

  // Gerakan halus bernapas & mengangguk
  const breatheY = enableIdleMotion ? Math.sin(time * 2.1) * 2.2 : 0;
  const headTilt = enableIdleMotion
    ? Math.sin(time * 1.15) * 1.1 + (talking ? Math.sin(time * 5.2) * 1.3 : 0)
    : 0;
  const headBobY = enableIdleMotion
    ? Math.sin(time * 2.1 - 0.5) * 1.6 + (talking ? Math.abs(Math.sin(time * 6.5)) * -1.4 : 0)
    : 0;

  // Kedipan mata natural tiap ~3.6 detik
  const blinkCycle = time % 3.6;
  const isBlinking = enableIdleMotion && blinkCycle > 3.44 && blinkCycle < 3.58;
  const eyeScaleY = isBlinking ? 0.1 : expression === 'happy' ? 0.85 : 1;

  // Rotasi lembut cincin HUD
  const hudRotSlow = enableIdleMotion ? (time * 10) % 360 : 0;
  const hudRotReverse = enableIdleMotion ? (-time * 14) % 360 : 0;
  const chipPulse = enableIdleMotion ? 0.72 + Math.sin(time * 3.4) * 0.28 : 0.9;

  // Bukaan mulut (manual atau animasi berbicara deterministik)
  const autoTalkAmount = talking
    ? Math.max(
        0.08,
        Math.min(
          1,
          0.42 +
            Math.sin(time * 16.5) * 0.28 +
            Math.sin(time * 23.1 + 1.3) * 0.2 +
            Math.cos(time * 9.2) * 0.1
        )
      )
    : 0;
  const openAmt = mouthOpen !== undefined ? Math.max(0, Math.min(1, mouthOpen)) : autoTalkAmount;

  // Posisi alis berdasarkan ekspresi
  const leftBrowY =
    expression === 'curious' ? -5.5 : expression === 'happy' ? -3 : expression === 'focused' ? 2.5 : 0;
  const rightBrowY =
    expression === 'curious' ? -1.5 : expression === 'happy' ? -3 : expression === 'focused' ? 2.5 : 0;
  const leftBrowRot =
    expression === 'curious' ? -6 : expression === 'focused' ? 6 : expression === 'happy' ? -2 : 0;
  const rightBrowRot =
    expression === 'curious' ? 2 : expression === 'focused' ? -6 : expression === 'happy' ? 2 : 0;

  // Bentuk mulut dasar
  const smileCurve = expression === 'happy' ? 14 : expression === 'focused' ? 2 : expression === 'curious' ? 4 : 7;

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
      aria-label="QlcHostCharacter"
    >
      <defs>
        {/* Klip lingkaran avatar */}
        <clipPath id={`clip-${uid}`}>
          <circle cx="256" cy="256" r="232" />
        </clipPath>

        {/* Latar belakang radial HUD */}
        <radialGradient id={`bg-${uid}`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#0f3d73" />
          <stop offset="45%" stopColor="#09214d" />
          <stop offset="78%" stopColor="#051332" />
          <stop offset="100%" stopColor="#02081c" />
        </radialGradient>

        {/* Gradien cincin luar cyan-ungu */}
        <linearGradient id={`ringGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="42%" stopColor="#22d3ee" />
          <stop offset="70%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>

        {/* Efek glow cyan */}
        <filter id={`glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Gradien kulit wajah & leher */}
        <radialGradient id={`skinFace-${uid}`} cx="48%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#ebb68e" />
          <stop offset="55%" stopColor="#d99a6c" />
          <stop offset="100%" stopColor="#b8764c" />
        </radialGradient>

        <linearGradient id={`skinNeck-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b5744a" />
          <stop offset="40%" stopColor="#d08f63" />
          <stop offset="100%" stopColor="#bd7d53" />
        </linearGradient>

        <linearGradient id={`noseGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c9855a" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#f2c49f" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c9855a" stopOpacity="0.65" />
        </linearGradient>

        {/* Gradien rambut */}
        <linearGradient id={`hairGrad-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#35383f" />
          <stop offset="50%" stopColor="#1f2228" />
          <stop offset="100%" stopColor="#111317" />
        </linearGradient>

        {/* Gradien kemeja putih */}
        <linearGradient id={`shirtGrad-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4f6fa" />
          <stop offset="58%" stopColor="#e2e7f0" />
          <stop offset="100%" stopColor="#c8d0de" />
        </linearGradient>

        <linearGradient id={`shirtShadow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dbe1ec" />
          <stop offset="100%" stopColor="#b8c2d4" />
        </linearGradient>

        {/* Kaus dalam merah marun */}
        <linearGradient id={`innerTee-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9d2f3c" />
          <stop offset="100%" stopColor="#6f1b25" />
        </linearGradient>

        {/* Lensa kacamata */}
        <linearGradient id={`lensGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#bae6fd" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.72" />
        </linearGradient>

        {/* Gradasi iris mata */}
        <radialGradient id={`irisGrad-${uid}`} cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#6c452c" />
          <stop offset="70%" stopColor="#3d2415" />
          <stop offset="100%" stopColor="#23140b" />
        </radialGradient>

        {/* Gradasi cahaya ungu lembut di bahu kanan */}
        <linearGradient id={`rimRight-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0.45" />
        </linearGradient>

        {/* Gradasi cahaya cyan lembut di bahu kiri */}
        <linearGradient id={`rimLeft-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38e8ff" stopOpacity="0" />
          <stop offset="100%" stopColor="#38e8ff" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <g clipPath={showHud ? `url(#clip-${uid})` : undefined}>
        {/* === LATAR BELAKANG TECH HUD === */}
        {showHud && (
          <g>
            <circle cx="256" cy="256" r="232" fill={`url(#bg-${uid})`} />

            {/* Cincin HUD statis tipis */}
            <circle
              cx="256"
              cy="256"
              r="214"
              stroke={`url(#ringGrad-${uid})`}
              strokeWidth="1.8"
              opacity="0.75"
            />
            <circle
              cx="256"
              cy="256"
              r="202"
              stroke="#38bdf8"
              strokeWidth="1"
              strokeDasharray="6 10"
              opacity="0.45"
            />
            <circle
              cx="256"
              cy="256"
              r="142"
              stroke="#38e8ff"
              strokeWidth="1.4"
              opacity="0.28"
            />

            {/* Segmen cincin luar berputar pelan */}
            <g transform={`rotate(${hudRotSlow} 256 256)`} filter={`url(#glow-${uid})`}>
              <path
                d="M 140 76 A 208 208 0 0 1 256 48"
                stroke="#38f3ff"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d="M 455 210 A 208 208 0 0 1 440 345"
                stroke="#38e8ff"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.88"
              />
              <path
                d="M 60 290 A 208 208 0 0 1 68 180"
                stroke="#38f3ff"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.9"
              />
            </g>

            {/* Segmen dalam berputar berlawanan */}
            <g transform={`rotate(${hudRotReverse} 256 256)`}>
              <path
                d="M 295 112 A 148 148 0 0 1 395 210"
                stroke="#a855f7"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M 118 308 A 148 148 0 0 1 112 205"
                stroke="#38e8ff"
                strokeWidth="2"
                strokeDasharray="18 8 4 8"
                opacity="0.65"
              />
            </g>

            {/* Jalur sirkuit kiri */}
            <g stroke="#38bdf8" strokeWidth="1.8" opacity="0.65" strokeLinecap="round">
              <polyline points="78,220 120,220 132,232 162,232" fill="none" />
              <circle cx="74" cy="220" r="3.5" fill="#09214d" stroke="#38e8ff" strokeWidth="2" />
              <polyline points="86,272 118,272 130,260 156,260" fill="none" />
              <rect x="78" y="268" width="8" height="8" fill="#09214d" stroke="#38e8ff" strokeWidth="1.6" />
              <rect x="112" y="236" width="4" height="4" fill="#38e8ff" />
              <rect x="120" y="236" width="4" height="4" fill="#38e8ff" />
              <rect x="128" y="236" width="4" height="4" fill="#38e8ff" />
            </g>

            {/* Jalur sirkuit kanan */}
            <g stroke="#38bdf8" strokeWidth="1.8" opacity="0.65" strokeLinecap="round">
              <polyline points="354,142 374,142 374,168" fill="none" />
              <polyline points="384,126 384,158" fill="none" />
              <polyline points="348,256 386,256 402,272 426,272" fill="none" />
              <circle cx="430" cy="272" r="3.5" fill="#09214d" stroke="#38e8ff" strokeWidth="2" />
              <polyline points="366,356 366,304 378,292" fill="none" />
              <circle cx="378" cy="288" r="3" fill="#38e8ff" />
              <polyline points="382,368 382,320 394,308" fill="none" />
              <circle cx="394" cy="304" r="3" fill="#38e8ff" />
              <polyline points="396,352 396,332 406,322" fill="none" />
              <circle cx="408" cy="318" r="3" fill="#38e8ff" />
            </g>

            {/* Ikon Microchip Kiri */}
            <g transform="translate(106 300)" opacity={chipPulse} filter={`url(#glow-${uid})`}>
              <rect x="6" y="6" width="26" height="26" rx="4" fill="#0c4a6e" stroke="#38f3ff" strokeWidth="2.2" />
              <rect x="12" y="12" width="14" height="14" rx="2" fill="#38e8ff" opacity="0.65" />
              {/* Pin */}
              <g stroke="#38e8ff" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="0" x2="12" y2="5" />
                <line x1="19" y1="0" x2="19" y2="5" />
                <line x1="26" y1="0" x2="26" y2="5" />
                <line x1="12" y1="33" x2="12" y2="38" />
                <line x1="19" y1="33" x2="19" y2="38" />
                <line x1="26" y1="33" x2="26" y2="38" />
                <line x1="0" y1="12" x2="5" y2="12" />
                <line x1="0" y1="19" x2="5" y2="19" />
                <line x1="0" y1="26" x2="5" y2="26" />
                <line x1="33" y1="12" x2="38" y2="12" />
                <line x1="33" y1="19" x2="38" y2="19" />
                <line x1="33" y1="26" x2="38" y2="26" />
              </g>
            </g>

            {/* Ikon Microchip Kanan (lebih kecil) */}
            <g transform="translate(402 224) scale(0.7)" opacity={chipPulse} filter={`url(#glow-${uid})`}>
              <rect x="6" y="6" width="26" height="26" rx="4" fill="#0c4a6e" stroke="#38f3ff" strokeWidth="2.2" />
              <rect x="12" y="12" width="14" height="14" rx="2" fill="#38e8ff" opacity="0.65" />
              <g stroke="#38e8ff" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="0" x2="12" y2="5" />
                <line x1="19" y1="0" x2="19" y2="5" />
                <line x1="26" y1="0" x2="26" y2="5" />
                <line x1="12" y1="33" x2="12" y2="38" />
                <line x1="19" y1="33" x2="19" y2="38" />
                <line x1="26" y1="33" x2="26" y2="38" />
                <line x1="0" y1="12" x2="5" y2="12" />
                <line x1="0" y1="19" x2="5" y2="19" />
                <line x1="0" y1="26" x2="5" y2="26" />
                <line x1="33" y1="12" x2="38" y2="12" />
                <line x1="33" y1="19" x2="38" y2="19" />
                <line x1="33" y1="26" x2="38" y2="26" />
              </g>
            </g>

            {/* Simbol Kode & Biner */}
            <text
              x="140"
              y="152"
              fill="#7dd3fc"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="24"
              fontWeight="700"
              opacity="0.72"
            >
              {'{}'}
            </text>
            <text
              x="92"
              y="188"
              fill="#67e8f9"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="28"
              fontWeight="700"
              opacity="0.82"
              filter={`url(#glow-${uid})`}
            >
              {'</>'}
            </text>
            <text
              x="336"
              y="130"
              fill="#7dd3fc"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="22"
              fontWeight="700"
              opacity="0.78"
            >
              01
            </text>
            <text
              x="384"
              y="196"
              fill="#7dd3fc"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="20"
              fontWeight="700"
              opacity="0.74"
            >
              10
            </text>
          </g>
        )}

        {/* === TUBUH & PAKAIAN === */}
        <g transform={`translate(0 ${breatheY})`}>
          {/* Leher */}
          <path
            d="M 214 318 L 298 318 L 306 392 Q 256 418 206 392 Z"
            fill={`url(#skinNeck-${uid})`}
          />
          {/* Bayangan dagu di leher */}
          <path
            d="M 214 328 Q 256 376 298 328 L 298 352 Q 256 392 214 352 Z"
            fill="#8c5332"
            opacity="0.38"
          />

          {/* Kaus dalam merah marun */}
          <path
            d="M 206 364 Q 256 436 306 364 L 308 424 L 204 424 Z"
            fill={`url(#innerTee-${uid})`}
          />
          {/* Kerah rib kaus dalam */}
          <path
            d="M 212 368 Q 256 426 300 368"
            stroke="#58141c"
            strokeWidth="6"
            fill="none"
            opacity="0.65"
          />

          {/* Kemeja putih (bahu & badan) */}
          <path
            d="M 88 512 L 96 422 Q 100 388 134 374 L 194 350 L 208 366 L 256 434 L 304 366 L 318 350 L 378 374 Q 412 388 416 422 L 424 512 Z"
            fill={`url(#shirtGrad-${uid})`}
          />
          {/* Lipatan halus bahu & dada */}
          <path
            d="M 142 396 Q 134 452 146 512"
            stroke="#cbd5e1"
            strokeWidth="3"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M 370 396 Q 378 452 366 512"
            stroke="#cbd5e1"
            strokeWidth="3"
            fill="none"
            opacity="0.7"
          />
          {/* Cahaya rim cyan kiri & ungu kanan */}
          <path
            d="M 88 512 L 96 422 Q 100 388 134 374 L 154 366 L 136 512 Z"
            fill={`url(#rimLeft-${uid})`}
          />
          <path
            d="M 424 512 L 416 422 Q 412 388 378 374 L 358 366 L 376 512 Z"
            fill={`url(#rimRight-${uid})`}
          />

          {/* Placket tengah kemeja + kancing */}
          <path d="M 244 424 L 268 424 L 268 512 L 244 512 Z" fill="#e8edf5" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="256" cy="442" r="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="254.5" cy="441" r="0.9" fill="#64748b" />
          <circle cx="257.5" cy="441" r="0.9" fill="#64748b" />
          <circle cx="254.5" cy="443.5" r="0.9" fill="#64748b" />
          <circle cx="257.5" cy="443.5" r="0.9" fill="#64748b" />

          {/* Kerah kemeja kiri & kanan */}
          <path
            d="M 192 346 Q 186 382 222 414 L 246 426 Q 214 388 206 340 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.4"
          />
          <path
            d="M 320 346 Q 326 382 290 414 L 266 426 Q 298 388 306 340 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.4"
          />
          {/* Bayangan dalam kerah */}
          <path
            d="M 194 348 L 178 366 Q 198 402 226 418"
            stroke={`url(#shirtShadow-${uid})`}
            strokeWidth="4"
            fill="none"
            opacity="0.6"
          />
          <path
            d="M 318 348 L 334 366 Q 314 402 286 418"
            stroke={`url(#shirtShadow-${uid})`}
            strokeWidth="4"
            fill="none"
            opacity="0.6"
          />

          {/* Tali & kacamata hitam menggantung di leher */}
          <g>
            {/* Tali lanyard */}
            <path
              d="M 192 348 Q 180 412 178 460"
              stroke="#1e2229"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 320 348 Q 332 412 334 460"
              stroke="#1e2229"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Ujung gagang kacamata */}
            <rect x="174" y="452" width="8" height="14" rx="2" fill="#475569" />
            <rect x="330" y="452" width="8" height="14" rx="2" fill="#475569" />

            {/* Frame kacamata */}
            <rect
              x="176"
              y="456"
              width="72"
              height="26"
              rx="8"
              fill={`url(#lensGrad-${uid})`}
              stroke="#181b22"
              strokeWidth="5.5"
            />
            <rect
              x="264"
              y="456"
              width="72"
              height="26"
              rx="8"
              fill={`url(#lensGrad-${uid})`}
              stroke="#181b22"
              strokeWidth="5.5"
            />
            {/* Bridge hidung kacamata */}
            <path d="M 248 464 Q 256 460 264 464" stroke="#181b22" strokeWidth="5.5" fill="none" />
            {/* Pantulan kaca */}
            <path d="M 186 474 L 204 462" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M 274 474 L 292 462" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </g>
        </g>

        {/* === KEPALA & WAJAH === */}
        <g transform={`translate(256 244) rotate(${headTilt}) translate(-256 ${-244 + headBobY})`}>
          {/* Telinga kiri & kanan */}
          <g>
            <path
              d="M 178 232 Q 158 230 160 260 Q 162 288 184 294"
              fill="#d28f62"
              stroke="#a8663e"
              strokeWidth="1.5"
            />
            <path
              d="M 176 246 Q 168 254 172 272"
              stroke="#9e5e38"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            <path
              d="M 334 232 Q 354 230 352 260 Q 350 288 328 294"
              fill="#d28f62"
              stroke="#a8663e"
              strokeWidth="1.5"
            />
            <path
              d="M 336 246 Q 344 254 340 272"
              stroke="#9e5e38"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
          </g>

          {/* Bentuk kepala / wajah */}
          <path
            d="M 178 228 Q 174 152 256 142 Q 338 152 334 228 Q 332 292 316 322 Q 294 358 256 364 Q 218 358 196 322 Q 180 292 178 228 Z"
            fill={`url(#skinFace-${uid})`}
          />

          {/* Garis dahi halus */}
          <path d="M 216 184 Q 256 178 296 184" stroke="#b5744a" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.32" />
          <path d="M 224 196 Q 256 192 288 196" stroke="#b5744a" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.25" />

          {/* Bintik halus pipi (freckles) */}
          <g fill="#a6643c" opacity="0.32">
            <circle cx="204" cy="264" r="1.4" />
            <circle cx="212" cy="268" r="1.2" />
            <circle cx="219" cy="263" r="1.1" />
            <circle cx="208" cy="274" r="1" />
            <circle cx="295" cy="264" r="1.2" />
            <circle cx="304" cy="268" r="1.4" />
            <circle cx="309" cy="261" r="1" />
            <circle cx="298" cy="274" r="1.1" />
          </g>

          {/* Rambut hitam pendek natural */}
          <path
            d="M 176 238
               Q 166 192 178 164
               Q 188 140 218 128
               Q 234 114 258 118
               Q 284 116 306 130
               Q 332 146 338 176
               Q 342 206 334 238
               L 328 214
               Q 324 176 310 162
               Q 286 150 256 152
               Q 226 150 202 164
               Q 188 180 184 218 Z"
            fill={`url(#hairGrad-${uid})`}
          />
          {/* Helai rambut depan sedikit belah samping */}
          <path
            d="M 218 134 Q 246 118 278 126 Q 302 132 320 156 Q 292 144 268 144 Q 244 146 218 158 Q 226 144 218 134 Z"
            fill="#2b2f38"
          />
          <path
            d="M 232 128 Q 252 114 266 122"
            stroke="#4b5563"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />

          {/* Alis Kiri & Kanan */}
          <g transform={`translate(216 ${222 + leftBrowY}) rotate(${leftBrowRot})`}>
            <path
              d="M -22 2 Q -2 -8 22 0 Q 2 -2 -22 6 Z"
              fill="#2c221b"
              opacity="0.92"
            />
          </g>
          <g transform={`translate(296 ${222 + rightBrowY}) rotate(${rightBrowRot})`}>
            <path
              d="M -22 0 Q 2 -8 22 2 Q -2 -2 -22 4 Z"
              fill="#2c221b"
              opacity="0.92"
            />
          </g>

          {/* Mata Kiri */}
          <g transform={`translate(218 244) scale(1 ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="18" ry="9.5" fill="#fdfaf7" />
            <circle cx="0" cy="0.5" r="8.2" fill={`url(#irisGrad-${uid})`} />
            <circle cx="0" cy="0.5" r="4" fill="#120a06" />
            {/* Catchlight */}
            <circle cx="-2.8" cy="-2.2" r="2.2" fill="#ffffff" />
            <circle cx="2.5" cy="2" r="0.9" fill="#ffffff" opacity="0.7" />
            {/* Kelopak atas */}
            <path d="M -20 -1 Q 0 -13 20 -1" stroke="#2d1d14" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M -18 -7 Q 0 -16 17 -8" stroke="#9e623d" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.6" />
          </g>

          {/* Mata Kanan */}
          <g transform={`translate(294 244) scale(1 ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="18" ry="9.5" fill="#fdfaf7" />
            <circle cx="0" cy="0.5" r="8.2" fill={`url(#irisGrad-${uid})`} />
            <circle cx="0" cy="0.5" r="4" fill="#120a06" />
            {/* Catchlight */}
            <circle cx="-2.8" cy="-2.2" r="2.2" fill="#ffffff" />
            <circle cx="2.5" cy="2" r="0.9" fill="#ffffff" opacity="0.7" />
            {/* Kelopak atas */}
            <path d="M -20 -1 Q 0 -13 20 -1" stroke="#2d1d14" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M -17 -8 Q 0 -16 18 -7" stroke="#9e623d" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.6" />
          </g>

          {/* Hidung */}
          <g>
            <path
              d="M 248 242 L 245 278 Q 256 286 267 278 L 264 242 Z"
              fill={`url(#noseGrad-${uid})`}
            />
            {/* Cuping & lubang hidung lembut */}
            <path
              d="M 239 278 Q 241 286 250 285 Q 256 289 262 285 Q 271 286 273 278"
              stroke="#9a5c39"
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
              opacity="0.62"
            />
            <ellipse cx="247" cy="281.5" rx="3.8" ry="2.1" fill="#6b3920" opacity="0.6" />
            <ellipse cx="265" cy="281.5" rx="3.8" ry="2.1" fill="#6b3920" opacity="0.6" />
          </g>

          {/* Mulut (tertutup tersenyum atau terbuka berbicara) */}
          <g transform="translate(256 310)">
            {openAmt > 0.06 ? (
              <g>
                {/* Rongga mulut berbicara */}
                <path
                  d={`M -25 0 Q 0 ${-4 - openAmt * 3} 25 0 Q 0 ${6 + openAmt * 18} -25 0 Z`}
                  fill="#5c1e22"
                />
                {/* Baris gigi atas */}
                <path
                  d={`M -18 ${-0.5} Q 0 ${-3} 18 ${-0.5} L 15 ${3 + openAmt * 3.5} Q 0 ${5 + openAmt * 3} -15 ${3 + openAmt * 3.5} Z`}
                  fill="#f8fafc"
                  opacity="0.92"
                />
                {/* Bibir atas & bawah */}
                <path
                  d={`M -27 0 Q -12 ${-5 - openAmt * 1.5} 0 ${-3 - openAmt * 1.5} Q 12 ${-5 - openAmt * 1.5} 27 0`}
                  stroke="#9c5a44"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M -24 1 Q 0 ${7 + openAmt * 19} 24 1`}
                  stroke="#a8624b"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : (
              <g>
                {/* Bibir atas */}
                <path
                  d={`M -27 0 Q -11 -6 0 -3.5 Q 11 -6 27 0 Q 12 ${2 + smileCurve * 0.25} 0 ${3 + smileCurve * 0.25} Q -12 ${2 + smileCurve * 0.25} -27 0 Z`}
                  fill="#b5715c"
                  opacity="0.72"
                />
                {/* Garis senyum */}
                <path
                  d={`M -27 0 Q 0 ${smileCurve} 27 0`}
                  stroke="#693b2a"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Bibir bawah highlight */}
                <path
                  d={`M -16 ${4 + smileCurve * 0.35} Q 0 ${9 + smileCurve * 0.45} 16 ${4 + smileCurve * 0.35}`}
                  stroke="#d99a7e"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
              </g>
            )}
          </g>

          {/* Soul patch kecil di bawah bibir */}
          <path
            d="M 248 326 Q 256 322 264 326 Q 261 334 256 335 Q 251 334 248 326 Z"
            fill="#272220"
            opacity="0.75"
          />

          {/* Janggut dagu rapi (goatee) */}
          <path
            d="M 228 338
               Q 238 332 256 334
               Q 274 332 284 338
               Q 282 356 268 364
               Q 256 368 244 364
               Q 230 356 228 338 Z"
            fill="#1f1d1d"
            opacity="0.92"
          />
          {/* Tekstur helai janggut */}
          <g stroke="#3a3533" strokeWidth="1.2" opacity="0.65" strokeLinecap="round">
            <line x1="242" y1="340" x2="240" y2="356" />
            <line x1="250" y1="339" x2="250" y2="361" />
            <line x1="256" y1="339" x2="256" y2="363" />
            <line x1="262" y1="339" x2="262" y2="361" />
            <line x1="270" y1="340" x2="272" y2="356" />
          </g>
        </g>

        {/* Bingkai luar tipis HUD */}
        {showHud && (
          <circle
            cx="256"
            cy="256"
            r="230"
            stroke={`url(#ringGrad-${uid})`}
            strokeWidth="3.5"
            opacity="0.85"
          />
        )}
      </g>
    </svg>
  );
};

export default QlcHostCharacter;
