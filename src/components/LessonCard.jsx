import { ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

const colors = { Beginner:'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300', Intermediate:'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300', Advanced:'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300', Expert:'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' }

export default function LessonCard({ lesson, number, complete }) {
  return <Link to={`/lesson/${lesson.id}`} className="card group flex gap-4 p-5 transition hover:-translate-y-1 hover:border-brand-400 hover:shadow-xl"><div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl font-bold ${complete?'bg-brand-500 text-white':'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>{complete?<CheckCircle2 size={21}/>:String(number).padStart(2,'0')}</div><div className="min-w-0 flex-1"><div className="mb-2 flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${colors[lesson.level]}`}>{lesson.level}</span><span className="flex items-center gap-1 text-xs text-slate-400"><Clock size={13}/>{lesson.minutes} min</span></div><h3 className="font-bold group-hover:text-brand-600 dark:group-hover:text-brand-400">{lesson.title}</h3><p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">{lesson.summary}</p></div><ArrowRight className="mt-2 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-500" size={19}/></Link>
}
