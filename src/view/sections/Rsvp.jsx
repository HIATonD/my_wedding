export default function Rsvp({ c }) {
  const { name, setName, sent, sendRsvp } = c;
  return (
    <section className="soft">
      <h2>Xác nhận tham dự</h2>
      {sent ? (
        <p>Cảm ơn {name}, chúng mình đã ghi nhận.</p>
      ) : (
        <form onSubmit={sendRsvp}>
          <input required aria-label="Tên của bạn" placeholder="Tên của bạn"
            value={name} onChange={(e) => setName(e.target.value)} />
          <select aria-label="Bạn có tham dự không">
            <option>Mình sẽ đến</option>
            <option>Mình không đến được</option>
          </select>
          <button type="submit">Gửi xác nhận</button>
        </form>
      )}
    </section>
  );
}
