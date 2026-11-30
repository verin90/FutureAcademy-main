import { useParams } from 'react-router-dom';
import { audiences, courses, levels, types } from '../../content';
import { Breadcrumbs, Missing } from '../../Shared/Blocks';

const plans = [
    ['6 месяцев', '4 350 ₽'], ['12 месяцев', '3 900 ₽'], ['24 месяца', '3 500 ₽'],
];

export default function Course() {
    const { id } = useParams();
    const course = courses.find((item) => item.id === id);
    if (!course) return <Missing title="Курс не найден" to="/catalog" link="Все курсы" />;
    const chess = course.id === 'chess';
    const audience = audiences.find((group) => group.id === course.audience);

    return <div className="shell page-stack">
        <Breadcrumbs items={ [['Все курсы', '/catalog'], [course.title]] } />
        <section className={`detail-hero ${chess ? 'chess-hero' : 'tone-' + course.color}`}>
            <div>
                <p className="eyebrow">{types[course.type]} · {course.direction}</p><h1>{course.title}</h1><p>{course.intro}</p>
                <a className="action" href="#application">Оставить заявку</a>
            </div>
            {chess ? <div className="chess-art" aria-hidden="true"><span>♞</span><span>♟</span></div> : <dl className="detail-facts">
                <div><dt>Для кого</dt><dd>{audience.name} · {audience.age}</dd></div>
                <div><dt>Уровень</dt><dd>{levels[course.level]}</dd></div>
                <div><dt>Длительность</dt><dd>{course.months} мес.</dd></div>
            </dl>}
        </section>
        <section className="page-section"><h2>Содержание курса</h2>
            <ol className="module-list">{course.modules.map((item) => <li key={item}>{item}</li>)}</ol>
        </section>
        {chess && <section className="page-section"><h2>Продолжительность и стоимость</h2>
            <dl className="information-list">{plans.map(([duration, price]) => <div key={duration}><dt>{duration}</dt><dd>{price} в месяц</dd></div>)}</dl>
        </section>}
        <section className="page-section"><h2>Частые вопросы</h2><div className="information-list">
            <article><h3>Кому подойдёт программа?</h3><p>{audience.name}, {audience.age.toLowerCase()}. Уровень подготовки — {levels[course.level].toLowerCase()}.</p></article>
            <article><h3>Как узнать расписание занятий?</h3><p>Укажите контакты в заявке, чтобы уточнить формат и расписание.</p></article>
        </div></section>
    </div>;
}
