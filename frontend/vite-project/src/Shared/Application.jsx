import { useState } from 'react';
import { Photos } from '../../../photo';
import { api } from '../api';

export default function Application() {
    const [busy, setBusy] = useState(false);
    const [failure, setFailure] = useState('');

    async function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setBusy(true);
        setFailure('');
        try {
            await api('/applications', Object.fromEntries(new FormData(form)));
            form.reset();
        } catch (error) {
            setFailure(error.message);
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
            <label>Имя<input name="name" autoComplete="name" /></label>
            <div className="field-pair">
                <label>Телефон<input name="phone" type="tel" autoComplete="tel" /></label>
                <label>Email<input name="email" inputMode="email" autoComplete="email" /></label>
            </div>
            {failure && <p className="form-error" role="alert">{failure}</p>}
            <button className="action" disabled={busy}>{busy ? 'Отправляем…' : 'Отправить заявку'}</button>
        </form>
    </section>;
}
