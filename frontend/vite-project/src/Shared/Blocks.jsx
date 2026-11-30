import { Link } from 'react-router-dom';

export function Tiles({ items, base, label }) {
    return <div className="tile-grid">{items.map((item) => (
        <Link className={`tile tone-${item.color || 'blue'}`} to={`${base}/${item.id}`} key={item.id}>
            <span className="eyebrow">{label ? label(item) : item.category || item.type}</span>
            <h2>{item.title}</h2><p>{item.intro}</p>
            {item.months && <small>{item.months} мес.</small>}
        </Link>
    ))}</div>;
}

export function Missing({ title = 'Страница не найдена' }) {
    return <div className="shell page-stack"><h1>{title}</h1></div>;
}
