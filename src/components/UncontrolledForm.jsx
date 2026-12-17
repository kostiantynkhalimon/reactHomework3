import { useRef, useState } from 'react'

const UncontrolledForm = () => {
  const nameInputRef = useRef(null)
  const messageInputRef = useRef(null)
  const [submittedData, setSubmittedData] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()

    const enteredName = nameInputRef.current.value.trim()
    const enteredMessage = messageInputRef.current.value.trim()

    if (!enteredName) {
      nameInputRef.current.focus()
      return
    }

    setSubmittedData({
      name: enteredName,
      message: enteredMessage || 'Без коментаря',
    })

    event.target.reset()
  }

  return (
    <section className="card">
      <div className="badge badge-uncontrolled">Uncontrolled Component</div>
      <h2>Неконтрольована форма</h2>
      <p className="subtitle">
        Значення зчитуються напряму з DOM через <code>useRef</code> лише під час відправлення форми.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Ім’я</span>
          <input ref={nameInputRef} type="text" placeholder="Введіть ім’я" defaultValue="" />
        </label>

        <label className="field">
          <span>Коментар</span>
          <input
            ref={messageInputRef}
            type="text"
            placeholder="Коротке повідомлення"
            defaultValue=""
          />
        </label>

        <button className="btn btn-secondary" type="submit">
          Зчитати через ref
        </button>
      </form>

      {submittedData && (
        <div className="result-box" role="status">
          <strong>Отримано з ref:</strong> {submittedData.name} — «{submittedData.message}»
        </div>
      )}
    </section>
  )
}

export default UncontrolledForm
