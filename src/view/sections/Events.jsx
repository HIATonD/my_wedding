import { DATA, mapUrl } from "../../models/weddingModel";

export default function Events({ c }) {
  return (
    <section className="soft">
      <h2>Lịch hôn lễ</h2>
      {DATA.events.map((e) => (
        <div className="event" key={e.name}>
          <h3>{e.name} lúc {e.time}</h3>
          <p>{e.place}<br />{e.address}</p>
          <a className="btn" target="_blank" rel="noreferrer"
            href={mapUrl(e.address)}>
            Xem chỉ đường
          </a>
        </div>
      ))}
    </section>
  );
}
