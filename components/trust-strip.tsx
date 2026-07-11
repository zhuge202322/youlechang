import { BadgeCheck, Factory, Globe2, PencilRuler } from "lucide-react";

const proofPoints = [
  { icon: BadgeCheck, value: "20+ Years", label: "Commercial playground experience" },
  { icon: Factory, value: "Factory Direct", label: "Design and manufacturing team" },
  { icon: PencilRuler, value: "Made to Fit", label: "Custom layouts, colors and themes" },
  { icon: Globe2, value: "Global Support", label: "Export packing and logistics" },
];

export function TrustStrip() {
  return <aside className="trust-strip" aria-label="SafeFun project capabilities">
    <div className="container trust-strip-grid">
      {proofPoints.map(({ icon: Icon, value, label }) => <div className="trust-point" key={value}>
        <span className="trust-icon"><Icon/></span>
        <span><b>{value}</b><small>{label}</small></span>
      </div>)}
    </div>
  </aside>;
}
