import { useMemo, useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { useCourses } from '../hooks/useCourses.js'

const Courses = () => {
  const { courses, loading } = useCourses()
  const [activeCourseId, setActiveCourseId] = useState(null)

  const fullCourses = useMemo(() => {
    return courses.map((course) => ({
      ...course,
      progress: Math.min(100, Math.round(((course.completedLessons ?? 0) / Math.max(1, course.totalLessons ?? 1)) * 100)),
    }))
  }, [courses])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glass sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Cours</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Vos parcours d'apprentissage</h1>
          <p className="mt-2 text-slate-400">Gérez les cours, suivez la progression et trouvez votre prochaine leçon.</p>
        </div>
        <button className="btn-secondary inline-flex items-center gap-2 px-6 py-3">
          <PlusCircle className="h-5 w-5" />
          Ajouter un cours
        </button>
      </div>

      <section className="grid gap-6 xl:grid-cols-3">
        {loading ? (
          <div className="card col-span-3 text-slate-400">Chargement des cours...</div>
        ) : fullCourses.length === 0 ? (
          <div className="card col-span-3 text-slate-400">Aucun cours disponible. Ajoutez-en pour démarrer votre suivi.</div>
        ) : (
          fullCourses.map((course) => (
            <article key={course._id} className={`rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glass transition duration-300 ${activeCourseId === course._id ? 'ring-2 ring-cyan-400/30' : 'hover:-translate-y-1 hover:border-cyan-400/20'}`} onMouseEnter={() => setActiveCourseId(course._id)} onMouseLeave={() => setActiveCourseId(null)}>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{course.category || 'Programme'}</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{course.title}</h2>
                </div>
                <span className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">{course.progress}%</span>
              </div>
              <p className="text-slate-400">{course.description || 'Aucune description disponible pour ce cours.'}</p>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${course.progress}%` }} />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span>{course.lessons ?? 0} leçons</span>
                <span>{course.students ?? 0} étudiants</span>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  )
}

export default Courses
