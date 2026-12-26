import { bg } from "../bg";

export default function Lightbox({ c }) {
  if (c.zoom === null) return null;
  const { zoom, setZoom } = c;
  return (
    <div className="light" role="button" tabIndex={0} aria-label="Đóng ảnh"
      onClick={() => setZoom(null)} onKeyDown={() => setZoom(null)}>
      <div className="photo" style={bg(zoom)} />
    </div>
  );
}
