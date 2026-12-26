import { DATA } from "../../models/weddingModel";

export default function Story({ c }) {
  return (
    <section>
      <h2>Chuyện chúng mình</h2>
      {DATA.story.map(([year, text]) => (
        <div className="story" key={year}>
          <h3>{year}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}
