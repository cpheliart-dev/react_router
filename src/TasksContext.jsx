import React, {createContext, useContext, useReducer, useEffect, useRef} from 'react'
import {tasksReducer} from './tasksReducer'

const TasksContext = createContext(null)

function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem('tasks'))
    return Array.isArray(data) ? data : []
  } catch { return [] }
}

export function TasksProvider({children}) {
  const [tasks,dispatch] = useReducer(tasksReducer,[],loadTasks)
  const draft = useRef('')
  useEffect(()=>{
    try { localStorage.setItem('tasks',JSON.stringify(tasks)) } catch {}
  },[tasks])

  return <TasksContext.Provider value={{tasks,dispatch,draft}}>
    {children}
  </TasksContext.Provider>
}

export function useTasks() {
  return useContext(TasksContext)
}
