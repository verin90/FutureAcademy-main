import { Link } from 'react-router-dom';
import { events } from '../../content';
import { Tiles } from '../../Shared/Blocks';

export default function Events() {
    const [featured, ...others] = events;
    return <div className="shell page-stack">
        <h1>Все мероприятия</h1>
        <section className="feature-strip tone-yellow">
            <div><p className="eyebrow">{featured.type}</p><h2>{featured.title}</h2><p>{featured.intro}</p></div>
            <Link className="secondary" to={`/events/${featured.id}`}>Смотреть программу</Link>
        </section>
        <Tiles items={others} base="/events" />
    </div>;
}
