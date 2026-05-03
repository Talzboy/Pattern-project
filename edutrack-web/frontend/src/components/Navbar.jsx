import { LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/dashboard" className="flex items-center gap-3 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-primary text-lg font-bold shadow-lg shadow-[#6366f135]">
            E
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">EduTrack</p>
            <p className="text-base font-semibold text-slate-100">Académie intelligente</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 shadow-soft">
            <p className="text-[0.82rem] text-slate-400">Connecté en tant que</p>
            <p className="font-semibold text-slate-100">{user?.name || 'Étudiant'}</p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar;
