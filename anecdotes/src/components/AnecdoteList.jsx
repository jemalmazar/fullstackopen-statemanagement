import { useAnecdotes } from "../store"

import Anecdote from './Anecdote'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()

  return (
    <>
      {anecdotes
        .toSorted((a, b) => b.votes - a.votes)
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