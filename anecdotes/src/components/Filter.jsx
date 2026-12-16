import { useAnecdotesActions } from '../store'

const Filter = () => {
  const { setFilter } = useAnecdotesActions()

  const handleChange = (e) => {
    // the value of the input field is in e.target.value
    const { value } = e.target
    setFilter(value)
  }
  const style = {
    marginBottom: 10
  }

  return (
    <div style={style}>
      filter 
      <input
        type='text'
        id='filter' 
        onChange={handleChange}
        data-testid="filter" />
    </div>
  )
}

export default Filter