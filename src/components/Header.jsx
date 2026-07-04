import { LogOut, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import Logo from './Logo'

const links = [['/course','Curriculum'],['/projects','Projects'],['/practice','Practice']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  return <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-xl dark:bg-ink/85">
    <div className="container-app flex h-18 min-h-[72px] items-center justify-between">
      <Logo />
      <nav className="hidden items-center gap-7 md:flex">{links.map(([to,label]) => <NavLink key={to} to={to} className={({isActive}) => `text-sm font-semibold transition hover:text-brand-600 ${isActive?'text-brand-600 dark:text-brand-400':'text-slate-600 dark:text-slate-300'}`}>{label}</NavLink>)}</nav>
      <div className="hidden items-center gap-2 md:flex">
        <button onClick={toggleTheme} aria-label="Toggle theme" className="grid h-10 w-10 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button>
        {user ? <><Link to="/dashboard" className="btn-secondary !px-4 !py-2">Dashboard</Link><button onClick={logout} className="grid h-10 w-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Log out"><LogOut size={18}/></button></> : <><Link to="/login" className="px-4 py-2 text-sm font-semibold">Log in</Link><Link to="/signup" className="btn-primary !px-4 !py-2">Start free</Link></>}
      </div>
      <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl md:hidden" aria-label="Open menu">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <div className="border-t bg-white p-4 dark:bg-ink md:hidden"><nav className="container-app flex flex-col gap-2">{links.map(([to,label]) => <NavLink onClick={() => setOpen(false)} key={to} to={to} className="rounded-xl px-4 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">{label}</NavLink>)}<button onClick={toggleTheme} className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>} {theme==='dark'?'Light':'Dark'} mode</button>{user?<><Link onClick={() => setOpen(false)} to="/dashboard" className="rounded-xl px-4 py-3 font-semibold">Dashboard</Link><button onClick={logout} className="text-left rounded-xl px-4 py-3 font-semibold">Log out</button></>:<Link onClick={() => setOpen(false)} to="/login" className="btn-primary mt-2">Log in or sign up</Link>}</nav></div>}
  </header>
}
