import { useWeddingController } from "./controllers/useWeddingController";
import IntroView from "./view/IntroView";
import InviteView from "./view/InviteView";
import "./view/thiep.css";

export default function App() {
  const c = useWeddingController();
  return (
    <div className="tc" onClick={c.tap}>
      {c.open ? <InviteView c={c} /> : <IntroView c={c} />}
      {c.sparks.map(({ id, ...style }) => (
        <span key={id} className="spark" style={style} />
      ))}
      <button
        className="sound"
        aria-pressed={c.sound}
        onClick={() => c.setSound(!c.sound)}
      >
        {c.sound ? "Tắt âm" : "Bật âm"}
      </button>
    </div>
  );
}
