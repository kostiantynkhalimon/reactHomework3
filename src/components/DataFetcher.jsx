import { useEffect, useState } from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

const DataFetcher = () => {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchUsers = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch(API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`Помилка HTTP: ${response.status}`)
        }

        const data = await response.json()
        setUsers(data.slice(0, 6))
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не вдалося завантажити дані із сервера.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchUsers()

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <section className="card">
      <div className="badge badge-fetch">useEffect + async/await</div>
      <h2>Дані із сервера (JSONPlaceholder)</h2>
      <p className="subtitle">
        Список користувачів завантажується асинхронно при монтуванні компонента з обробкою станів
        завантаження та помилки.
      </p>

      {isLoading && (
        <div className="status-banner status-loading" role="status">
          Завантаження даних із сервера...
        </div>
      )}

      {error && (
        <div className="status-banner status-error" role="alert">
          Помилка завантаження: {error}
        </div>
      )}

      {!isLoading && !error && (
        <ul className="users-list">
          {users.map((user) => (
            <li className="user-item" key={user.id}>
              <span className="user-name">{user.name}</span>
              <span className="user-meta">{user.email}</span>
              <span className="user-meta">{user.company?.name}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default DataFetcher
