import { Braces } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo() {
  return <Link to="/" className="flex items-center gap-2.5 font-extrabold tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-ink shadow-lg shadow-brand-500/20"><Braces size={22}/></span><span>Python <span className="text-brand-600 dark:text-brand-400">Mastery</span></span></Link>
}
