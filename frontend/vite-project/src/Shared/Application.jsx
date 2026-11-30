import { useState } from 'react';
import { Photos } from '../../../photo';
import { api } from '../api';

export default function Application() {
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

    return <section className="application-banner" id="application">
        <div className="application-prompt">
            <img src={Photos.SovaTag} alt="" loading="lazy" />
            <div><h2>Помочь с выбором?</h2><p>Оставьте заявку на консультацию о программах и формате обучения.</p></div>
        </div>
        <form className="application-fields" onSubmit={submit}>
            <label>Имя<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <div className="field-pair">
                <label>Телефон<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={32} /></label>
                <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            {feedback?.error && <p className="form-error" role="alert">{feedback.error}</p>}
            {feedback?.message && <p className="form-success" role="status">{feedback.message}</p>}
            <button className="action" disabled={busy}>{busy ? 'Отправляем…' : 'Отправить заявку'}</button>
        </form>
    </section>;
}
