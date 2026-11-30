
import { Link } from "react-router-dom";

export function PageHeader({ title, description }) {
  return (
    <div className="hd">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function CardGrid({ items, columns = "c3" }) {
  return (
    <div className={`grid ${columns}`}>
      {items.map((item, index) => (
        <div className="card" key={index}>
          <div className="ic">{item.icon}</div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export function PageCTA({ title, button = "Let's Discuss", to = "/quote" }) {
  return (
    <div className="card cta">
      <h3>{title}</h3>
      <Link className="btn" to={to}>{button} ↗</Link>
    </div>
  );
}
