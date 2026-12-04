import { Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { profile, ui } from '../data';
import type { Lang } from '../data';

export default function Contact({ lang }: { lang: Lang }) {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name')).trim();
    const email = String(form.get('email')).trim();
    const message = String(form.get('message')).trim();
    const subject = encodeURIComponent(ui.draftSubject[lang] + ' · ' + name);
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    window.location.assign('mailto:' + profile.email + '?subject=' + subject + '&body=' + body);
  }

  return (
    <section className="section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="section-heading">
          <h2 id="contact-title">{ui.contactHeading[lang]}</h2>
          <p>{ui.contactText[lang]}</p>
          <div className="contact-links">
            <a className="email-link" href={'mailto:' + profile.email}>
              <Mail size={20} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            <button className="button secondary" type="button" onClick={copyEmail}>
              <Copy size={17} aria-hidden="true" />
              {ui.copyEmail[lang]}
            </button>
            <a className="button secondary" href={profile.github}>GitHub</a>
          </div>
          <p className="copy-status" role="status">
            {copyStatus ? (copyStatus === 'copied' ? ui.copied : ui.copyError)[lang] : ''}
          </p>
        </div>
        <form className="contact-form" onSubmit={openDraft}>
          <div className="form-row">
            <label>{ui.contactName[lang]}<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>{ui.contactEmail[lang]}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          </div>
          <label>{ui.contactMessage[lang]}<textarea name="message" rows={5} maxLength={1500} required /></label>
          <p>{ui.draftHint[lang]}</p>
          <button className="button primary" type="submit">{ui.draftButton[lang]}</button>
        </form>
      </div>
    </section>
  );
}
