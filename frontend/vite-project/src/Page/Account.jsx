import { useState } from 'react';
import { api } from '../api';

function AccountForm({ onSignIn, initialRegister }) {
    const [register, setRegister] = useState(initialRegister);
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
        <form className="application-fields" key={String(register)} onSubmit={submit}>
            {register && <label>Имя<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>}
            <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
            <label>Пароль<input name="password" type="password" required minLength={register ? 8 : undefined}
                autoComplete={register ? 'new-password' : 'current-password'} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="action" disabled={busy}>{register ? 'Зарегистрироваться' : 'Войти'}</button>
        </form>
        <button className="secondary" type="button" disabled={busy} onClick={() => { setError(''); setRegister(!register); }}>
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
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="secondary" type="button" onClick={logout} disabled={busy}>Выйти</button>
    </>;
}


export default function Account({ session, onChange, retry, register }) {
    return <div className="shell page-stack">
        <div className="account-box">
            <h1>Аккаунт</h1>
            {!session ? <p role="status">Проверяем вход…</p> : session.error ? <>
                <p className="form-error" role="alert">{session.error}</p>
                <button className="secondary" type="button" onClick={retry}>Повторить</button>
            </> : session.user
                ? <SignedIn user={session.user} onSignOut={() => onChange({ user: null })} />
                : <AccountForm initialRegister={register} onSignIn={(user) => onChange({ user })} />}
        </div>
    </div>;
}
