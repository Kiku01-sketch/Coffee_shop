import { Product } from "../data/products";

/**
 * Hand-drawn parametric coffee pouch — every bag on the shelf is
 * the same illustration, tinted per lot.
 */
export default function CoffeeBag({
  product,
  className,
  title = true,
}: {
  product: Product;
  className?: string;
  title?: boolean;
}) {
  const words = product.name.split(" ");
  const line1 = words[0];
  const line2 = words.slice(1).join(" ");
  const lotNum = product.lot.replace("Lot ", "");

  return (
    <svg
      viewBox="0 0 240 330"
      className={className}
      role="img"
      aria-label={`${product.name} — ${product.origin} coffee bag`}
    >
      {/* top crimp fold */}
      <rect x="62" y="14" width="116" height="32" rx="8" fill={product.bagDark} />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1={76 + i * 12.5}
          y1="19"
          x2={76 + i * 12.5}
          y2="41"
          stroke={product.bagInk}
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      <circle cx="120" cy="30" r="4.5" fill="#f3ebdc" fillOpacity="0.9" />

      {/* body */}
      <path
        d="M52 42 L188 42 L197 286 Q198 306 178 306 L62 306 Q42 306 43 286 Z"
        fill={product.bagColor}
      />
      {/* right-side shadow */}
      <path
        d="M188 42 L197 286 Q198 306 178 306 L166 306 Q184 306 183 286 L175 42 Z"
        fill="#1f130c"
        opacity="0.16"
      />
      {/* left highlight */}
      <path d="M57 50 L50 282" stroke="#faf5e9" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
      {/* crease under fold */}
      <path d="M52 56 Q120 64 188 56" stroke="#1f130c" strokeOpacity="0.18" strokeWidth="2" fill="none" />
      {/* bottom gusset */}
      <path d="M46 282 Q120 296 195 282" stroke="#1f130c" strokeOpacity="0.2" strokeWidth="2.5" fill="none" />

      {/* roaster line */}
      <text
        x="120"
        y="82"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8"
        letterSpacing="2.5"
        fill={product.bagInk}
        fillOpacity="0.65"
      >
        EMBER &amp; ORIGIN
      </text>

      {/* label */}
      <rect x="56" y="96" width="128" height="160" rx="10" fill="#f7f0df" />
      <rect x="61" y="101" width="118" height="150" rx="7" fill="none" stroke={product.bagInk} strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="1 4" strokeLinecap="round" />

      {/* lot stamp */}
      <circle cx="120" cy="132" r="19" fill="none" stroke={product.bagColor} strokeWidth="2" />
      <circle cx="120" cy="132" r="15.5" fill="none" stroke={product.bagColor} strokeWidth="1" strokeDasharray="2 3" />
      <text x="120" y="129" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="6.5" letterSpacing="1.5" fill={product.bagInk} fillOpacity="0.7">
        LOT
      </text>
      <text x="120" y="141" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="700" fontSize="12" fill={product.bagInk}>
        {lotNum}
      </text>

      {title && (
        <>
          <text
            x="120"
            y={line2 ? 172 : 179}
            textAnchor="middle"
            fontFamily="Fraunces, serif"
            fontWeight="700"
            fontSize="19"
            fill={product.bagInk}
          >
            {line1}
          </text>
          {line2 && (
            <text
              x="120"
              y="193"
              textAnchor="middle"
              fontFamily="Fraunces, serif"
              fontWeight="700"
              fontSize="19"
              fill={product.bagInk}
            >
              {line2}
            </text>
          )}
        </>
      )}

      <text
        x="120"
        y={line2 ? 210 : 206}
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="7.5"
        letterSpacing="1.8"
        fill={product.bagInk}
        fillOpacity="0.75"
      >
        {product.origin.toUpperCase()}
      </text>

      <line x1="84" y1={line2 ? 221 : 219} x2="156" y2={line2 ? 221 : 219} stroke={product.bagInk} strokeOpacity="0.25" strokeWidth="1" />

      {/* roast level dots */}
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={92 + i * 14}
          cy={line2 ? 236 : 234}
          r="4"
          fill={i < product.roast ? product.bagInk : "none"}
          stroke={product.bagInk}
          strokeOpacity={i < product.roast ? 1 : 0.4}
          strokeWidth="1.2"
        />
      ))}

      <text
        x="120"
        y={line2 ? 248 : 246}
        textAnchor="middle"
        fontFamily="Karla, sans-serif"
        fontSize="7"
        letterSpacing="1.6"
        fill={product.bagInk}
        fillOpacity="0.55"
      >
        {product.roastLabel.toUpperCase()} ROAST
      </text>
    </svg>
  );
}
