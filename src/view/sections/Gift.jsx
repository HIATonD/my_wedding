import { DATA } from "../../models/weddingModel";

export default function Gift({ c }) {
  const { copied, copy } = c;
  return (
    <section className="dark">
      <h2>Mừng cưới</h2>
      <p>{DATA.bank.name}<br />{DATA.bank.number}<br />{DATA.bank.owner}</p>
      <button onClick={copy}>Sao chép số tài khoản</button>
      <p role="status">{copied}</p>
    </section>
  );
}
