import { Photos } from '../../../../photo';
import { audiences, contacts, courses } from '../../content';

export default function Footer() {
    return <footer className="academy-footer">
        <div className="shell footer-grid">
            <div className="footer-contact">
                <img src={Photos.Logo} alt="ХОД Future Academy" />
                <p>{contacts.phone}</p>
                <p>{contacts.address}</p>
                <p>{contacts.email}</p>
                <small>© ХОД Future Academy</small>
            </div>
            {audiences.map((group) => <div key={group.id}>
                <h2>{group.name}</h2>
                <ul>{courses.filter((course) => course.audience === group.id).map((course) => (
                    <li key={course.id}>{course.title}</li>
                ))}</ul>
            </div>)}
            <div><h2>Информация</h2><ul>
                <li>Об академии</li>
                <li>Мероприятия</li>
                <li>Новости</li>
                <li>База знаний</li>
                <li>Карьера</li>
                <li>Контакты</li>
            </ul></div>
        </div>
    </footer>;
}
