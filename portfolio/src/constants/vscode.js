import { profile, skills, socials } from './profile';
import { projects } from './projects';
export const FILE_TREE = [{name:'inshaf-portfolio',type:'folder',open:true,children:[
  {name:'src',type:'folder',open:true,children:[{name:'about.tsx',type:'file',lang:'tsx'},{name:'skills.ts',type:'file',lang:'ts'},{name:'projects.ts',type:'file',lang:'ts'},{name:'contact.tsx',type:'file',lang:'tsx'}]},
  {name:'README.md',type:'file',lang:'md'},{name:'package.json',type:'file',lang:'json'}
]}];
export const FILE_CONTENTS = {
  'about.tsx': { lang:'tsx',code:'export const developer = ' + JSON.stringify({name:profile.name,role:profile.role,location:profile.location,building:projects.map(p=>p.title),learning:['Rust','PostgreSQL'],openToWork:true},null,2)+';' },
  'skills.ts': {lang:'ts',code:'export const skills = '+JSON.stringify(Object.fromEntries(skills.map(g=>[g.category,g.items])),null,2)+';'},
  'projects.ts': {lang:'ts',code:'export const projects = '+JSON.stringify(projects.map(p=>({name:p.title,stack:p.stack,status:p.status,source:p.links[0].href})),null,2)+';'},
  'contact.tsx': {lang:'tsx',code:'export const contact = '+JSON.stringify(Object.fromEntries(socials.map(s=>[s.id,s.href])),null,2)+';'},
  'README.md': {lang:'md',code:'# Inshaf Razmi\n\n'+profile.summary.join('\n\n')+'\n\n## Projects\n'+projects.map(p=>'- '+p.title+': '+p.tagline).join('\n')+'\n\n## Credits\nDesktop adapted from Mahdi Mortazavi’s portfolio and Reza Abdollahi’s original.'},
  'package.json': {lang:'json',code:JSON.stringify({name:'inshaf-portfolio',author:profile.name,private:true,type:'module',scripts:{dev:'vite',build:'vite build'}},null,2)}
};
export const TERMINAL_LINES = [
  {type:'dir',text:'inshaf-portfolio on main'},
  {type:'info',text:'React · TypeScript · Node.js · Tauri'},
  {type:'success',text:'Welcome to my developer desktop.'},
  {type:'info',text:'Open Terminal from the dock to explore.'}
];
