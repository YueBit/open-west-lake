import { memo } from "react";
import type { Locale } from "../types";

function Grove({ x, y, count, scale = 1, blossom = false }: {
  x: number; y: number; count: number; scale?: number; blossom?: boolean;
}) {
  const colors = blossom
    ? ["var(--bloom)", "var(--bloom-light)", "var(--bloom-deep)", "var(--bloom)"]
    : ["var(--pine)", "var(--leaf)", "#326f65", "var(--leaf-light)"];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {Array.from({ length: count }, (_, i) => (
        <use key={i} href="#tree" fill={colors[(i * 3 + Math.abs(x)) % 4]}
          transform={`translate(${i * 14} ${Math.sin(i * 4 + x) * 6}) scale(${0.8 + (i * 7 % 5) / 8})`} />
      ))}
    </g>
  );
}

function LakeWeather() {
  return (
    <g>
      <defs>
        <pattern id="snowfall" width="300" height="300" patternUnits="userSpaceOnUse">
          {Array.from({ length: 32 }, (_, i) => (
            <circle key={i} cx={6 + (i * 137) % 288} cy={5 + (i * i * 19 + i * 83) % 290}
              r={1.6 + (i % 4) * .6} fill="#fff" opacity={.56 + (i % 3) * .2} />
          ))}
        </pattern>
        <pattern id="drizzle" width="210" height="210" patternUnits="userSpaceOnUse">
          <path d="M22 23l-3 10M104 4l-4 14M160 63l-2 7M72 104l-4 14M199 155l-3 10M11 173l-2 7M116 182l-3 10" stroke="#edfefa" strokeWidth="1.6" opacity=".55" />
        </pattern>
      </defs>
      <g className="season-art winter-art" fillOpacity=".78">
        <rect className="snow-fall" x="-900" y="-900" width="3000" height="2400" fill="url(#snowfall)" />
        <g transform="translate(72 49) scale(.62)" opacity=".5">
          <rect className="snow-fall distant-snow" x="-1500" y="-1500" width="5100" height="4200" fill="url(#snowfall)" />
        </g>
      </g>
      <g className="season-art summer-art">
        <rect className="summer-rain" x="-900" y="-900" width="3000" height="2400" fill="url(#drizzle)" />
      </g>
      <g className="season-art drifting-leaves">
        {[[335, 208], [620, 277], [802, 248], [438, 425], [368, 607], [780, 676], [947, 509], [215, 720]].map(([x, y], i) => (
          <g transform={`translate(${x} ${y})`} key={x}>
            <g className="petal-drift" style={{ animationDelay: `${-i * 2.3}s` }}>
              <path d="M0 0Q-9 -7 4 -10Q8 -2 0 0M21 15q-3-10 8-8q0 7-8 8M-19 36q-8-2-8-9q11-1 8 9" />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}

function LakeBoat({ x, y, scale, delay }: { x: number; y: number; scale: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`}>
      <g className="boat-drift" style={{ animationDelay: `${delay}s` }}>
        <path d="M-30 5Q0 12 29 5L17 10H-19ZM-17 13H12L4 16H-8Z" fill="#195f62" opacity=".35" />
        <path className="boat-wake" d="M-45 8h19m7 5h10m25-4h28m-37 8h10" stroke="#fff8db" strokeWidth="2" />
        <g className="boat-rock" style={{ animationDelay: `${delay}s` }}>
          <use href="#boat" />
        </g>
      </g>
    </g>
  );
}

function BaochuPagoda({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 2h40l-3-6h-34Z" fill="#a99b80" stroke="#6d6857" strokeWidth="1" />
      {Array.from({ length: 7 }, (_, i) => {
        const bottom = 15 - i * 1.25;
        const top = bottom - 1.25;
        const yBottom = -4 - i * 16;
        const yTop = yBottom - 16;
        return (
          <g key={i}>
            <path d={`M${-bottom} ${yBottom}L${-top} ${yTop}H${top}L${bottom} ${yBottom}Z`} fill="#b9a991" stroke="#746b5c" strokeWidth="1" />
            <path d={`M${top * 0.4} ${yTop}H${top}L${bottom} ${yBottom}H${bottom * 0.4}Z`} fill="#8d8271" opacity=".65" />
            {i < 6 && (
              <g fill="#615b50">
                <path d={`M-5 ${yTop + 5}h3v6h-3zM2 ${yTop + 5}h3v6H2z`} />
              </g>
            )}
            <path d={`M${-bottom} ${yBottom}H${bottom}`} stroke="#6e6557" strokeWidth="1.5" />
          </g>
        );
      })}
      <path d="M-7 -116Q-7 -121 0 -123Q7 -121 7 -116Z" fill="#857969" stroke="#615b50" strokeWidth="1" />
      <path d="M0 -123v-21M-4 -126H4M-5 -130H5M-4 -134H4M-3 -138H3" fill="none" stroke="#5d584d" strokeWidth="2" />
      <circle cy="-144" r="2" fill="#5d584d" />
    </g>
  );
}

function LeifengPagoda({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-43 2h86l-4-7h-78Z" fill="#d5c6a5" stroke="#85755c" strokeWidth="1.5" />
      <path d="M-35 -5v-10h70v10Z" fill="#b9aa89" stroke="#786f5c" strokeWidth="1" />
      <path d="M-43 -15Q-34 -14 -28 -22H28Q34 -14 43 -15L36 -11H-36Z" fill="#394f49" stroke="#c3a36a" strokeWidth="1.5" />
      <path d="M-43 -15Q-34 -14 -28 -22H28Q34 -14 43 -15" stroke="white" strokeWidth="3" fill="none" opacity="var(--snow)" />
      {Array.from({ length: 5 }, (_, i) => {
        const width = 29 - i * 3.2;
        return (
          <g key={i} transform={`translate(0 ${-20 - i * 17})`}>
            <path d={`M${-width} 0v-13h${width * 2}V0Z`} fill="#b98051" stroke="#6d5943" strokeWidth="1" />
            <path d={`M${-width * 0.45} 0v-13M${width * 0.45} 0v-13`} stroke="#e0b775" strokeWidth="2" />
            <path d={`M${-width + 3} -3h${width * 2 - 6}M${-width + 4} -7h${width * 2 - 8}`} stroke="#574e40" strokeWidth="1.5" />
            <path d={`M${-width - 7} -13Q${-width} -12 ${-width + 6} -19H${width - 6}Q${width} -12 ${width + 7} -13L${width + 3} -9H${-width - 3}Z`} fill="#384e47" stroke="#c6a467" strokeWidth="1.3" />
            <path d={`M${-width + 1} -10H${width - 1}`} stroke="#d7b878" strokeWidth="1" />
            <path d={`M${-width - 7} -13Q${-width} -12 ${-width + 6} -19H${width - 6}Q${width} -12 ${width + 7} -13`} fill="none" stroke="white" strokeWidth="3" opacity="var(--snow)" />
          </g>
        );
      })}
      <g transform="translate(0 -107)" fill="none" stroke="#b48b45" strokeWidth="2">
        <path d="M0 0v-23M-7 -2H7M-6 -6H6M-5 -10H5M-4 -14H4M-3 -18H3" />
        <circle cy="-24" r="2" fill="#d2ad60" stroke="none" />
      </g>
    </g>
  );
}

function ZhejiangGlobalCenter() {
  return (
    <g transform="translate(1038 202)">
      <path d="M-80 -20Q0 -5 94 -25L88 0H-75Z" fill="#476d74" />
      <path d="M-81 -21Q0 -6 96 -26M-70 -16l-6 17m16-16-5 16m16-15-4 15m130-20 6 19" stroke="#f1dbb5" strokeWidth="4" fill="none" />
      <path d="M35 0a21 21 0 0 1 42 0Z" fill="#f1dfbc" stroke="#627e80" />
      <path d="M44 0q12-40 24 0M56 -20V0M39 -10h34" fill="none" stroke="#849998" strokeWidth="1.5" />
      <g transform="scale(.6)">
        <path d="M0 -137v-24m-3 20v-13h6v13" stroke="#416474" strokeWidth="1.5" fill="#bcd4ca" />
        <path d="M-25 0L-14 -88L-18 -131L-14 -132V-141L-5 -144L0 -149L5 -144L14 -141V-132L18 -131L14 -88L25 0Z" fill="url(#city-glass)" stroke="#426671" strokeWidth="1.5" />
        <path d="M0 -149L14 -141V-132L18 -131L14 -88L9 -115L0 -82Z" fill="#305669" />
        <path d="M-18 -131L-9 -116L0 -82V-149L-5 -144L-14 -141V-132Z" fill="#b6d8d4" opacity=".65" />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${i * 7} -11L${i * 4} -88L${i * 4.5} ${-145 + Math.abs(i) * 2}`} stroke="#e2f1de" strokeWidth="1.3" opacity=".78" fill="none" />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${-22 + i * .65} ${-14 - i * 6}h${44 - i * 1.3}`} stroke="#335967" opacity=".58" />
        ))}
        <path d="M-25 0v-12h50V0" fill="#caab84" />
        <path d="M-18 0v-8m12 8v-8M6 0v-8M18 0v-8" stroke="#39555b" strokeWidth="7" />
      </g>
    </g>
  );
}

function EastShore() {
  return (
    <g>
      <defs>
        <linearGradient id="city-glass">
          <stop stopColor="#537f8c" />
          <stop offset=".35" stopColor="#a3ced1" />
          <stop offset=".6" stopColor="#689aa6" />
          <stop offset="1" stopColor="#365e74" />
        </linearGradient>
        <pattern id="city-fins" width="5" height="10" patternUnits="userSpaceOnUse">
          <path d="M1 0v10" stroke="#ffefcd" opacity=".65" />
          <path d="M0 8h5" stroke="#426475" opacity=".55" />
        </pattern>
        <g id="lakeside-shops">
          <path d="M0 0v-30h64V0Z" fill="currentColor" />
          <path d="M0 -30l13-8h63l-12 8Z" fill="var(--path)" />
          <path d="M64 0v-30l12-8v30Z" fill="#98765d" />
          <path d="M5 -20h54M5 -8h54" stroke="#426669" strokeWidth="7" strokeDasharray="9 4" strokeLinecap="butt" />
          <path d="M-2 -14h66l12-8" fill="none" stroke="#ffdfaa" strokeWidth="3" />
        </g>
      </defs>
      <path d="M968 193L1250 161V554L980 548L1016 484L1018 318Z" fill="#e4d8b4" />
      <path d="M982 297L1250 277M1012 371L1250 354M1004 457L1250 441M1056 222L1110 557M1176 188L1201 557" stroke="#fff5db" strokeWidth="9" fill="none" />
      <ZhejiangGlobalCenter />
      <Grove x={958} y={211} count={15} scale={.55} />
      <path d="M957 205Q987 237 1114 210T1260 217" fill="none" stroke="#7ebdbc" strokeWidth="10" />
      <Grove x={947} y={214} count={4} scale={.65} />
      <path d="M1048 210l4 23" stroke="#fff3cf" strokeWidth="12" />
      {/* Wulin Square and the twin towers of Hangzhou Center, south of the canal. */}
      <g transform="translate(1054 251)">
        <path d="M-42 0v-15h84V0Z" fill="#bc7655" />
        <path d="M-45 -16h90M-47 1h94M-27 -19h54" stroke="#fff2cd" strokeWidth="4" />
        <path d="M-36 -2v-11m12 11v-11m12 11v-11M0 -2v-11M12 -2v-11M24 -2v-11M36 -2v-11" stroke="#f5d9aa" strokeWidth="5" />
        <ellipse cy="20" rx="39" ry="16" fill="#f6eace" />
        <ellipse cy="20" rx="22" ry="8" fill="#61b4b5" />
        <path d="M-15 21q6-15 15 0q9-15 15 0M0 20V5" stroke="#fffde5" strokeWidth="2" fill="none" />
      </g>
      {[[1106, 95], [1150, 74]].map(([x, height]) => (
        <g key={x} transform={`translate(${x} ${265 - height})`}>
          <rect width="35" height={height} fill="url(#city-glass)" />
          <rect width="35" height={height} fill="url(#city-fins)" />
          <path d={`M35 0l9 5v${height - 5}h-9Z`} fill="#42616c" />
          <path d="M0 0h35l9 5" stroke="#ffefcc" strokeWidth="2" fill="none" />
        </g>
      ))}
      <path d="M1100 240l71-8 27 7v38l-98 6Z" fill="#bc9076" />
      <path d="M1100 240l71-8 27 7v22l-98 6Z" fill="url(#city-fins)" />
      <path d="M1100 267l98-6-10 10-79 5Z" fill="#594f48" />
      {/* Lower street frontages around Kerry Centre and Hubin, behind the promenade. */}
      <path d="M1101 351v-72q0-10 32-10t32 10v72Z" fill="url(#city-glass)" />
      <ellipse cx="1133" cy="279" rx="32" ry="9" fill="#c6dad2" />
      {[293, 302, 311, 320].map(y => (
        <path key={y} d={`M1101 ${y}q32 12 64 0`} stroke="#dce5d0" strokeWidth="3" fill="none" />
      ))}
      <use href="#lakeside-shops" transform="translate(1018 350) scale(.84 1.1)" color="#d7a683" />
      <use href="#lakeside-shops" transform="translate(1091 357) scale(1.34 .9)" color="#e6bc88" />
      <use href="#lakeside-shops" transform="translate(1021 408) scale(.84 .8)" color="#ca7858" />
      <use href="#lakeside-shops" transform="translate(1102 405) scale(1.13 1.05)" color="#d89f78" />
      <use href="#lakeside-shops" transform="translate(1017 445) scale(.95 .75)" color="#f1cfa2" />
      <use href="#lakeside-shops" transform="translate(1110 440) scale(.92 .7)" color="#b66249" />
      <use href="#village" transform="translate(1033 503) scale(.76)" />
      <use href="#village" transform="translate(1148 507) scale(-.94 .94)" />
      <use href="#village" transform="translate(1088 534) scale(.8)" />
      <Grove x={1005} y={294} count={4} scale={.55} />
      <Grove x={1082} y={291} count={4} scale={.5} />
      <Grove x={1014} y={368} count={5} scale={0.7} />
      <Grove x={991} y={466} count={9} scale={.65} />
      <Grove x={1115} y={469} count={7} scale={0.8} blossom />
      <Grove x={992} y={550} count={13} />
    </g>
  );
}

export default memo(function LakeLandscape({ locale }: { locale: Locale }) {
  return (
    <g className="landscape" pointerEvents="none" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".48" stopColor="var(--haze)" />
          <stop offset="1" stopColor="var(--land-light)" />
        </linearGradient>
        <linearGradient id="land" x2=".2" y2="1">
          <stop stopColor="var(--ridge)" />
          <stop offset=".48" stopColor="var(--land-light)" />
          <stop offset="1" stopColor="var(--hill-light)" />
        </linearGradient>
        <linearGradient id="jade" x2=".3" y2="1">
          <stop stopColor="var(--hill)" />
          <stop offset="1" stopColor="var(--hill-light)" />
        </linearGradient>
        <linearGradient id="water" x2=".36" y2="1">
          <stop stopColor="var(--shallows)" />
          <stop offset=".38" stopColor="var(--lake)" />
          <stop offset=".7" stopColor="var(--deep-water)" />
          <stop offset="1" stopColor="var(--shallows)" />
        </linearGradient>
        <radialGradient id="moon-halo">
          <stop stopColor="#fff4b9" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffda92" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lake-light" cx=".68" cy=".28" r=".55">
          <stop stopColor="#fff4bb" stopOpacity=".42" />
          <stop offset="1" stopColor="#fff4bb" stopOpacity="0" />
        </radialGradient>
        <path id="glints" d="M-28 0h13m6 0H7m11 0h4M-18 6H2m5 0h10M-5 12h7" stroke="#fffde3" strokeWidth="2.2" />
        <pattern id="silk" width="134" height="57" patternUnits="userSpaceOnUse">
          <path d="M4 12h27m6 0h3m41 19h42M52 42h15M17 48h7M65 6h7" stroke="#fffceb" opacity=".38" strokeWidth="1.6" />
          <path d="M31 22h20m56 -12h11M79 51h26" stroke="#217a80" opacity=".25" />
        </pattern>
        <g id="tree">
          <ellipse rx="13" ry="3" fill="#295d53" opacity=".22" />
          <path d="M-2 1v-21h4V1" fill="#775c3c" />
          <path d="M-11 -13Q-16 -19 -10 -24Q-10 -34 -2 -35Q7 -37 8 -27Q16 -24 11 -15Q5 -7 -11 -13" />
          <path d="M-11 -20Q-10 -38 2 -34Q-6 -31 -5 -21Z" fill="#fff4ab" opacity=".36" />
          <path d="M0 -7v-16m0 9-6-5m6 2 5-5" stroke="#324f40" opacity=".48" fill="none" />
          <path d="M-13 -21Q-12 -28 -9 -28Q-5 -40 4 -35Q10 -32 9 -27Q14 -25 12 -19Q5 -19 3 -24Q-6 -20 -13 -21" fill="#f9fdff" opacity="var(--snow)" />
        </g>
        <g id="willow">
          <path d="M2 0Q-5 -18 2 -39M-1 -19Q1 -37 12 -36M-1 -24Q-7 -36 -14 -31" stroke="#855f3b" strokeWidth="4" fill="none" />
          <path d="M-21 -21Q-19 -45 -8 -39Q2 -56 13 -39Q25 -38 19 -14Q14 -29 7 -30Q6 -22 0 -15Q1 -34 -21 -21" fill="var(--leaf)" />
          <path d="M-18 -9Q-24 -38 -6 -36Q-14 -25 -10 -16M-2 -25Q-1 -37 5 -39Q16 -35 11 -14M6 -35Q19 -38 17 -4" stroke="var(--leaf-light)" strokeWidth="3.5" fill="none" />
          <path d="M-15 -26Q-17 -18 -13 -5M7 -31Q9 -24 6 -8M19 -30Q24 -21 22 -16" stroke="var(--pine)" strokeWidth="2.5" fill="none" />
          <path d="M-16 -34Q-1 -52 15 -36" fill="none" stroke="white" strokeWidth="7" opacity="var(--snow)" />
        </g>
        <g id="village">
          <path d="M-33 0v-26h58v26Z" fill="#fff5d9" />
          <path d="M-42 -22l9-11h52l13 11Z" fill="#325952" />
          <path d="M-12 0v-13H3V0M-27 -8v-7h7v7M12 -8v-7h7v7" fill="#976844" />
          <path d="M-7 3v-32L6 -42L20 -29H46V3Z" fill="#fff9df" />
          <path d="M6 -42H37L53 -29H20Z" fill="#47665c" />
          <path d="M-11 -27L6 -43L20 -29H53" stroke="#254846" strokeWidth="3" fill="none" />
          <path d="M2 3v-16h9V3M20 -10v-8h6v8m6 0v-8h6v8" fill="#805739" />
          <circle cx="6" cy="-26" r="4" fill="#325952" />
          <path d="M-35 -32H-6M5 -42H37L50 -30" fill="none" stroke="white" strokeWidth="5" opacity="var(--snow)" />
        </g>
        <g id="hall">
          <path d="M-31 0h62l-4-5h-54Z" fill="#ffefcc" />
          <path d="M-23 -5v-22h46v22" fill="#ffdfa0" />
          <path d="M-21 -5v-18m10 18v-18M0 -5v-18M11 -5v-18M21 -5v-18" stroke="#ac4b31" strokeWidth="5" />
          <path d="M-37 -28Q-21 -22 -9 -39H9Q21 -22 37 -28L28 -20H-28Z" fill="#234d4b" />
          <path d="M-37 -28Q-21 -22 -9 -39H9Q21 -22 37 -28M-13 -40H13" stroke="#e7a94f" strokeWidth="2.5" fill="none" />
          <path d="M-25 -18H25" stroke="#a9402f" strokeWidth="3" />
          <path d="M-35 -29Q-23 -24 -10 -40H10Q23 -24 35 -29" fill="none" stroke="white" strokeWidth="5" opacity="var(--snow)" />
        </g>
        <g id="boat">
          <path d="M-41 6h67m-40 5h26" stroke="#fffcdf" strokeWidth="2" />
          <path d="M-34 -5Q0 1 32 -6L22 3H-23Z" fill="#773e2c" />
          <path d="M-17 -4v-11H10v11" fill="#ffedba" />
          <path d="M-21 -13l6-6H6l9 6Z" fill="#294d48" />
          <path d="M-14 -4v-9m9 9v-9m10 9v-9" stroke="#ae5835" strokeWidth="4" />
          <path d="M19 -5v-8l-4 4m4-2L37 4" stroke="#354f46" strokeWidth="2" fill="none" />
          <path d="M14 -14l5-4 5 4Z" fill="#d37338" />
        </g>
        <path id="mist" d="M0 0q18 -9 52 -6q24 -22 56 -8q20 0 26 6q60 -1 83 8Z" fill="#fff9dd" />
        <path id="bank" d="M356 239Q417 220 479 231C535 177 742 198 800 216Q868 219 895 270Q953 295 981 364L974 408Q1013 453 965 490L930 516Q918 568 881 588Q902 634 825 670L777 682Q747 711 669 704L619 696Q572 733 519 698L467 682C449 632 370 703 357 641Q303 601 335 556L314 514Q278 539 244 512Q197 458 253 431L277 382Q243 367 286 339Q313 328 307 290Z" />
      </defs>

      <rect x="-1200" y="-900" width="3600" height="1800" fill="var(--sky)" />
      <rect x="-1200" width="3600" height="224" fill="url(#sky)" />
      <use className="lake-mist" href="#mist" x="529" y="105" opacity=".8" />
      <use className="lake-mist" href="#mist" x="941" y="81" opacity=".64" style={{ animationDelay: "-22s" }} />
      <text
        x="54"
        y={locale === "zh" ? 78 : 79}
        fontFamily="var(--display)"
        fontWeight="700"
        fontSize={locale === "zh" ? 55 : 42}
        letterSpacing={locale === "zh" ? 9 : 3}
        fill="#204f47"
      >
        {locale === "zh" ? "西湖" : "WEST LAKE"}
      </text>
      <path d="M-1200 187H-40Q4 127 48 93Q70 74 100 78Q125 63 156 78Q185 70 216 90Q250 72 278 82Q302 65 329 86Q365 78 400 108L447 88Q491 63 550 116Q590 97 645 132Q773 75 855 133Q940 50 1010 117Q1108 65 1240 140H2400V272H-1200Z" fill="var(--ridge)" />
      <path d="M-1200 216H-50Q90 112 140 144L214 79Q240 46 287 111L348 160Q421 103 476 131L560 178Q634 120 692 145L770 172Q865 95 921 132Q994 85 1077 172Q1166 108 1290 171H2400V289H-1200Z" fill="url(#jade)" />
      <use className="lake-mist" href="#mist" x="283" y="151" opacity=".65" style={{ animationDelay: "-10s" }} />
      <use className="lake-mist" href="#mist" x="682" y="169" opacity=".56" style={{ animationDelay: "-32s" }} />
      <path d="M-1200 235H-25Q81 184 155 209Q197 155 257 184Q301 136 356 176Q418 135 497 198L624 187Q725 160 790 190Q873 106 965 181Q1004 154 1051 186Q1140 141 1270 216H2400V905H-1200Z" fill="url(#land)" />
      <path d="M-1200 335H-50Q40 179 103 263Q161 175 218 259L299 329Q150 304 0 435H-1200Z" fill="url(#jade)" />
      <path d="M-1200 476H-80Q41 359 90 397Q157 301 211 368L287 476Q210 430 154 477L0 531H-1200Z" fill="url(#jade)" />
      <path d="M-1200 574H0Q114 471 180 548Q218 508 277 561L407 723L0 847H-1200Z" fill="url(#jade)" />
      <use href="#mist" x="4" y="340" opacity=".67" />
      <use href="#mist" x="57" y="608" opacity=".5" />
      <path d="M-1200 836H0Q110 679 218 735Q307 632 410 730Q483 677 570 765Q634 713 719 748Q784 658 881 691Q974 557 1040 623Q1141 503 1270 601H2400V1050H-1200Z" fill="url(#jade)" />
      <path d="M-1200 875H0Q147 752 260 834Q360 722 531 847Q606 776 781 832Q897 684 984 761Q1065 685 1233 736H2400V1080H-1200Z" fill="url(#jade)" />
      <use href="#mist" x="875" y="790" opacity=".6" />
      <g fill="none" stroke="#fff6d7" strokeWidth="6" opacity=".85">
        <path d="M-40 541Q173 527 207 481T289 342Q290 203 443 206T835 193Q989 191 1004 336T996 496Q962 570 895 656T657 730Q512 796 322 709T-30 874" />
        <path d="M261 386Q219 282 89 269M973 553Q1040 541 1062 696M977 289Q1112 269 1260 349M1002 438Q1106 378 1290 473" />
      </g>
      <use href="#bank" fill="url(#water)" stroke="#629f86" strokeWidth="15" />
      <use href="#bank" fill="url(#lake-light)" />
      <use href="#bank" fill="none" stroke="#e2f5ca" strokeWidth="12" opacity=".38" />
      <use href="#bank" fill="url(#silk)" stroke="#fff2c9" strokeWidth="6" />
      <g className="season-art summer-art" fill="none" stroke="#e7fffa" strokeWidth="1.5">
        {[[512, 296], [835, 331], [715, 385], [533, 421], [889, 456], [661, 493], [379, 568], [782, 539], [539, 633]].map(([x, y], i) => (
          <ellipse key={x} className="rain-ring" cx={x} cy={y} rx="12" ry="4" style={{ animationDelay: `${-i * .7}s` }} />
        ))}
      </g>
      <g className="season-art autumn-art" transform="translate(851 354)">
        <circle r="66" fill="url(#moon-halo)" />
        <circle r="24" fill="#fff6cb" opacity=".9" />
        <path d="M-27 -7h30m2 0h23M-24 6h11m6 0h34M-19 17h30" stroke="var(--lake)" strokeWidth="2.5" />
        <path className="lake-glints" d="M-22 28h13m6 0h24M-16 35h25m-16 8H7" stroke="#fff3be" strokeWidth="3" />
      </g>
      {[[508, 327], [724, 352], [876, 306], [801, 418], [536, 482], [718, 528], [815, 590], [491, 611]].map(([x, y], i) => (
        <use key={x} href="#glints" x={x} y={y} opacity=".65" className="lake-glints" style={{ animationDelay: `${-i * 1.7}s` }} />
      ))}
      <defs>
        <path id="causeways" d="M325 273L302 405L322 555L386 677M437 211L445 470L466 690M421 237L482 266L561 246L680 335L880 205" fill="none" />
      </defs>
      <use href="#causeways" stroke="#236f6e" strokeWidth="21" opacity=".28" transform="translate(2 4)" />
      <use href="#causeways" stroke="#578f71" strokeWidth="17" />
      <use href="#causeways" stroke="var(--path)" strokeWidth="9" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(${439 + i * 2 + Math.max(0, i - 3) * 6} ${282 + i * 71})`}>
          <path d="M-8 0H8" stroke="#fff9df" strokeWidth="13" />
          <use href="#tree" x="-7" y="34" fill={i % 2 ? "var(--leaf)" : "var(--bloom)"} />
          <use href="#willow" transform="translate(8 61) scale(.75)" />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <use key={i} href={i % 3 ? "#willow" : "#tree"} transform={`translate(${690 + i * 18} ${328.5 - i * 11.7}) scale(.6)`} fill="var(--bloom)" />
      ))}
      <g transform="translate(840 231) rotate(-33)">
        <path d="M-39 6Q0 -31 39 6H19Q0 -14 -19 6Z" fill="#fff6d9" stroke="#a4875a" strokeWidth="2" />
        <path d="M-39 0Q0 -37 39 0" stroke="#fffae9" fill="none" strokeWidth="4" />
        <path d="M-39 0Q-22 -17 -4 -18M9 -17Q25 -14 39 0" stroke="white" fill="none" strokeWidth="8" opacity="var(--snow)" />
      </g>
      <g fill="var(--island)" stroke="var(--path)" strokeWidth="4">
        <path d="M476 251Q495 213 541 222Q587 184 650 246L683 335Q640 337 598 297Q521 300 476 251Z" />
        <path d="M487 380Q511 351 545 365Q579 351 584 377Q537 398 487 380Z" />
        <path d="M570 437Q600 415 643 434Q634 455 570 437Z" />
        <path d="M571 552Q576 505 634 518Q683 498 704 545Q723 586 650 582Q581 601 571 552Z" />
        <path d="M322 604Q356 552 407 593Q430 596 455 661L512 700L398 702Z" />
      </g>
      <path d="M594 551Q598 524 630 537L675 530Q707 567 648 564Q599 579 594 551Z" fill="#76bdb0" />
      <path d="M587 549L634 553L681 545M646 574L634 553L629 529" fill="none" stroke="#fff1ce" strokeWidth="5" />
      <Grove x={495} y={260} count={9} />
      <Grove x={588} y={284} count={6} blossom />
      <Grove x={505} y={378} count={6} scale={0.8} />
      <Grove x={583} y={545} count={4} scale={0.7} />
      <Grove x={342} y={639} count={7} blossom />
      <Grove x={340} y={672} count={6} />
      <Grove x={81} y={267} count={10} />
      <Grove x={323} y={214} count={9} />
      <Grove x={770} y={195} count={13} />
      <Grove x={953} y={278} count={6} blossom />
      <EastShore />
      {[976, 952, 927, 910, 942].map((x, i) => (
        <use key={x} href="#willow" transform={`translate(${x} ${501 + i * 21}) scale(1.22)`} />
      ))}
      <Grove x={457} y={746} count={9} />
      <Grove x={648} y={729} count={8} />
      <Grove x={790} y={703} count={7} blossom />
      <Grove x={987} y={679} count={10} />
      <Grove x={263} y={808} count={9} blossom />
      <Grove x={35} y={740} count={9} scale={1.8} />
      <Grove x={1079} y={856} count={8} scale={1.9} />
      <path d="M-1200 557H-70Q74 368 227 491Q155 499 107 564L0 663H-1200Z" fill="var(--leaf)" />
      <g fill="none" stroke="var(--leaf-light)" strokeWidth="6">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <path key={i} d={`M-25 ${519 + i * 20}Q64 ${422 + i * 15} ${194 - i * 18} ${482 + i * 10}`} />
        ))}
      </g>
      <use href="#village" transform="translate(149 452) scale(.84)" />
      <Grove x={65} y={455} count={4} />
      <path d="M-1200 702H-53Q16 507 187 521Q136 644 28 692Z" fill="url(#jade)" />
      <use href="#mist" transform="translate(13 574) scale(.66)" opacity=".75" />
      <use href="#hall" x="122" y="266" />
      <use href="#hall" x="179" y="264" />
      <use href="#hall" x="155" y="238" />
      <use href="#hall" x="371" y="220" />
      <use href="#hall" x="611" y="257" />
      <use href="#hall" x="606" y="436" />
      <use href="#hall" transform="translate(682 551) scale(.65)" />
      <use href="#hall" x="616" y="746" />
      <use href="#hall" x="1040" y="662" />
      <use href="#hall" transform="translate(1040 635) scale(.77)" />
      <use href="#hall" transform="translate(1040 615) scale(.54)" />
      <BaochuPagoda x={849} y={185} />
      <LeifengPagoda x={764} y={710} />
      {[592, 635, 675].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 636 : 617})`}>
          <ellipse className="lake-ripple" rx="17" ry="4" fill="none" stroke="#fffbe2" strokeWidth="1.5" style={{ animationDelay: `${-i * 1.3}s` }} />
          <ellipse rx="11" ry="2.5" fill="#347e7d" stroke="#fffbe2" strokeWidth="1.5" />
          <path d="M-7 0H7L4 -6Q12 -14 3 -18L7 -21L0 -30L-7 -21L-3 -18Q-12 -14 -4 -6Z" fill="#fff1ce" stroke="#836e50" strokeWidth="1.4" />
          <circle cy="-12" r="2.5" fill="#665539" />
        </g>
      ))}
      <LakeBoat x={762} y={391} scale={1} delay={-4} />
      <LakeBoat x={519} y={568} scale={-0.78} delay={-17} />
      <LakeBoat x={847} y={562} scale={0.65} delay={-9} />
      <g stroke="#fffae0" opacity=".85" fill="none" strokeWidth="2">
        <path d="M820 354h47m17 0h43m-90 6h14m37 0h25M607 645h50m-38 6h30M560 448h31m13 3h30" />
      </g>
      {[345, 367, 381, 398, 357, 385].map((x, i) => (
        <g className="season-art summer-art" key={x} transform={`translate(${x} ${345 + i * 9})`}>
          <ellipse rx="14" ry="6" fill="#438b60" />
          <path d="M0 0Q-12 -3 -10 -14L-4 -10L0 -18L5 -10L10 -14Q11 -3 0 0" fill="#fc9d97" />
        </g>
      ))}
      <g className="lake-flock" fill="none" stroke="#365c53" strokeWidth="2.7">
        {[[466, 72, 1], [495, 91, .82], [432, 88, .7]].map(([x, y, size], i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
            <path className="bird-wings" d="M-14 -8Q-4 -9 0 0Q3 -10 14 -12" style={{ animationDelay: `${-i * .65}s` }} />
          </g>
        ))}
      </g>
      <Grove x={-32} y={874} count={8} scale={2.4} />
      <Grove x={197} y={908} count={7} scale={1.7} />
      <Grove x={810} y={906} count={9} scale={1.8} />
      <Grove x={1007} y={880} count={8} scale={2.5} />
      <path d="M-1200 805H-80C162 810 288 976 537 892Q705 826 836 889Q1171 838 1300 794H2400V1810H-1200Z" fill="url(#jade)" />
      <LakeWeather />
      <g fill="#204f47" fontFamily="var(--display)" fontWeight="700">
        {locale === "zh" ? (
          <>
            <rect x="186" y="40" width="28" height="51" rx="4" fill="#bc4933" />
            <text x="192" y="60" fontSize="16" fill="#fff8df">杭<tspan x="192" dy="21">州</tspan></text>
            <text x="57" y="113" fontSize="14" letterSpacing="4">WEST LAKE</text>
            <text x="694" y="475" fontSize="33" letterSpacing="13" fill="#165e65" opacity=".8">外西湖</text>
            <text x="699" y="502" fontSize="14" letterSpacing="5" fill="#185c61">WAI XI HU</text>
            <text x="675" y="240" fontSize="17" letterSpacing="4" fill="#266f70">北里湖</text>
            <text x="369" y="500" fontSize="17" fill="#266f70" textAnchor="middle">西<tspan x="369" dy="20">里</tspan><tspan x="369" dy="20">湖</tspan></text>
          </>
        ) : (
          <>
            <rect x="342" y="40" width="28" height="51" rx="4" fill="#bc4933" />
            <text x="348" y="60" fontSize="16" fill="#fff8df" fontFamily="var(--display)">杭<tspan x="348" dy="21">州</tspan></text>
            <text x="57" y="108" fontSize="12" letterSpacing="4" fontFamily="var(--display)">HANGZHOU · ZHEJIANG</text>
            <text x="775" y="470" fontSize="27" letterSpacing="1" fill="#165e65" opacity=".8" textAnchor="middle">Outer West Lake</text>
            <text x="710" y="238" fontSize="13" fill="#266f70" textAnchor="middle">North Inner Lake</text>
            <text x="378" y="503" fontSize="13" fill="#266f70" textAnchor="middle">West</text>
            <text x="378" y="520" fontSize="13" fill="#266f70" textAnchor="middle">Inner Lake</text>
          </>
        )}
      </g>
    </g>
  );
});
