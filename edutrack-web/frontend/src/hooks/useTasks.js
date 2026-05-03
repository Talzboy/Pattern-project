import { useEffect, useState } from 'react'
import { getTasks } from '../api/tasks.js'

export const useTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getTasks()
        setTasks(response)
      } catch (err) {
        setError(err.message || 'Impossible de charger les tâches')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return { tasks, loading, error }
}
