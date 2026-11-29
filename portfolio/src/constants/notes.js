import { profile, skills, funFacts, ventures } from './profile';
import { projects } from './projects';
export const notes = [
  { id: 'about', title: 'About me', emoji: '👋', pinned: true, date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'Hey, I’m ' + profile.firstName + '.' },
    ...profile.summary.map(text => ({ type: 'p', text })),
    { type: 'h2', text: 'A little more about me' },
    { type: 'p', text: 'I started with graphic design and grew into building applications from the interface to the database. I enjoy figuring out how a system should work, then making it useful in everyday life.' },
    { type: 'h2', text: 'Let’s connect' },
    { type: 'p', text: profile.availability + '. [Write to me](app:mail) · [View my projects](app:safari) · [Read my resume](app:resume)' },
  ]},
  { id: 'building', title: 'What I’m building', emoji: '🛠️', pinned: true, date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'Built around real problems.' },
    ...projects.flatMap(p => [{ type: 'h2', text: p.title + ' · ' + p.status }, { type: 'p', text: p.summary + ' [Explore the project](app:safari/' + p.id + ')' }]),
  ]},
  { id: 'ventures', title: 'Experience & education', emoji: '🎓', date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'Experience & education' },
    ...ventures.flatMap(v => [{ type: 'h2', text: v.name + ' · ' + v.role }, { type: 'p', text: v.what + '. ' + v.text }]),
  ]},
  { id: 'stack', title: 'Stack & tools', emoji: '🧰', date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'My development toolkit' },
    ...skills.flatMap(g => [{ type: 'h2', text: g.category }, { type: 'p', text: g.items.join(' · ') }]),
  ]},
  { id: 'principles', title: 'How I work', emoji: '💡', date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'Always learning. Always building.' }, { type: 'ul', items: funFacts },
  ]},
  { id: 'credits', title: 'About this desktop', emoji: '⌘', date: 'Nov 2026', blocks: [
    { type: 'h1', text: 'A familiar desktop. A personal portfolio.' },
    { type: 'p', text: 'Open the dock apps, drag windows, browse project folders, or use Spotlight to find your way around. On a phone, the desktop becomes an app-style home screen.' },
    { type: 'h2', text: 'Credits' },
    { type: 'p', text: 'Customized for Inshaf Razmi from [Mahdi Mortazavi’s portfolio](https://github.com/Mahdi-mortazavi/Mahdi-mortazavi.github.io), built on the original desktop design and code by [Reza Abdollahi](https://github.com/Rezaabdollahi7/portfolio). Their window manager, dock, terminal, and mobile architecture power this experience.' },
  ]},
];
export const notesFa = notes;
