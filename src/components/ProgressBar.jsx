export default function ProgressBar({ value, label, compact=false }) {
  const safe = Math.min(100, Math.max(0, value))
  return <div>{label && <div className="mb-2 flex justify-between text-sm font-semibold"><span>{label}</span><span className="text-brand-600 dark:text-brand-400">{safe}%</span></div>}<div className={`${compact?'h-2':'h-3'} overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800`}><div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 transition-all duration-700" style={{width:`${safe}%`}} /></div></div>
}
