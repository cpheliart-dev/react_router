import {Link} from 'react-router'
import React, {memo} from 'react'

export const TaskItem = memo(function TaskItem({task, onToggle, onRemove}) {
  return <li style={{opacity:task.pending ? 0.5 : 1}}>
    <input type="checkbox" aria-label="Выполнено" checked={task.done} disabled={task.pending}
      onChange={()=>onToggle(task.id)}/>
      <span>{task.pending ? task.text :
        <Link to={'/tasks/'+task.id}>{task.done ? <s>{task.text}</s> : task.text}</Link>}
      </span>
    
    <button disabled={task.pending} aria-label="Удалить задачу" onClick={()=>onRemove(task.id)}>×</button>
  </li>
})
