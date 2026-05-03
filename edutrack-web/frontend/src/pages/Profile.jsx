import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth.js'

const Profile = () => {
  const { user } = useAuth()

  const initials = useMemo(() => {
    if (!user?.name) return 'ET'
    return user.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
  }, [user])

  return (
    <div className="space-y-8">
      <section className="card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-[26px] bg-gradient-to-br from-primary to-cyan-400 text-3xl font-extrabold text-white shadow-glow">
              {initials}
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-white">Bonjour, {user?.name || 'Utilisateur'}</h1>
              <p className="text-slate-400">Voici votre espace personnel EduTrack.</p>
            </div>
          </div>
          <div className="rounded-3xl bg-white/5 px-5 py-4 text-slate-200 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Statut</p>
            <p className="mt-2 text-2xl font-semibold text-white">Membre actif</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">Détails du compte</h2>
          <div className="space-y-4 text-slate-300">
            <div className="grid gap-2 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Nom</span>
              <p className="text-lg font-medium text-white">{user?.name || '—'}</p>
            </div>
            <div className="grid gap-2 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Email</span>
              <p className="text-lg font-medium text-white">{user?.email || '—'}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">À propos</h2>
          <p className="text-slate-400 leading-7">
            EduTrack vous aide à vous concentrer sur vos objectifs d'apprentissage avec une interface claire et des statistiques en temps réel. Gérez les cours, les tâches et suivez votre progression depuis un seul tableau de bord.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-500">Version</p>
              <p className="mt-2 text-lg font-semibold text-white">1.0.0</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-500">Mode</p>
              <p className="mt-2 text-lg font-semibold text-white">Sombre SaaS</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Profile
