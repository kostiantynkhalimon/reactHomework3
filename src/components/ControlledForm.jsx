import { useState } from 'react'

const ControlledForm = () => {
  const [name, setName] = useState('')
  const [role, setRole] = useState('Frontend Developer')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!name.trim()) {
      setError('Будь ласка, введіть ім’я.')
      return
    }

    setError('')
    setSubmittedData({
      name: name.trim(),
      role,
      isSubscribed,
    })
  }

  return (
    <section className="card">
      <div className="badge badge-controlled">Controlled Component</div>
      <h2>Контрольована форма</h2>
      <p className="subtitle">
        Усі поля керуються через <code>useState</code> із миттєвим оновленням стану та валідацією.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Ім’я</span>
          <input
            type="text"
            placeholder="Введіть ваше ім’я"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Напрямок</span>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Full-Stack Developer">Full-Stack Developer</option>
          </select>
        </label>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={isSubscribed}
            onChange={(event) => setIsSubscribed(event.target.checked)}
          />
          <span>Отримувати сповіщення про оновлення</span>
        </label>

        {error && <p className="error-text">{error}</p>}

        <button className="btn btn-primary" type="submit">
          Надіслати
        </button>
      </form>

      <div className="live-preview">
        <strong>Поточний стан:</strong> {name || '—'} · {role} ·{' '}
        {isSubscribed ? 'підписка активна' : 'без підписки'}
      </div>

      {submittedData && (
        <div className="result-box" role="status">
          <strong>Надіслано:</strong> {submittedData.name} ({submittedData.role}), підписка:{' '}
          {submittedData.isSubscribed ? 'Так' : 'Ні'}
        </div>
      )}
    </section>
  )
}

export default ControlledForm
