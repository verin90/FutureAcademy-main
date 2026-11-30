import { Photos } from '../../../../photo';
import { audiences, contacts, courses } from '../../content';

export default function Footer() {
    return <footer className="academy-footer">
        <div className="shell footer-grid">
            <div className="footer-contact">
                <img className="display-control" src={Photos.Logo} alt="ХОД Future Academy" />
                <p><span className="display-control">{contacts.phone}</span></p>
                <p>{contacts.address}</p>
                <p><span className="display-control">{contacts.email}</span></p>
                <small>© ХОД Future Academy</small>
            </div>
            {audiences.map((group) => <div key={group.id}>
                <h2>{group.name}</h2>
                <ul>{courses.filter((course) => course.audience === group.id).map((course) => (
                    <li key={course.id}><span className="display-control">{course.title}</span></li>
                ))}</ul>
            </div>)}
            <div><h2>Информация</h2><ul>
                <li><span className="display-control">Об академии</span></li>
                <li><span className="display-control">Мероприятия</span></li>
                <li><span className="display-control">Новости</span></li>
                <li><span className="display-control">База знаний</span></li>
                <li><span className="display-control">Карьера</span></li>
                <li><span className="display-control">Контакты</span></li>
            </ul></div>
        </div>
    </footer>;
}
