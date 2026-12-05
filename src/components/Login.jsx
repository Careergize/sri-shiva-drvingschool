import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LockKeyhole, LogOut, ShieldCheck } from 'lucide-react';
import { Brand } from './Navbar';

const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export default function Login() {
  useEffect(() => { const previousTitle = document.title; document.title = 'Drive Zone | Staff Login'; return () => { document.title = previousTitle; }; }, []);
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [account, setAccount] = useState(null);

  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    const fields = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${apiBase}/api/auth/login/`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: fields.get('username').trim(), password: fields.get('password') }),
      });
      if (!response.ok) {
        if (response.status === 429) throw new Error('Too many attempts. Please wait a minute and try again.');
        if (response.status >= 500) throw new Error('The login service is unavailable. Please try again shortly.');
        throw new Error('Unable to sign in. Check your staff username and password.');
      }
      const data = await response.json();
      if (!data.token || !data.username) throw new Error('The server returned an unexpected response. Please try again.');
      setAccount(data);
    } catch (err) {
      setError(err instanceof TypeError || err instanceof SyntaxError ? 'Cannot reach the login service. Please check that the backend is running.' : err.message);
    } finally { setBusy(false); }
  }

  async function logout() {
    setBusy(true); setError('');
    try {
      const response = await fetch(`${apiBase}/api/auth/logout/`, { method: 'POST', headers: { Authorization: `Token ${account.token}` } });
      if (!response.ok && response.status !== 401) throw new Error('Unable to sign out. Please try again.');
      setAccount(null);
    } catch { setError('Unable to sign out. Check your connection and try again.'); }
    finally { setBusy(false); }
  }

  return <main className="login-page">
    <div className="login-story"><Brand light name="Drive Zone"/><div><div className="eyebrow">DRIVE ZONE STAFF ACCESS</div><h1>A better journey.<br/><span className="text-yellow">Together.</span></h1><p>A dedicated space for the people helping our learners move forward.</p></div><span className="login-story-foot"><ShieldCheck size={18}/> Your school. Your team. Your space.</span></div>
    <section className="login-panel"><a href="#home" className="login-back"><ArrowLeft size={16}/> Back to website</a><div className="login-form-wrap">
      <span className="login-lock"><LockKeyhole size={25}/></span>
      {account ? <><div className="eyebrow">YOU’RE SIGNED IN</div><h2>Welcome, {account.username}.</h2><p>Your staff credentials have been verified by Drive Zone.</p><div className="login-account-note"><ShieldCheck size={22}/><span>Staff account connected successfully. Your session is kept in memory for this visit.</span></div><button disabled={busy} onClick={logout} className="button dark w-full">{busy ? 'Signing out…' : 'Sign out'}<LogOut size={17}/></button></> : <><div className="eyebrow">WELCOME BACK</div><h2>Login to Drive Zone.</h2><p>Enter your staff details to access your account.</p><form onSubmit={submit} className="login-form"><label htmlFor="login-username">Username</label><input id="login-username" name="username" required autoComplete="username" placeholder="Your staff username" maxLength={150}/><label htmlFor="login-password">Password</label><div className="login-password"><input id="login-password" name="password" type={visible ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter your password"/><button type="button" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div><button disabled={busy} className="button yellow w-full mt-6" type="submit">{busy ? 'Signing in…' : 'Sign in'}<ArrowUpRight size={18}/></button></form><p className="login-help">Need access? Contact your school administrator.</p></>}
      {error && <p className="login-error" role="alert">{error}</p>}
    </div><span className="login-copyright">© {new Date().getFullYear()} Drive Zone Driving School</span></section>
  </main>;
}
