import React from "react";

export type DashboardStatChristmasVariant = "tree" | "snowman" | "gifts" | "bells";

/* ============================================================================
   ILUSTRACIONES VECTORIALES NAVIDEÑAS (ESTILO DASHBOARD PC)
   Árboles, muñecos de nieve, bastones de caramelo, regalos, campanas,
   botitas, muérdago y esferas con brillos y sombreados suaves.
   ============================================================================ */

const ChristmasTreeSvg = ({
  uid,
  width,
  height,
}: {
  uid: string;
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 96 124"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    <defs>
      <linearGradient id={`tree-foliage-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4ade80" />
        <stop offset="45%" stopColor="#16a34a" />
        <stop offset="100%" stopColor="#14532d" />
      </linearGradient>
      <linearGradient id={`tree-trunk-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#78350f" />
        <stop offset="50%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
      <radialGradient id={`tree-star-glow-${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#facc15" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Halo de la estrella */}
    <circle cx="48" cy="14" r="16" fill={`url(#tree-star-glow-${uid})`} />

    {/* Tronco */}
    <rect x="40" y="99" width="16" height="20" rx="3" fill={`url(#tree-trunk-${uid})`} />

    {/* Capa inferior de ramas */}
    <path
      d="M48 54 L10 101 Q48 110 86 101 Z"
      fill={`url(#tree-foliage-${uid})`}
      stroke="#14532d"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Nieve sutil en puntas inferiores */}
    <path
      d="M15 97 Q24 102 33 98 Q48 104 63 98 Q72 102 81 97"
      stroke="#e0f2fe"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.45"
    />

    {/* Capa media */}
    <path
      d="M48 34 L17 76 Q48 84 79 76 Z"
      fill={`url(#tree-foliage-${uid})`}
      stroke="#15803d"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />

    {/* Capa superior */}
    <path
      d="M48 17 L26 52 Q48 58 70 52 Z"
      fill={`url(#tree-foliage-${uid})`}
      stroke="#22c55e"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />

    {/* Guirnaldas doradas */}
    <path
      d="M32 45 Q48 52 64 44"
      stroke="#fde047"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="1 4"
      opacity="0.9"
    />
    <path
      d="M23 68 Q48 77 73 67"
      stroke="#fde047"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="1 4.5"
      opacity="0.9"
    />
    <path
      d="M16 92 Q48 101 80 91"
      stroke="#fde047"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="1 5"
      opacity="0.85"
    />

    {/* Esferitas luminosas en el árbol */}
    <circle cx="43" cy="40" r="3.4" fill="#ff2a4b" />
    <circle cx="42" cy="39" r="1.1" fill="#ffffff" opacity="0.8" />

    <circle cx="56" cy="48" r="3.2" fill="#38bdf8" />
    <circle cx="55" cy="47" r="1" fill="#ffffff" opacity="0.8" />

    <circle cx="35" cy="63" r="3.6" fill="#facc15" />
    <circle cx="34" cy="62" r="1.1" fill="#ffffff" opacity="0.85" />

    <circle cx="51" cy="67" r="3.8" fill="#ff2a4b" />
    <circle cx="50" cy="66" r="1.2" fill="#ffffff" opacity="0.85" />

    <circle cx="65" cy="64" r="3.3" fill="#e879f9" />
    <circle cx="64" cy="63" r="1" fill="#ffffff" opacity="0.8" />

    <circle cx="28" cy="87" r="4" fill="#38bdf8" />
    <circle cx="27" cy="86" r="1.2" fill="#ffffff" opacity="0.85" />

    <circle cx="46" cy="91" r="4.2" fill="#facc15" />
    <circle cx="45" cy="90" r="1.3" fill="#ffffff" opacity="0.85" />

    <circle cx="64" cy="86" r="4" fill="#ff2a4b" />
    <circle cx="63" cy="85" r="1.2" fill="#ffffff" opacity="0.85" />

    {/* Estrella dorada de la punta */}
    <path
      d="M48 4 L51.1 10.6 L58.4 11.4 L53 16.4 L54.4 23.6 L48 20 L41.6 23.6 L43 16.4 L37.6 11.4 L44.9 10.6 Z"
      fill="#fde047"
      stroke="#fef9c3"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
  </svg>
);

const SnowmanSvg = ({
  uid,
  width,
  height,
}: {
  uid: string;
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 90 112"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    <defs>
      <radialGradient id={`snow-body-${uid}`} cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="68%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#93c5fd" />
      </radialGradient>
      <linearGradient id={`snow-scarf-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff3b5c" />
        <stop offset="100%" stopColor="#b91c1c" />
      </linearGradient>
      <linearGradient id={`snow-hat-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="45%" stopColor="#334155" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>

    {/* Brazos de ramitas */}
    <path
      d="M23 68 L6 54 M12 59 L7 50 M15 61 L9 64"
      stroke="#92400e"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M67 68 L84 53 M78 58 L83 49 M75 61 L82 63"
      stroke="#92400e"
      strokeWidth="2.8"
      strokeLinecap="round"
    />

    {/* Cuerpo inferior */}
    <circle cx="45" cy="81" r="25" fill={`url(#snow-body-${uid})`} stroke="#bae6fd" strokeWidth="1" />

    {/* Botones */}
    <circle cx="45" cy="72" r="2.4" fill="#1e293b" />
    <circle cx="45" cy="82" r="2.4" fill="#1e293b" />
    <circle cx="45" cy="92" r="2.4" fill="#1e293b" />

    {/* Cabeza */}
    <circle cx="45" cy="44" r="17" fill={`url(#snow-body-${uid})`} stroke="#bae6fd" strokeWidth="1" />

    {/* Bufanda navideña roja con fleco */}
    <path
      d="M29 55 Q45 63 61 55 L63 62 Q45 70 27 62 Z"
      fill={`url(#snow-scarf-${uid})`}
    />
    <path
      d="M52 59 L61 60 L65 78 L55 77 Z"
      fill={`url(#snow-scarf-${uid})`}
      stroke="#991b1b"
      strokeWidth="0.7"
    />
    <line x1="56" y1="73" x2="64" y2="73" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />

    {/* Mejillas rosadas, ojos, nariz de zanahoria y sonrisa */}
    <circle cx="35" cy="47" r="2.6" fill="#fda4af" opacity="0.6" />
    <circle cx="55" cy="47" r="2.6" fill="#fda4af" opacity="0.6" />
    <circle cx="39" cy="40" r="2.1" fill="#0f172a" />
    <circle cx="51" cy="40" r="2.1" fill="#0f172a" />
    <circle cx="38.4" cy="39.3" r="0.6" fill="#ffffff" />
    <circle cx="50.4" cy="39.3" r="0.6" fill="#ffffff" />

    {/* Nariz zanahoria */}
    <path d="M45 43 L60 46 L45 48 Z" fill="#fb923c" stroke="#ea580c" strokeWidth="0.7" strokeLinejoin="round" />

    {/* Sonrisa */}
    <path d="M38 50 Q45 55 52 50" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0.5 3.5" />

    {/* Sombrero de copa ligeramente inclinado */}
    <g transform="rotate(-8 45 27)">
      <ellipse cx="45" cy="29" rx="20" ry="4.2" fill={`url(#snow-hat-${uid})`} />
      <rect x="32" y="9" width="26" height="20" rx="3" fill={`url(#snow-hat-${uid})`} />
      {/* Cinta roja + muérdago en el sombrero */}
      <rect x="32" y="23" width="26" height="4.8" fill="#ef4444" />
      <ellipse cx="53" cy="24" rx="4.2" ry="2.2" transform="rotate(-25 53 24)" fill="#22c55e" />
      <circle cx="55" cy="25" r="2" fill="#ff2a4b" />
    </g>
  </svg>
);

const CandyCaneSvg = ({
  uid,
  width,
  height,
}: {
  uid: string;
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 60 88"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    <defs>
      <clipPath id={`cane-clip-${uid}`}>
        <path
          d="M16 32 C16 14, 44 14, 44 32 L44 77 C44 82, 34 82, 34 77 L34 32 C34 25, 26 25, 26 32 C26 37, 16 37, 16 32 Z"
        />
      </clipPath>
    </defs>

    {/* Base blanca del bastón */}
    <path
      d="M16 32 C16 14, 44 14, 44 32 L44 77 C44 82, 34 82, 34 77 L34 32 C34 25, 26 25, 26 32 C26 37, 16 37, 16 32 Z"
      fill="#f8fafc"
    />

    {/* Rayas rojas diagonales clásicas */}
    <g clipPath={`url(#cane-clip-${uid})`}>
      <path d="M6 22 L32 8" stroke="#ef4444" strokeWidth="6" />
      <path d="M12 36 L48 16" stroke="#ef4444" strokeWidth="6" />
      <path d="M24 44 L54 28" stroke="#ef4444" strokeWidth="6" />
      <path d="M26 58 L54 42" stroke="#ef4444" strokeWidth="6" />
      <path d="M26 72 L54 56" stroke="#ef4444" strokeWidth="6" />
      <path d="M26 86 L54 70" stroke="#ef4444" strokeWidth="6" />
    </g>

    {/* Brillo especular sobre el caramelo */}
    <path
      d="M21 31 C21 19, 39 19, 39 32 L39 75"
      stroke="#ffffff"
      strokeWidth="2.1"
      strokeLinecap="round"
      opacity="0.6"
    />

    {/* Contorno sutil */}
    <path
      d="M16 32 C16 14, 44 14, 44 32 L44 77 C44 82, 34 82, 34 77 L34 32 C34 25, 26 25, 26 32 C26 37, 16 37, 16 32 Z"
      stroke="#cbd5e1"
      strokeWidth="1"
    />

    {/* Moño navideño verde en el bastón */}
    <g transform="translate(39, 44) rotate(12)">
      <path d="M0 0 L-11 -6 Q-14 0 -10 6 Z" fill="#16a34a" stroke="#4ade80" strokeWidth="0.8" />
      <path d="M0 0 L11 -6 Q14 0 10 6 Z" fill="#16a34a" stroke="#4ade80" strokeWidth="0.8" />
      <path d="M-2 2 L-7 13" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 2 L7 13" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="0" cy="0" r="3" fill="#fde047" />
    </g>
  </svg>
);

const GiftBoxSvg = ({
  uid,
  width,
  height,
  boxColor = "#ef4444",
  boxDark = "#991b1b",
  ribbonColor = "#fde047",
  ribbonDark = "#ca8a04",
}: {
  uid: string;
  width: number;
  height: number;
  boxColor?: string;
  boxDark?: string;
  ribbonColor?: string;
  ribbonDark?: string;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 72 74"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    <defs>
      <linearGradient id={`gift-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={boxColor} />
        <stop offset="100%" stopColor={boxDark} />
      </linearGradient>
      <linearGradient id={`gift-rib-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={ribbonDark} />
        <stop offset="50%" stopColor={ribbonColor} />
        <stop offset="100%" stopColor={ribbonDark} />
      </linearGradient>
    </defs>

    {/* Cuerpo de la caja */}
    <rect x="11" y="31" width="50" height="38" rx="5" fill={`url(#gift-body-${uid})`} />

    {/* Sombra debajo de la tapa */}
    <rect x="11" y="31" width="50" height="5" fill="#000000" opacity="0.22" />

    {/* Cinta vertical y horizontal en el cuerpo */}
    <rect x="31" y="31" width="10" height="38" fill={`url(#gift-rib-${uid})`} />
    <rect x="11" y="46" width="50" height="7" fill={`url(#gift-rib-${uid})`} opacity="0.92" />

    {/* Tapa de la caja */}
    <rect x="7" y="20" width="58" height="13" rx="3.5" fill={`url(#gift-body-${uid})`} stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
    <rect x="31" y="20" width="10" height="13" fill={`url(#gift-rib-${uid})`} />

    {/* Moño superior */}
    <path
      d="M36 20 C24 8, 12 14, 19 21 C24 25, 32 22, 36 20 Z"
      fill={ribbonColor}
      stroke={ribbonDark}
      strokeWidth="1"
    />
    <path
      d="M36 20 C48 8, 60 14, 53 21 C48 25, 40 22, 36 20 Z"
      fill={ribbonColor}
      stroke={ribbonDark}
      strokeWidth="1"
    />
    <circle cx="36" cy="19.5" r="4.2" fill={ribbonColor} stroke={ribbonDark} strokeWidth="1" />
    <circle cx="35" cy="18.5" r="1.3" fill="#ffffff" opacity="0.8" />
  </svg>
);

const ChristmasStockingSvg = ({
  uid,
  width,
  height,
}: {
  uid: string;
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 68 82"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    <defs>
      <linearGradient id={`stock-red-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff3b5c" />
        <stop offset="100%" stopColor="#991b1b" />
      </linearGradient>
    </defs>

    {/* Cuerpo de la botita */}
    <path
      d="M24 20 L52 20 L52 52 C52 64, 41 72, 26 74 C14 75, 8 66, 12 56 C15 48, 24 46, 24 38 Z"
      fill={`url(#stock-red-${uid})`}
      stroke="#fca5a5"
      strokeOpacity="0.35"
      strokeWidth="1"
    />

    {/* Punta y talón claritos */}
    <path d="M12 56 C15 51, 21 52, 23 60 C24 67, 21 73, 15 72 C9 70, 9 62, 12 56 Z" fill="#fef3c7" opacity="0.85" />
    <path d="M52 46 C44 47, 42 56, 48 61 C51 58, 52 52, 52 46 Z" fill="#fef3c7" opacity="0.7" />

    {/* Puño esponjoso blanco */}
    <rect x="19" y="8" width="38" height="15" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

    {/* Detalle dorado navideño */}
    <path d="M38 30 L40 35 L45 36 L41 39 L42 44 L38 41 L34 44 L35 39 L31 36 L36 35 Z" fill="#fde047" opacity="0.9" />
  </svg>
);

const HangingBaubleSvg = ({
  uid,
  size,
  stringLength = 22,
  colorLight,
  colorDark,
}: {
  uid: string;
  size: number;
  stringLength?: number;
  colorLight: string;
  colorDark: string;
}) => {
  const totalHeight = size + stringLength + 8;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 40 ${40 + stringLength}`}
      width={size}
      height={totalHeight}
      fill="none"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <radialGradient id={`bauble-${uid}`} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor={colorLight} />
          <stop offset="100%" stopColor={colorDark} />
        </radialGradient>
      </defs>

      {/* Hilo dorado */}
      <line x1="20" y1="0" x2="20" y2={stringLength + 4} stroke="#fde047" strokeWidth="1.2" opacity="0.7" />

      {/* Casquillo dorado */}
      <rect x="16" y={stringLength + 3} width="8" height="5" rx="1.5" fill="#f59e0b" />
      <circle cx="20" cy={stringLength + 2} r="2.2" stroke="#fde047" strokeWidth="1.2" />

      {/* Esfera */}
      <circle cx="20" cy={stringLength + 22} r="15" fill={`url(#bauble-${uid})`} />

      {/* Banda decorativa */}
      <path
        d={`M7 ${stringLength + 22} Q20 ${stringLength + 28} 33 ${stringLength + 22}`}
        stroke="#fef08a"
        strokeWidth="1.5"
        strokeDasharray="2 3"
        opacity="0.85"
      />

      {/* Brillo de cristal */}
      <ellipse
        cx="14.5"
        cy={stringLength + 16}
        rx="3.2"
        ry="5.2"
        transform={`rotate(-24 14.5 ${stringLength + 16})`}
        fill="#ffffff"
        opacity="0.55"
      />
    </svg>
  );
};

const HollySvg = ({ width, height }: { width: number; height: number }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 42"
    width={width}
    height={height}
    fill="none"
    style={{ display: "block", overflow: "visible" }}
  >
    {/* Hoja izquierda */}
    <path
      d="M32 22 C24 10, 12 10, 4 19 C11 22, 12 28, 8 33 C17 31, 25 29, 32 22 Z"
      fill="#16a34a"
      stroke="#4ade80"
      strokeWidth="1"
    />
    <path d="M30 22 L12 22" stroke="#86efac" strokeWidth="0.9" opacity="0.7" />

    {/* Hoja derecha */}
    <path
      d="M32 22 C40 10, 52 10, 60 19 C53 22, 52 28, 56 33 C47 31, 39 29, 32 22 Z"
      fill="#15803d"
      stroke="#4ade80"
      strokeWidth="1"
    />
    <path d="M34 22 L52 22" stroke="#86efac" strokeWidth="0.9" opacity="0.7" />

    {/* Bayas rojas brillantes */}
    <circle cx="28" cy="24" r="4.4" fill="#ef4444" />
    <circle cx="36" cy="24" r="4.4" fill="#dc2626" />
    <circle cx="32" cy="19" r="4.6" fill="#ff2a4b" />
    <circle cx="26.8" cy="22.8" r="1.2" fill="#ffffff" opacity="0.85" />
    <circle cx="34.8" cy="22.8" r="1.2" fill="#ffffff" opacity="0.85" />
    <circle cx="30.8" cy="17.6" r="1.3" fill="#ffffff" opacity="0.9" />
  </svg>
);

const SparkleStar = ({ size, color }: { size: number; color: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={{ display: "block", filter: `drop-shadow(0 0 4px ${color})` }}
  >
    <path
      d="M12 1 Q12.8 11.2 23 12 Q12.8 12.8 12 23 Q11.2 12.8 1 12 Q11.2 11.2 12 1 Z"
      fill={color}
    />
    <circle cx="12" cy="12" r="1.8" fill="#ffffff" />
  </svg>
);

/* ============================================================================
   1. ESCENA NAVIDEÑA PARA EL BANNER DE BIENVENIDA (AdminDashboardWelcome)
   ============================================================================ */

export const ChristmasWelcomeBannerDecor: React.FC = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 pointer-events-none select-none overflow-hidden rounded-[inherit] z-0"
  >
    {/* Borde superior con brillo festivo sutil */}
    <div
      className="absolute inset-x-0 top-0 h-[2px] opacity-70"
      style={{
        background:
          "linear-gradient(90deg, rgba(239,68,68,0.5) 0%, rgba(250,204,21,0.55) 35%, rgba(34,197,94,0.65) 70%, rgba(56,189,248,0.55) 100%)",
      }}
    />

    {/* Colinas de nieve suaves en la base del banner */}
    <svg
      viewBox="0 0 1000 70"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-14 opacity-20"
    >
      <path
        d="M0 58 Q180 34 380 50 Q620 68 820 30 Q920 12 1000 32 L1000 70 L0 70 Z"
        fill="#e0f2fe"
      />
      <path
        d="M0 64 Q260 44 520 58 Q760 40 1000 54 L1000 70 L0 70 Z"
        fill="#ffffff"
      />
    </svg>

    {/* Muérdago sutil en esquina superior izquierda */}
    <div className="absolute -top-1 left-3 opacity-35 -rotate-12">
      <HollySvg width={44} height={30} />
    </div>

    {/* Esferas colgantes desde el borde superior */}
    <div className="absolute top-0 right-[42%] hidden lg:block opacity-75">
      <HangingBaubleSvg uid="wb-b1" size={26} stringLength={14} colorLight="#ff4d6d" colorDark="#991b1b" />
    </div>
    <div className="absolute top-0 right-[33%] hidden md:block opacity-80">
      <HangingBaubleSvg uid="wb-b2" size={22} stringLength={26} colorLight="#fde047" colorDark="#b45309" />
    </div>
    <div className="absolute top-0 right-[24%] hidden xl:block opacity-75">
      <HangingBaubleSvg uid="wb-b3" size={24} stringLength={12} colorLight="#38bdf8" colorDark="#0369a1" />
    </div>

    {/* Escena principal navideña del lado derecho */}
    <div className="absolute bottom-0 right-4 md:right-8 flex items-end gap-1 opacity-30 sm:opacity-55 md:opacity-95">
      {/* Botita + bastón extra en pantallas amplias */}
      <div className="hidden xl:flex items-end mr-4 mb-2 relative">
        <div className="-rotate-12 mr-1">
          <CandyCaneSvg uid="wb-cane-xl" width={36} height={54} />
        </div>
        <div className="rotate-6 -ml-2">
          <ChristmasStockingSvg uid="wb-stock-xl" width={40} height={48} />
        </div>
      </div>

      {/* Bastón de caramelo inclinado */}
      <div className="-rotate-12 mb-1 -mr-2">
        <CandyCaneSvg uid="wb-cane-1" width={42} height={62} />
      </div>

      {/* Regalos al pie del árbol */}
      <div className="flex items-end -mr-4 mb-1 relative z-10">
        <div className="-rotate-3">
          <GiftBoxSvg uid="wb-g1" width={48} height={50} boxColor="#ef4444" boxDark="#991b1b" ribbonColor="#fde047" ribbonDark="#ca8a04" />
        </div>
        <div className="-ml-4 rotate-6 mb-0.5">
          <GiftBoxSvg uid="wb-g2" width={36} height={38} boxColor="#06b6d4" boxDark="#0e7490" ribbonColor="#f8fafc" ribbonDark="#94a3b8" />
        </div>
      </div>

      {/* Árbol de Navidad principal + pino secundario */}
      <div className="relative flex items-end">
        <div className="-mr-8 mb-1 opacity-75">
          <ChristmasTreeSvg uid="wb-tree-bg" width={72} height={92} />
        </div>
        <div className="relative z-10 drop-shadow-[0_6px_18px_rgba(34,197,94,0.28)]">
          <ChristmasTreeSvg uid="wb-tree-main" width={104} height={134} />
        </div>
      </div>

      {/* Muñeco de nieve alegre */}
      <div className="-ml-3 mb-0.5 relative z-20 drop-shadow-[0_6px_14px_rgba(186,230,253,0.25)]">
        <SnowmanSvg uid="wb-snowman" width={82} height={102} />
      </div>

      {/* Regalo dorado extra a la derecha */}
      <div className="-ml-4 mb-1 rotate-6 relative z-20 hidden sm:block">
        <GiftBoxSvg uid="wb-g3" width={40} height={42} boxColor="#a855f7" boxDark="#581c87" ribbonColor="#fde047" ribbonDark="#b45309" />
      </div>
    </div>

    {/* Destellos cálidos navideños repartidos */}
    <div className="absolute top-5 left-[44%] opacity-80">
      <SparkleStar size={14} color="#fde047" />
    </div>
    <div className="absolute top-12 right-[38%] opacity-75">
      <SparkleStar size={12} color="#bae6fd" />
    </div>
    <div className="absolute bottom-7 left-[48%] opacity-70">
      <SparkleStar size={13} color="#ffffff" />
    </div>
    <div className="absolute top-8 right-[16%] opacity-85">
      <SparkleStar size={15} color="#fde047" />
    </div>
    <div className="absolute bottom-14 right-[29%] opacity-75">
      <SparkleStar size={11} color="#86efac" />
    </div>
  </div>
);

/* ============================================================================
   2. DECORACIÓN NAVIDEÑA ÚNICA POR CADA TARJETA DE MÉTRICAS (StatsGrid)
   ============================================================================ */

export const ChristmasStatDecor: React.FC<{ variant: DashboardStatChristmasVariant }> = ({
  variant,
}) => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden rounded-[inherit] z-0"
    >
      {variant === "tree" && (
        <>
          {/* Muérdago superior */}
          <div className="absolute top-1 right-[78px] opacity-65 -rotate-6">
            <HollySvg width={34} height={22} />
          </div>
          {/* Árbol de Navidad + regalito en la zona libre centro-derecha */}
          <div className="absolute bottom-0 right-16 flex items-end opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-300">
            <div className="-mr-2 mb-0.5 -rotate-6">
              <GiftBoxSvg uid="st-tree-g" width={26} height={27} boxColor="#ef4444" boxDark="#991b1b" ribbonColor="#fde047" ribbonDark="#ca8a04" />
            </div>
            <ChristmasTreeSvg uid="st-tree-main" width={54} height={70} />
          </div>
          {/* Bastoncito discreto abajo a la derecha (debajo del badge) */}
          <div className="absolute -bottom-1 right-3 rotate-12 opacity-75">
            <CandyCaneSvg uid="st-tree-cane" width={24} height={36} />
          </div>
          <div className="absolute top-3 left-[50%] opacity-80">
            <SparkleStar size={12} color="#fde047" />
          </div>
          <div className="absolute bottom-3 left-[44%] opacity-70">
            <SparkleStar size={10} color="#86efac" />
          </div>
        </>
      )}

      {variant === "snowman" && (
        <>
          {/* Esfera celeste colgante */}
          <div className="absolute top-0 right-[112px] opacity-80">
            <HangingBaubleSvg uid="st-snow-b" size={20} stringLength={8} colorLight="#38bdf8" colorDark="#0284c7" />
          </div>
          {/* Muñeco de nieve protagonista */}
          <div className="absolute -bottom-1 right-16 opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300">
            <SnowmanSvg uid="st-snow-main" width={56} height={70} />
          </div>
          {/* Bastón navideño abajo a la derecha */}
          <div className="absolute -bottom-1 right-3 -rotate-12 opacity-80">
            <CandyCaneSvg uid="st-snow-cane" width={26} height={38} />
          </div>
          <div className="absolute top-4 left-[46%] opacity-85">
            <SparkleStar size={13} color="#7dd3fc" />
          </div>
          <div className="absolute bottom-4 left-[42%] opacity-75">
            <SparkleStar size={10} color="#ffffff" />
          </div>
        </>
      )}

      {variant === "gifts" && (
        <>
          {/* Esfera dorada colgante */}
          <div className="absolute top-0 right-[92px] opacity-80">
            <HangingBaubleSvg uid="st-gift-b" size={20} stringLength={10} colorLight="#fde047" colorDark="#b45309" />
          </div>
          {/* Bastón + pila de regalos en centro-derecha */}
          <div className="absolute bottom-0.5 right-16 flex items-end opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300">
            <div className="-rotate-12 -mr-3 mb-1">
              <CandyCaneSvg uid="st-gift-cane" width={28} height={42} />
            </div>
            <div className="-rotate-3 relative z-10">
              <GiftBoxSvg uid="st-gift-1" width={40} height={42} boxColor="#ef4444" boxDark="#991b1b" ribbonColor="#fde047" ribbonDark="#ca8a04" />
            </div>
            <div className="-ml-3 rotate-6 relative z-20">
              <GiftBoxSvg uid="st-gift-2" width={28} height={30} boxColor="#a855f7" boxDark="#581c87" ribbonColor="#f8fafc" ribbonDark="#94a3b8" />
            </div>
          </div>
          {/* Muérdago abajo a la derecha */}
          <div className="absolute bottom-1.5 right-3 opacity-75 rotate-6">
            <HollySvg width={34} height={22} />
          </div>
          <div className="absolute top-3 left-[46%] opacity-85">
            <SparkleStar size={12} color="#e879f9" />
          </div>
          <div className="absolute bottom-4 left-[42%] opacity-80">
            <SparkleStar size={11} color="#fde047" />
          </div>
        </>
      )}

      {variant === "bells" && (
        <>
          {/* Esfera roja colgante */}
          <div className="absolute top-0 right-[118px] opacity-80">
            <HangingBaubleSvg uid="st-bell-b" size={19} stringLength={8} colorLight="#ff4d6d" colorDark="#991b1b" />
          </div>
          {/* Botita navideña */}
          <div className="absolute bottom-0.5 right-16 flex items-end opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 rotate-6">
            <ChristmasStockingSvg uid="st-bell-stock" width={34} height={42} />
          </div>
          {/* Regalito dorado abajo a la derecha */}
          <div className="absolute bottom-0.5 right-3 rotate-6 opacity-80">
            <GiftBoxSvg uid="st-bell-g" width={28} height={30} boxColor="#f59e0b" boxDark="#92400e" ribbonColor="#fef08a" ribbonDark="#b45309" />
          </div>
          <div className="absolute top-4 left-[48%] opacity-85">
            <SparkleStar size={13} color="#fde047" />
          </div>
          <div className="absolute bottom-3 left-[44%] opacity-75">
            <SparkleStar size={10} color="#fdba74" />
          </div>
        </>
      )}
    </div>
  );
};
