import type { Widget } from "@workspace/api-client-react";

interface WidgetPreviewProps {
  widget: Pick<Widget, "title" | "tags" | "categoryName" | "imageUrl">;
  className?: string;
}

function GlassmorphismPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f4c81" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1a1a2e" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="card-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
        <filter id="blur-bg">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <rect width="320" height="180" fill="url(#bg-glass)" />
      <circle cx="60" cy="40" r="50" fill="#29b6f6" opacity="0.3" filter="url(#blur-bg)" />
      <circle cx="260" cy="140" r="60" fill="#00e5ff" opacity="0.2" filter="url(#blur-bg)" />
      <rect x="60" y="30" width="200" height="120" rx="16" fill="url(#card-glass)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <rect x="60" y="30" width="200" height="120" rx="16" fill="rgba(255,255,255,0.03)" />
      <circle cx="90" cy="65" r="16" fill="rgba(41,182,246,0.6)" />
      <text x="90" y="70" textAnchor="middle" fill="white" fontSize="13" fontFamily="sans-serif" fontWeight="bold">F</text>
      <rect x="115" y="55" width="90" height="8" rx="4" fill="rgba(255,255,255,0.7)" />
      <rect x="115" y="69" width="60" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="75" y="95" width="170" height="1" fill="rgba(255,255,255,0.15)" />
      <rect x="75" y="108" width="170" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
      <rect x="75" y="120" width="130" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">GlassmorphismCard</text>
    </svg>
  );
}

function BottomNavPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="phone-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1117" />
          <stop offset="100%" stopColor="#161b22" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#phone-bg)" />
      <rect x="85" y="10" width="150" height="160" rx="20" fill="#1a1f2e" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="140" y="16" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
      <rect x="92" y="28" width="136" height="100" rx="4" fill="#0d1117" />
      <rect x="100" y="36" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="100" y="46" width="80" height="4" rx="2" fill="rgba(255,255,255,0.07)" />
      <rect x="100" y="54" width="70" height="4" rx="2" fill="rgba(255,255,255,0.07)" />
      <rect x="92" y="132" width="136" height="34" rx="0" fill="#1e2433" />
      <rect x="92" y="132" width="136" height="1" fill="rgba(255,255,255,0.08)" />
      <g>
        <circle cx="118" cy="147" r="10" fill="rgba(41,182,246,0.15)" />
        <rect x="113" y="143" width="10" height="2" rx="1" fill="#29b6f6" />
        <rect x="113" y="147" width="10" height="2" rx="1" fill="#29b6f6" />
        <rect x="113" y="151" width="10" height="2" rx="1" fill="#29b6f6" />
        <rect x="110" y="158" width="16" height="4" rx="2" fill="#29b6f6" />
        <text x="118" y="161" textAnchor="middle" fill="#29b6f6" fontSize="5" fontFamily="sans-serif">Home</text>
      </g>
      <g>
        <rect x="149" y="143" width="10" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
        <rect x="149" y="147" width="10" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
        <rect x="149" y="151" width="10" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
        <text x="154" y="161" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif">Search</text>
      </g>
      <g>
        <circle cx="191" cy="147" r="6" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        <text x="191" y="161" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif">Profile</text>
      </g>
      <rect x="85" y="132" width="150" height="38" rx="0" fill="transparent" />
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">AnimatedBottomNavBar</text>
    </svg>
  );
}

function TextFieldPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="tf-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1117" />
          <stop offset="100%" stopColor="#1a1a2e" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#tf-bg)" />
      <rect x="50" y="20" width="220" height="140" rx="12" fill="#161b27" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <text x="70" y="50" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif">Email address</text>
      <rect x="62" y="56" width="196" height="36" rx="8" fill="#1e2433" stroke="#29b6f6" strokeWidth="1.5" />
      <text x="76" y="79" fill="rgba(255,255,255,0.85)" fontSize="11" fontFamily="sans-serif">user@example.com</text>
      <rect x="62" y="56" width="196" height="2" rx="1" fill="transparent" />
      <rect x="62" y="90" width="196" height="1.5" rx="0.75" fill="#29b6f6" />
      <text x="70" y="110" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif">Password</text>
      <rect x="62" y="116" width="196" height="36" rx="8" fill="#1e2433" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <circle cx="84" cy="134" r="3" fill="rgba(255,255,255,0.4)" />
      <circle cx="96" cy="134" r="3" fill="rgba(255,255,255,0.4)" />
      <circle cx="108" cy="134" r="3" fill="rgba(255,255,255,0.4)" />
      <circle cx="120" cy="134" r="3" fill="rgba(255,255,255,0.4)" />
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">CustomTextField</text>
    </svg>
  );
}

function ButtonPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="180" fill="#0d1117" />
      <rect x="80" y="30" width="160" height="44" rx="22" fill="#29b6f6" />
      <text x="160" y="58" textAnchor="middle" fill="white" fontSize="14" fontFamily="sans-serif" fontWeight="600">Get Started</text>
      <rect x="80" y="90" width="160" height="44" rx="22" fill="transparent" stroke="#29b6f6" strokeWidth="2" />
      <text x="160" y="118" textAnchor="middle" fill="#29b6f6" fontSize="14" fontFamily="sans-serif" fontWeight="600">Learn More</text>
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">FlutterButton</text>
    </svg>
  );
}

function AnimationPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="anim-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1117" />
          <stop offset="100%" stopColor="#1a0a2e" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#anim-bg)" />
      <circle cx="160" cy="85" r="45" fill="none" stroke="#29b6f6" strokeWidth="3" strokeDasharray="70 212" strokeLinecap="round" />
      <circle cx="160" cy="85" r="35" fill="none" stroke="#00e5ff" strokeWidth="2" strokeDasharray="40 180" strokeLinecap="round" opacity="0.6" />
      <circle cx="160" cy="85" r="22" fill="rgba(41,182,246,0.15)" />
      <text x="160" y="90" textAnchor="middle" fill="#29b6f6" fontSize="14" fontFamily="sans-serif" fontWeight="bold">78%</text>
      <text x="160" y="150" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif">Animated progress</text>
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">AnimatedWidget</text>
    </svg>
  );
}

function ListPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="180" fill="#0d1117" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="40" y={20 + i * 38} width="240" height="30" rx="8" fill="#161b27" />
          <circle cx="62" cy={35 + i * 38} r="10" fill={i === 0 ? "rgba(41,182,246,0.4)" : "rgba(255,255,255,0.06)"} />
          <rect x="80" y={29 + i * 38} width={90 - i * 10} height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <rect x="80" y={38 + i * 38} width={60 - i * 5} height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        </g>
      ))}
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">ListViewWidget</text>
    </svg>
  );
}

function LayoutPreview() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="180" fill="#0d1117" />
      <rect x="20" y="16" width="280" height="30" rx="6" fill="#161b27" />
      <rect x="30" y="24" width="60" height="6" rx="3" fill="rgba(41,182,246,0.6)" />
      <rect x="240" y="24" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="20" y="56" width="134" height="80" rx="6" fill="#161b27" />
      <rect x="30" y="66" width="114" height="50" rx="4" fill="#1e2433" />
      <rect x="30" y="122" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <rect x="30" y="131" width="60" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
      <rect x="166" y="56" width="134" height="80" rx="6" fill="#161b27" />
      <rect x="176" y="66" width="114" height="50" rx="4" fill="#1e2433" />
      <rect x="176" y="122" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <rect x="176" y="131" width="60" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
      <rect x="20" y="146" width="280" height="20" rx="6" fill="#161b27" />
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">ResponsiveLayout</text>
    </svg>
  );
}

function GenericPreview({ title }: { title: string }) {
  const initials = title.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="gen-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1827" />
          <stop offset="100%" stopColor="#0a1520" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#gen-bg)" />
      <rect x="100" y="50" width="120" height="80" rx="12" fill="rgba(41,182,246,0.08)" stroke="rgba(41,182,246,0.2)" strokeWidth="1" />
      <text x="160" y="100" textAnchor="middle" fill="rgba(41,182,246,0.5)" fontSize="28" fontFamily="monospace" fontWeight="bold">{initials}</text>
      <text x="160" y="175" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="9" fontFamily="monospace">{title}</text>
    </svg>
  );
}

function selectPreview(widget: WidgetPreviewProps["widget"]) {
  const tags = widget.tags ?? [];
  const cat = (widget.categoryName ?? "").toLowerCase();

  if (tags.includes("glass") || tags.includes("blur") || tags.includes("glassmorphism")) return <GlassmorphismPreview />;
  if (tags.includes("bottom-nav") || tags.includes("navigation") || cat === "navigation") return <BottomNavPreview />;
  if (tags.includes("text-field") || tags.includes("input") || tags.includes("form") || cat === "inputs") return <TextFieldPreview />;
  if (tags.includes("button") || cat === "buttons") return <ButtonPreview />;
  if (tags.includes("animation") || tags.includes("animated") || cat === "animation") return <AnimationPreview />;
  if (tags.includes("list") || tags.includes("listview")) return <ListPreview />;
  if (cat === "layouts") return <LayoutPreview />;
  return <GenericPreview title={widget.title} />;
}

export function WidgetPreview({ widget, className }: WidgetPreviewProps) {
  if (widget.imageUrl) {
    return (
      <div className={`aspect-video overflow-hidden bg-muted ${className ?? ""}`}>
        <img
          src={widget.imageUrl}
          alt={widget.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
    );
  }

  return (
    <div className={`aspect-video overflow-hidden bg-[#0d1117] ${className ?? ""}`}>
      {selectPreview(widget)}
    </div>
  );
}
