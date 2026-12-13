import { useStatisticsControls } from '../store'

import Button from './Button'

const Buttons = () => {
  // destructured helper functions that modify state values
  const { incrementGood, incrementNeutral, incrementBad } = useStatisticsControls()

  return (
    <div>
      <h2>give feedback</h2>
      <Button onClick={incrementGood} text='good' />
      <Button onClick={incrementNeutral} text ='neutral' />
      <Button onClick={incrementBad} text='bad' />
    </div>
  )
}

export default Buttons
