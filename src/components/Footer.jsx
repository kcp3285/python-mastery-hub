import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return <footer className="mt-20 border-t bg-white py-12 dark:bg-slate-950"><div className="container-app grid gap-8 sm:grid-cols-2"><div><Logo/><p className="mt-4 max-w-md text-sm leading-6 text-slate-500">A free, open learning path from your first Python expression to production-minded projects.</p></div><div className="flex gap-8 sm:justify-end"><Link to="/course" className="text-sm font-semibold text-slate-500 hover:text-brand-500">Curriculum</Link><Link to="/projects" className="text-sm font-semibold text-slate-500 hover:text-brand-500">Projects</Link><Link to="/practice" className="text-sm font-semibold text-slate-500 hover:text-brand-500">Practice</Link></div></div><div className="container-app mt-10 border-t pt-6 text-xs text-slate-400">© {new Date().getFullYear()} Python Mastery Hub. Built for curious minds.</div></footer>
}
