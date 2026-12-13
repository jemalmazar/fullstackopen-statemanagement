import { useAnecdotesActions } from '../store'

const generateId = () => Number((Math.random() * 1000000).toFixed(0))

const AnecdoteForm = () => {
  const { create } = useAnecdotesActions()

  const createAnecdote = e => {
    e.preventDefault()
    const content = e.target.anecdote.value
    create({ id: generateId(), content, votes: 0 })
    e.target.reset()
  }

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={createAnecdote}>
        <div>
          <input name="anecdote" data-testid="new" />
        </div>
        <button type="submit">create</button>
      </form>
    </>
  )
}

export default AnecdoteForm