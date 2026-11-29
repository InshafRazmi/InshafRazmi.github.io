import { ventures } from '#constants';
import { useContent } from '../i18n/content';
const ResumeDocument = () => {
  const { profile, projects, skills, socials } = useContent();
  return <div className="resume-doc" lang="en">
    <div className="resume-head"><div><h1>{profile.name}</h1><p className="resume-role">{profile.title}</p></div>
      <ul className="resume-contact"><li>{profile.location}</li>{socials.map(s => <li key={s.id}><a href={s.href}>{s.id === 'email' ? s.handle : s.href.replace('https://www.', '').replace('https://', '')}</a></li>)}</ul>
    </div>
    <p className="resume-lede">{profile.summary.join(' ')}</p>
    <section><h2>Selected projects</h2>{projects.map(p => <div className="resume-item" key={p.id}>
      <div className="resume-item-head"><h3>{p.title} <span>· {p.status}</span></h3><span className="resume-year">{p.year}</span></div>
      <p>{p.summary}</p><ul>{p.highlights.slice(0, 3).map(h => <li key={h}>{h}</li>)}</ul>
      <p className="resume-stack">{p.stack.join(' · ')} · <a href={p.links[0].href}>View repository</a></p>
    </div>)}</section>
    <section><h2>Technologies</h2><dl className="resume-skills">{skills.map(g => <div key={g.category}><dt>{g.category}</dt><dd>{g.items.join(', ')}</dd></div>)}</dl></section>
    <section><h2>Experience & education</h2>{ventures.map(v => <div className="resume-item" key={v.id}><h3>{v.role} · {v.name}</h3><p className="resume-stack">{v.what}</p><p>{v.text}</p></div>)}</section>
    <section><h2>Availability</h2><p>{profile.availability}. Contact me by email or LinkedIn.</p></section>
  </div>;
};
export default ResumeDocument;
