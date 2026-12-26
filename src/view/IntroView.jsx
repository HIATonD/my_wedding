import { DATA } from "../models/weddingModel";

export default function IntroView({ c }) {
  return (
    <section className="dark intro">
      <p>Trân trọng kính mời bạn đến chung vui</p>
      <h1>
        {DATA.groom}
        <br />
        &amp;
        <br />
        {DATA.bride}
      </h1>
      <button onClick={c.openCard}>Mở thiệp</button>
    </section>
  );
}
