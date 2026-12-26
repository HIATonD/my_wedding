import { DATA } from "../../models/weddingModel";

export default function Families({ c }) {
  return (
    <section className="soft">
      <h2>Hai gia đình</h2>
      <div className="two">
        {DATA.families.map((f) => (
          <div key={f.side}><h3>{f.side}</h3><p>{f.parents}</p></div>
        ))}
      </div>
    </section>
  );
}
