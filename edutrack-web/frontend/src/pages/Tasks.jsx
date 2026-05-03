import { useMemo } from 'react'
import { CheckCircle, CalendarDays, Star } from 'lucide-react'
import { useTasks } from '../hooks/useTasks.js'

const Tasks = () => {
  const { tasks, loading } = useTasks()

  const orderedTasks = useMemo(() => {
    const active = tasks.filter((task) => !task.completed)
    const completed = tasks.filter((task) => task.completed)
    return [...active.sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0)), ...completed]
  }, [tasks])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glass sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Tâches</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Suivi des tâches</h1>
          <p className="mt-2 text-slate-400">Planifiez, priorisez et terminez vos missions en toute simplicité.</p>
        </div>
        <button className="btn-secondary px-6 py-3">
          Nouvelle tâche
        </button>
      </div>

      <section className="grid gap-6 xl:grid-cols-[0.72fr_0.28fr]">
        <div className="card">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-white">Toutes les tâches</h2>
              <p className="text-slate-400">Restez organisé et gardez un œil sur vos échéances importantes.</p>
            </div>
            <span className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">{tasks.length} éléments</span>
          </div>

          {loading ? (
            <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8 text-slate-400">Chargement des tâches...</div>
          ) : orderedTasks.length === 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8 text-slate-400">Aucune tâche planifiée. Ajoutez une tâche pour commencer.</div>
          ) : (
            <div className="space-y-4">
              {orderedTasks.map((task) => (
                <div key={task._id} className={`group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 p-6 transition duration-300 ${task.completed ? 'opacity-70' : 'hover:-translate-y-1 hover:border-cyan-400/20'}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span className="rounded-full bg-white/5 px-3 py-1">{task.category || 'Général'}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">{task.completed ? <CheckCircle className="h-4 w-4" /> : <Star className="h-4 w-4" />} {task.completed ? 'Complétée' : 'À faire'}</span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-white">{task.title}</h3>
                      <p className="mt-3 text-slate-400">{task.description || 'Aucune description fournie pour cette tâche.'}</p>
                    </div>
                    <div className="text-right text-sm text-slate-400">
                      <p className="font-medium text-white">Échéance</p>
                      <p className="mt-2">{task.dueDate ? new Date(task.dueDate).toLocaleDateString('fr-FR') : 'Pas de date'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="card space-y-5 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glass">
          <div>
            <h2 className="text-2xl font-semibold text-white">Priorités</h2>
            <p className="mt-2 text-slate-400">Focus sur les tâches importantes et à venir.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="text-slate-400">Terminées</span>
              <span className="text-lg font-semibold text-white">{orderedTasks.filter((task) => task.completed).length}</span>
            </div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="text-slate-400">En retard</span>
              <span className="text-lg font-semibold text-white">{orderedTasks.filter((task) => !task.completed && task.dueDate && new Date(task.dueDate) < new Date()).length}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <CalendarDays className="h-4 w-4" />
              <span>Rendez-vous et échéances à suivre.</span>
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default Tasks
