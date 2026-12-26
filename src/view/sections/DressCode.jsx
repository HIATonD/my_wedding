import { DATA } from "../../models/weddingModel";

export default function DressCode({ c }) {
  return (
    <section>
      <h2>Trang phục gợi ý</h2>
      <p>Bạn mặc tông nâu, be hoặc trắng để cùng lên hình thật đẹp nhé.</p>
      <div className="dots">
        {DATA.dress.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
    </section>
  );
}
