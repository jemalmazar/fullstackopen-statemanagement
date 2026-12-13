import { create } from 'zustand'
import { useShallow } from "zustand/react/shallow"

const useStatisticsStore = create(set => ({
  // in Zustand, state is definied within create(), set() is helper function used to update state
  good: 0,
  neutral: 0,
  bad: 0,
  all: 0,
  score: 0,
  actions: {
    incrementGood: () => set(state => ({
       good: state.good + 1,
       all: state.all + 1,
       score: state.score + 1
    })),
    incrementNeutral: () => set(state => ({
      neutral: state.neutral + 1,
      all: state.all + 1
    })),
    incrementBad: () => set(state => ({
      bad: state.bad + 1,
      all: state.all + 1,
      score: state.score - 1
    }))
  }  
}))

// hook function the returns state values when called
export const useStatistics = () => useStatisticsStore(
  useShallow(state => ({
    good: state.good,
    neutral: state.neutral,
    bad: state.bad,
    all: state.all,
    score: state.score
  }))
)
// hook function that hides selector functions inside helper functions that modify state values
export const useStatisticsControls = () => useStatisticsStore(state => state.actions)