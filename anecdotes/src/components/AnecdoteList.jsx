import { useAnecdotes, useFilter } from "../store"

import Anecdote from './Anecdote'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const filter = useFilter()

  return (
    <>
      <h2>Anecdotes</h2>
      {anecdotes
        .toSorted((a, b) => b.votes - a.votes)
        .filter(anecdote =>
          anecdote.content.toLowerCase().includes(filter.toLowerCase())
        )
        .map(anecdote => (
          <div key={anecdote.id}>
            <Anecdote anecdote={anecdote} />
          </div>
        ))
      }
    </>
  )
}

export default AnecdoteList