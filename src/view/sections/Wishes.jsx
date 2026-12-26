export default function Wishes({ c }) {
  const { wish, setWish, wishes } = c;
  return (
    <section>
      <h2>Gửi lời chúc</h2>
      <form onSubmit={c.addWish}>
        <input aria-label="Lời chúc" placeholder="Chúc hai bạn..." value={wish}
          onChange={(e) => setWish(e.target.value)} />
        <button type="submit">Gửi lời chúc</button>
      </form>
      {wishes.map((w, i) => <p key={wishes.length - i}>{w}</p>)}
    </section>
  );
}
