import { useEffect, useState } from 'react'
import { getCourses } from '../api/courses.js'

export const useCourses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getCourses()
        setCourses(response)
      } catch (err) {
        setError(err.message || 'Unable to load courses')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { courses, loading, error }
}
