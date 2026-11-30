import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HeaderW from './Shared/HeaderWhite/HeaderW';
import Footer from './Shared/Footer/Footer';
import Application from './Shared/Application';
import { Missing } from './Shared/Blocks';
import Main from './Page/Main/Main';
import Catalog from './Page/Catalog/Catalog';
import Course from './Page/ChessSchool/ChessSchool';
import EventDetail from './Page/EventsP/EventDetail/EventDetail';
import Events from './Page/EventsP/Events';
import News from './Page/News/News';
import Account from './Page/Account';
import { About, Career, Contacts, Vacancies } from './Page/Information';
import { api } from './api';
import './App.css';

function Site() {
    const { pathname, hash } = useLocation();
    const [session, setSession] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        api('/me', undefined, controller.signal).then((data) => {
            if (!controller.signal.aborted) setSession(data);
        }).catch((error) => {
            if (!controller.signal.aborted) setSession({ error: error.message });
        });
        return () => controller.abort();
    }, [attempt]);

    useEffect(() => {
        const target = hash && document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [pathname, hash]);

    const accountProps = {
        session, onChange: setSession,
        retry: () => { setSession(null); setAttempt(attempt + 1); },
    };

    return <>
        <a className="skip-link" href="#main-content">К содержанию</a>
        <HeaderW user={session?.user} />
        <main id="main-content" tabIndex={-1}>
            <Routes>
                <Route index element={<Main />} />
                <Route path="catalog" element={<Catalog />} />
                <Route path="course" element={<Navigate to="/catalog" replace />} />
                <Route path="courses/:id" element={<Course />} />
                <Route path="chessSchool" element={<Navigate to="/courses/chess" replace />} />
                <Route path="events" element={<Events />} />
                <Route path="events/:id" element={<EventDetail />} />
                <Route path="eventDetail" element={<Navigate to="/events/open-day" replace />} />
                <Route path="news" element={<News />} />
                <Route path="news/:id" element={<News />} />
                <Route path="knowledge" element={<News collection="knowledge" />} />
                <Route path="knowledge/:id" element={<News collection="knowledge" />} />
                <Route path="about" element={<About />} />
                <Route path="career" element={<Career />} />
                <Route path="career/vacancies" element={<Vacancies />} />
                <Route path="vacancies" element={<Navigate to="/career/vacancies" replace />} />
                <Route path="contacts" element={<Contacts />} />
                <Route path="login" element={<Account key="login" {...accountProps} />} />
                <Route path="register" element={<Account key="register" {...accountProps} register />} />
                <Route path="registration" element={<Navigate to="/register" replace />} />
                <Route path="account" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Missing />} />
            </Routes>
            <div className="shell"><Application /></div>
        </main>
        <Footer />
    </>;
}

export default function App() {
    return <BrowserRouter><Site /></BrowserRouter>;
}
