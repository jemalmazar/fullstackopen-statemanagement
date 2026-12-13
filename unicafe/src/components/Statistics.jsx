import { useStatistics } from '../store'

import StatisticsLine from './StatisticsLine'

const Statistics = () => {
  // state values are destructured from store custom hook function
  const { good, neutral, bad, all, score } = useStatistics()
  const average = all === 0 ? 0 : score/all
  const positive = all === 0 ? 0 : (good/all) * 100
  
  if (all <= 0) {
    return (
      <div>
        <h2>statistics</h2>
        <p>no feedback given</p>
      </div>
    )
  }

  return (
    <div>
      <h2>statistics</h2>
      <table>
        <tbody>
          <StatisticsLine text ='good' value={good}/>
          <StatisticsLine text ='neutral' value={neutral}/>
          <StatisticsLine text ='bad' value={bad}/>
          <StatisticsLine text ='all' value={all}/>
          <StatisticsLine text ='average' value={average}/>
          <StatisticsLine text ='positive' value={positive}/>
        </tbody>
      </table>
    </div>
  )
}

export default Statistics