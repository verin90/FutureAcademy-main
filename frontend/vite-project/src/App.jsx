import { useEffect, useState } from 'react';
import { api } from './api';
import logo from './assets/Logo.svg';
import './App.css';

function AccountForm({ onSignIn }) {
    const [register, setRegister] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function submit(event) {
        event.preventDefault();
        setBusy(true);
        setError('');
        try {
            const { user } = await api(register ? '/register' : '/login', Object.fromEntries(new FormData(event.currentTarget)));
            onSignIn(user);
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    return <>
        <h2>{register ? 'Регистрация' : 'Вход'}</h2>
        <form key={String(register)} onSubmit={submit}>
            {register && <label>Имя<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>}
            <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
            <label>Пароль<input name="password" type="password" required minLength={register ? 8 : undefined}
                autoComplete={register ? 'new-password' : 'current-password'} /></label>
            {error && <p className="error" role="alert">{error}</p>}
            <button disabled={busy}>{register ? 'Зарегистрироваться' : 'Войти'}</button>
        </form>
        <button className="text-button" type="button" disabled={busy} onClick={() => { setError(''); setRegister(!register); }}>
            {register ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт'}
        </button>
    </>;
}

function SignedIn({ user, onSignOut }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function logout() {
        setBusy(true);
        setError('');
        try {
            await api('/logout', {});
            onSignOut();
        } catch (failure) {
            setError(failure.message);
        } finally {
            setBusy(false);
        }
    }

    return <>
        <h2>Вы вошли</h2>
        <p><strong>{user.name}</strong><br />{user.email}</p>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="button" onClick={logout} disabled={busy}>Выйти</button>
    </>;
}

function ApplicationForm() {
    const [busy, setBusy] = useState(false);
    const [feedback, setFeedback] = useState(null);

    async function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setBusy(true);
        setFeedback(null);
        try {
            await api('/applications', Object.fromEntries(new FormData(form)));
            form.reset();
            setFeedback({ message: 'Заявка отправлена.' });
        } catch (error) {
            setFeedback({ error: error.message });
        } finally {
            setBusy(false);
        }
    }

    return <>
        <h2>Оставить заявку</h2>
        <form onSubmit={submit}>
            <label>Имя<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Телефон<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={32} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            {feedback?.error && <p className="error" role="alert">{feedback.error}</p>}
            {feedback?.message && <p className="success" role="status">{feedback.message}</p>}
            <button disabled={busy}>{busy ? 'Отправляем…' : 'Отправить заявку'}</button>
        </form>
    </>;
}

export default function App() {
    const [session, setSession] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        api('/me', undefined, controller.signal).then((data) => setSession(data)).catch((error) => {
            if (!controller.signal.aborted) setSession({ error: error.message });
        });
        return () => controller.abort();
    }, [attempt]);

    return <>
        <header><img src={logo} alt="ХОД Future Academy" /></header>
        <main>
            <h1>Future Academy</h1>
            <div className="panels">
                <section className="panel" aria-label="Аккаунт">
                    {!session ? <p role="status">Проверяем вход…</p> : session.error ? <>
                        <p className="error" role="alert">{session.error}</p>
                        <button type="button" onClick={() => { setSession(null); setAttempt(attempt + 1); }}>Повторить</button>
                    </> : session.user
                        ? <SignedIn user={session.user} onSignOut={() => setSession({ user: null })} />
                        : <AccountForm onSignIn={(user) => setSession({ user })} />}
                </section>
                <section className="panel" aria-label="Заявка"><ApplicationForm /></section>
            </div>
        </main>
    </>;
}
