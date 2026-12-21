import React from 'react'
import {Link, useNavigate, useParams} from 'react-router'
import {useTasks} from '../TasksContext'

export default function TaskPage() {
  const {id} = useParams()
  const navigate = useNavigate()
  const {tasks,dispatch} = useTasks()
  const task = tasks.find(t => String(t.id) === id)
  if (!task) return <><h2>Задача не найдена</h2><Link to="/">К задачам</Link></>

  function remove() {
    dispatch({type:'remove',id:task.id})
    navigate('/')
  }

  return <>
    <h2>{task.text}</h2>
    <p>Статус — {task.done ? 'выполнена' : 'активна'}</p>
    <footer>
      <button onClick={()=>dispatch({type:'toggle',id:task.id})}>
        {task.done ? 'Вернуть в работу' : 'Выполнить'}
      </button>
      <button onClick={remove}>Удалить</button>
      <button onClick={()=>navigate(-1)}>Назад</button>
    </footer>
  </>
}
