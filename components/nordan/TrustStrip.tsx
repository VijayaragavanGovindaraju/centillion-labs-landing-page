import { c } from "@/lib/content";

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Enterprise Trust & Governance">
      <div className="container">
        <ul className="trust-strip-grid">
          {c.trustStrip.map((item, idx) => (
            <li className="trust-strip-item" key={item}>
              <span className="trust-strip-index">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
