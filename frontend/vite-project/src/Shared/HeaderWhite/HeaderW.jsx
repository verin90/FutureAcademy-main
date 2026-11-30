import { Link, NavLink } from 'react-router-dom';
import { Photos } from '../../../../photo';
import { contacts } from '../../content';

const pages = [
    ['/catalog', 'Все курсы'], ['/events', 'Мероприятия'], ['/knowledge', 'База знаний'],
    ['/career', 'Карьера'], ['/news', 'Новости'], ['/contacts', 'Контакты'],
];

export default function HeaderW({ user }) {
    return <header className="academy-header">
        <div className="shell header-inner">
            <Link to="/" className="academy-logo" aria-label="ХОД Future Academy, главная"><img src={Photos.Logo} alt="" /></Link>
            <div className="header-links">
                <nav aria-label="Основная навигация">
                    {pages.map(([path, label]) => <NavLink key={path} to={path}>{label}</NavLink>)}
                </nav>
                <div className="header-actions">
                    <span className="header-phone display-control">{contacts.phone}</span>
                    <NavLink to="/login">{user ? 'Аккаунт' : 'Войти'}</NavLink>
                </div>
            </div>
        </div>
    </header>;
}
