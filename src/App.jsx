import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './pages/LandingPage'

const AuthPage = lazy(() => import('./pages/AuthPage'))
const CoursePage = lazy(() => import('./pages/CoursePage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const LessonPage = lazy(() => import('./pages/LessonPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const PracticePage = lazy(() => import('./pages/PracticePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))

export default function App() {
  return <div className="min-h-screen"><Header/><main><Suspense fallback={<div className="grid min-h-[60vh] place-items-center"><div className="h-9 w-9 animate-spin rounded-full border-4 border-brand-500 border-t-transparent"/></div>}><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/signup" element={<AuthPage mode="signup"/>}/>
    <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
    <Route path="/course" element={<CoursePage/>}/>
    <Route path="/lesson/:lessonId" element={<LessonPage/>}/>
    <Route path="/projects" element={<ProjectsPage/>}/>
    <Route path="/practice" element={<PracticePage/>}/>
    <Route path="*" element={<NotFoundPage/>}/>
  </Routes></Suspense></main><Footer/></div>
}
