export default function ResultCard({ item }) {
  return (
    <article className="card">
      <a href={item.url || "#"} target="_blank" rel="noreferrer" className="card-link">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-snippet">{item.snippet}</p>
        <div className="card-url">{item.url}</div>
      </a>
    </article>
  );
}
