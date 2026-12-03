import { ILLOS } from "../art/illustrations";

// The scenes are static, trusted SVG strings (see src/art/illustrations.js).
export default function Illustration({ name }) {
  return <div className="icon" dangerouslySetInnerHTML={{ __html: ILLOS[name] || ILLOS.tree }} />;
}
