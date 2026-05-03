import { BookOpen, CheckSquare, Home, UserCircle } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Tableau de bord', path: '/dashboard', icon: Home },
  { label: 'Cours', path: '/courses', icon: BookOpen },
  { label: 'Tâches', path: '/tasks', icon: CheckSquare },
  { label: 'Profil', path: '/profile', icon: UserCircle },
]

const Sidebar = () => {

  return (
    <aside className="hidden w-72 flex-col border-r border-white/10 bg-slate-950/95 px-6 py-8 text-slate-200 lg:flex">
      <div className="mb-12 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.32em] text-cyan-300/80">Plateforme</span>
        <h2 className="text-3xl font-semibold text-white">EduTrack</h2>
        <p className="max-w-xs text-sm text-slate-400">Gestion intelligente des cours et des tâches avec un tableau de bord clair.</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-cyan-400 text-white shadow-glow'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="mt-auto rounded-[32px] border border-white/5 bg-white/5 p-5 text-sm text-slate-300 shadow-soft">
        <p className="font-semibold text-slate-100">Objectif du mois</p>
        <p className="mt-2 leading-6 text-slate-400">Augmentez votre productivité de 20 % en complétant tous les objectifs planifiés.</p>
      </div>
    </aside>
  );
};

export default Sidebar;