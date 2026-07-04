import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage(){return <section className="container-app grid min-h-[65vh] place-items-center py-20 text-center"><div><p className="font-mono text-7xl font-bold text-brand-500">404</p><h1 className="mt-5 text-3xl font-extrabold">This path wandered off.</h1><p className="mt-3 text-slate-500">No exception traceback required—we know the way home.</p><Link to="/" className="btn-primary mt-7"><ArrowLeft size={18}/>Back to the Hub</Link></div></section>}
