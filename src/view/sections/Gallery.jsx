import { DATA } from "../../models/weddingModel";
import { bg } from "../bg";

export default function Gallery({ c }) {
  const { setZoom } = c;
  return (
    <section>
      <h2>Khoảnh khắc của chúng mình</h2>
      <div className="gallery">
        {DATA.photos.map((p, i) => (
          <button key={i} className="photo" style={bg(p)} aria-label={"Phóng to ảnh " + (i + 1)}
            onClick={() => setZoom(p)} />
        ))}
      </div>
    </section>
  );
}
