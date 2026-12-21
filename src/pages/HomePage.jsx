import React, {useState,useMemo,useOptimistic,useTransition,useRef,useCallback,startTransition,Suspense} from 'react'
import {useSearchParams} from 'react-router'
import {useTasks} from '../TasksContext'
import {TaskList} from '../components/TaskList'
import {AddTaskForm} from '../components/AddTaskForm'
import {SearchBox} from '../components/SearchBox'
import {TipOfDay} from '../components/TipOfDay'
import {useDebounce} from '../hooks/useDebounce'
import {fetchTip,deleteTask} from '../api'
function makeTask(text) {
  return {id:crypto.randomUUID(),text,done:false}
}

const tipPromise = fetchTip()

export default function HomePage() {
  const {tasks,dispatch} = useTasks()
  const [params,setParams] = useSearchParams()
  const raw = params.get('filter')
  const filter = ['active','done'].includes(raw) ? raw : 'all'
  const tabs = {all:'Все',active:'Активные',done:'Готовые'}
  const [optimisticTasks, update] = useOptimistic(tasks, (list, action) =>
    action.type === 'add' ? [...list, {...action.task, pending:true}]
      : list.filter(task => task.id !== action.id))
  const search = useRef(null)
  const [switching, changeFilter] = useTransition()
  const handleAdd = task => dispatch({type:'add',items:[task]})
  const toggle = useCallback(id => dispatch({type:'toggle',id}), [])
  const remove = useCallback(id => {
    startTransition(async () => {
      update({type:'remove',id})
      await deleteTask(id)
      startTransition(() => dispatch({type:'remove',id}))
    })
  },[update])
  const [query,setQuery] = useState('')
  const debounced = useDebounce(query, 300)
  const completed = useMemo(() => tasks.filter(t => t.done).length, [tasks])
  const visible = useMemo(() => optimisticTasks.filter(t =>
    t.text.toLowerCase().includes(debounced.toLowerCase()) &&
    (filter==='all' || t.done===(filter==='done'))),
    [optimisticTasks, debounced, filter])

  function testTasks() {
    const items = Array.from({length:2000},(_,i)=>makeTask('Тестовая задача '+(i+1)))
    dispatch({type:'add',items})
  }
  return <>
    <Suspense fallback={<p>Загружаем совет…</p>}>
      <TipOfDay promise={tipPromise}/>
    </Suspense>
    <AddTaskForm onAdd={handleAdd} onOptimisticAdd={task=>update({type:'add',task})}/>
    <div>
      <SearchBox ref={search} query={query} setQuery={setQuery}/>
      <button onClick={()=>{search.current.clear(); search.current.focus()}}>Сбросить</button>
    </div>
    <nav aria-busy={switching}>
      {Object.entries(tabs).map(([key,title]) =>
        <button key={key} aria-pressed={filter===key}
          onClick={()=>changeFilter(()=>setParams(key==='all'?{}:{filter:key}))}>
          {title}
        </button>)}
    </nav>
    <p>Всего: {tasks.length}, выполнено: {completed}</p>
    <TaskList tasks={visible} onToggle={toggle} onRemove={remove}/>
    <footer>
      <button onClick={()=>dispatch({type:'clean'})}>Удалить выполненные</button>
      <button onClick={testTasks}>+2000 тестовых</button>
      <button onClick={()=>dispatch({type:'clear'})}>Удалить все</button>
    </footer>
  </>
}
