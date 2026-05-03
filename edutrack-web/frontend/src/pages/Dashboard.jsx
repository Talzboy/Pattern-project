import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useAuth } from '../hooks/useAuth.js'
import { useCourses } from '../hooks/useCourses.js'
import { useTasks } from '../hooks/useTasks.js'
import ProgressCard from '../components/ProgressCard.jsx'

const Dashboard = () => {
  const { user } = useAuth()
  const { courses, loading: loadingCourses } = useCourses()
  const { tasks, loading: loadingTasks } = useTasks()

  const totalCourses = courses.length
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const urgentTasks = tasks.filter((task) => {
    if (!task.dueDate) return false
    const due = new Date(task.dueDate)
    const deadline = new Date()
    deadline.setDate(deadline.getDate() + 3)
    return !task.completed && due <= deadline
  }).length

  const courseProgress = courses.slice(0, 3).map((course, index) => ({
    skill: course.title,
    percentage: Math.max(30, Math.min(95, Math.round(((course.skills?.length ?? 1) / 5) * 100) + index * 5)),
  }))

  const chartData = useMemo(() => {
    const steps = [...Array(7)].map((_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))
      return {
        label: date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }),
        due: 0,
        completed: 0,
      }
    })

    tasks.forEach((task) => {
      if (!task.dueDate) return
      const dueDate = new Date(task.dueDate)
      const label = dueDate.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' })
      const item = steps.find((step) => step.label === label)
      if (item) {
        item.due += 1
        if (task.completed) item.completed += 1
      }
    })

    return steps
  }, [tasks])

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Tableau de bord</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Bonjour, {user?.name || 'Étudiant'}</h1>
              <p className="mt-2 max-w-2xl text-slate-400">Surveillez votre progression, restez concentré et atteignez vos objectifs.</p>
            </div>
            <div className="rounded-3xl bg-white/5 px-5 py-4 text-center shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tâches urgentes</p>
              <p className="mt-2 text-3xl font-semibold text-white">{urgentTasks}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              { label: 'Cours actifs', value: totalCourses, accent: 'from-primary to-cyan-400' },
              { label: 'Tâches totales', value: totalTasks, accent: 'from-cyan-400 to-slate-500' },
              { label: 'Terminées', value: completedTasks, accent: 'from-emerald-400 to-teal-500' },
              { label: 'À faire', value: pendingTasks, accent: 'from-violet-400 to-fuchsia-500' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
                <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${stat.accent}`} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Vue hebdomadaire</p>
              <h2 className="text-2xl font-semibold text-white">Activité des tâches</h2>
            </div>
            <span className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">{loadingTasks || loadingCourses ? 'Chargement...' : 'Synchronisé'}</span>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorComplete" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0B1123', border: '1px solid rgba(148, 163, 184, 0.18)', borderRadius: 18 }} labelStyle={{ color: '#ffffff' }} itemStyle={{ color: '#cbd5e1' }} />
                <Area type="monotone" dataKey="due" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorDue)" strokeWidth={3} />
                <Area type="monotone" dataKey="completed" stroke="#22D3EE" fillOpacity={1} fill="url(#colorComplete)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card xl:col-span-2">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-white">Cours en progression</h2>
              <p className="text-slate-400">Voir les compétences clés et l'avancement.</p>
            </div>
            <span className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">Top {courseProgress.length}</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {courseProgress.length > 0 ? (
              courseProgress.map((item) => <ProgressCard key={item.skill} skill={item.skill} percentage={item.percentage} />)
            ) : (
              <div className="col-span-2 rounded-[28px] border border-white/10 bg-slate-950/70 p-8 text-slate-400">
                Aucun cours trouvé. Ajoutez votre premier cours pour visualiser la progression.
              </div>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">Tâches urgentes</h2>
            <p className="text-slate-400">Ce qui doit être traité dans les prochains jours.</p>
          </div>
          <div className="space-y-4">
            {tasks.filter((task) => {
              if (!task.dueDate || task.completed) return false
              const due = new Date(task.dueDate)
              const deadline = new Date()
              deadline.setDate(deadline.getDate() + 3)
              return due <= deadline
            }).slice(0, 4).map((task) => (
              <div key={task._id} className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{task.title}</p>
                  <span className="rounded-2xl bg-red-500/15 px-3 py-1 text-sm text-red-200">Urgent</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">Échéance: {new Date(task.dueDate).toLocaleDateString('fr-FR')}</p>
              </div>
            ))}
            {urgentTasks === 0 && <p className="text-slate-400">Aucune tâche urgente. Continuez comme ça.</p>}
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default Dashboard
