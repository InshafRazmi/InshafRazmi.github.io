import { Download, FolderOpen, Search } from 'lucide-react';
import { openApp } from '../../lib/actions';
import useUiStore from '#store/ui';
import { profile } from '#constants';
const Welcome = () => <section className="welcome" aria-labelledby="welcome-title">
  <p className="welcome-eyebrow"><span aria-hidden="true" />Open for opportunities</p>
  <p className="welcome-hello">Hello, I’m</p>
  <h1 id="welcome-title" className="welcome-title">Inshaf Razmi<span className="welcome-period">.</span></h1>
  <p className="welcome-role">Full-Stack Developer</p>
  <p className="welcome-sub">I turn everyday problems into useful web<br className="desktop-break" /> and desktop experiences.</p>
  <div className="welcome-actions">
    <button type="button" className="btn btn-primary" onClick={() => openApp('safari')}><FolderOpen aria-hidden="true" />Explore my work</button>
    <a className="btn welcome-btn-ghost" href={profile.resumeUrl} download><Download aria-hidden="true" />Resume</a>
  </div>
  <button className="welcome-hint" type="button" onClick={() => useUiStore.getState().openSpotlight()}><Search aria-hidden="true" />Explore the dock, or press <kbd>Ctrl K</kbd></button>
</section>;
export default Welcome;
