import { Copy, Github, Linkedin, Mail } from 'lucide-react';
import WindowHeader from '../components/window/WindowHeader';
import Avatar from '../components/Avatar';
import { useNow } from '../hooks/useNow';
import { copyEmail, openWindow } from '../lib/actions';
import { useContent } from '../i18n/content';
import { formatDate } from '../i18n';
const ICONS = { github: Github, linkedin: Linkedin, email: Mail };
const Contact = () => {
  const now = useNow();
  const { profile, socials } = useContent();
  const time = formatDate(now, { hour: 'numeric', minute: '2-digit', timeZone: profile.timezone });
  return <><WindowHeader title="Contact Inshaf" /><div className="window-body contact-card">
    <div className="contact-hero"><Avatar className="contact-avatar" /><h1 className="contact-name">{profile.name}</h1><p className="contact-role">{profile.role} · {profile.location}</p><p className="contact-time">{time} in Sri Lanka</p><p className="availability"><span className="availability-dot" aria-hidden="true" />{profile.availability}</p></div>
    <div className="contact-actions"><button className="contact-action" onClick={() => openWindow('mail')}><Mail aria-hidden="true" /><span>Write a message</span></button><button className="contact-action" onClick={copyEmail}><Copy aria-hidden="true" /><span>Copy email</span></button><a className="contact-action" href={socials.find(s => s.id === 'linkedin').href} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn</span></a></div>
    <dl className="contact-rows">{socials.map(s => {const Icon=ICONS[s.id]; return <div className="contact-row" key={s.id}><dt>{s.label}</dt><dd><a href={s.href} target={s.id === 'email' ? undefined : '_blank'} rel="noopener noreferrer"><Icon aria-hidden="true" className="contact-row-icon" /><span>{s.handle}</span></a></dd></div>;})}</dl>
    <p className="contact-note">Have a project in mind or an opportunity to share? Let’s talk.</p>
  </div></>;
};
export default Contact;
