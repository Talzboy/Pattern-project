import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

const Register = () => {
  const { register, isAuthenticated, loading } = useAuth()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, loading, navigate])

  const { name, email, password } = formData

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await register({ name, email, password })
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Échec de l'inscription")
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080a12] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="absolute top-12 left-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"></div>
      <div className="absolute bottom-12 right-0 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl"></div>
      <div className="relative mx-auto max-w-xl space-y-8">
        <section className="rounded-[32px] border border-white/10 bg-slate-950/85 p-10 shadow-glass backdrop-blur-xl">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">EduTrack</p>
            <h1 className="text-4xl font-semibold text-white">Créez un compte puissant</h1>
            <p className="text-slate-400">Démarrez votre parcours d'apprentissage avec un tableau de bord moderne.</p>
          </div>

          {error && (
            <div className="mb-6 rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                Nom complet
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={onChange}
                required
                placeholder="Jean Dupont"
                className="input-glass"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                Adresse email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={onChange}
                required
                placeholder="votre@exemple.com"
                className="input-glass"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-300">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={onChange}
                required
                placeholder="••••••••"
                className="input-glass"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Créer un compte
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-400">
            <p>Déjà inscrit?</p>
            <Link to="/login" className="text-cyan-300 transition hover:text-white">
              Connectez-vous ici.
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Register
