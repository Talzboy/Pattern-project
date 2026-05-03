import { createContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-hot-toast'
import { fetchCurrentUser, login as loginApi, register as registerApi } from '../api/auth.js'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('edutrack_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const currentUser = await fetchCurrentUser()
        setUser(currentUser)
      } catch (error) {
        localStorage.removeItem('edutrack_token')
        setToken(null)
      } finally {
        setLoading(false)
      }
    }
    initializeAuth()
  }, [token])

  const login = async (credentials) => {
    const response = await loginApi(credentials)
    localStorage.setItem('edutrack_token', response.token)
    setToken(response.token)
    setUser(response.user)
    toast.success(`Bienvenue de retour, ${response.user.name} !`)
  }

  const register = async (payload) => {
    const response = await registerApi(payload)
    localStorage.setItem('edutrack_token', response.token)
    setToken(response.token)
    setUser(response.user)
    toast.success('Votre compte a bien été créé.')
  }

  const logout = () => {
    localStorage.removeItem('edutrack_token')
    setToken(null)
    setUser(null)
    toast('Vous êtes déconnecté.')
  }

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout, isAuthenticated: Boolean(user) }),
    [user, token, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
