export default function Calendar({ c }) {
  const { countdown } = c;
  const { y, m, d, offset, days } = c.calendar;
  return (
    <section>
      <h2>Tháng {m}, {y}</h2>
      <div className="cal">
        {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => <span key={t}>{t}</span>)}
        {Array.from({ length: offset }, (_, i) => <span key={"e" + i} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === d ? "on" : ""}>{i + 1}</span>
        ))}
      </div>
      <div className="count">
        {countdown.map(([label, v]) => (
          <div key={label}><span className="num">{Math.floor(v)}</span>{label}</div>
        ))}
      </div>
    </section>
  );
}
