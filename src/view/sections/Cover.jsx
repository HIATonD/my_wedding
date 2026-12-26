import { DATA } from "../../models/weddingModel";
import { bg } from "../bg";

export default function Cover({ c }) {
  const { y, m, d, offset, days } = c.calendar;
  return (
    <section>
      <div className="photo arch" style={bg(DATA.cover)} />
      <h1>
        {DATA.groom}
        <br />
        &amp;
        <br />
        {DATA.bride}
      </h1>
      <p>
        {d}.{m}.{y}
      </p>
    </section>
  );
}
