import {useTasks} from '../TasksContext'
import React, {useActionState, useId, startTransition} from 'react'
import {useFormStatus} from 'react-dom'
import {saveTask} from '../api'

function SubmitButton() {
  const {pending} = useFormStatus()
  return <button disabled={pending}>{pending ? 'Сохраняем…' : 'Добавить'}</button>
}

export function AddTaskForm({onAdd, onOptimisticAdd}) {
  const id = useId()
  const {draft} = useTasks()
  const [state, formAction] = useActionState(async (_, data) => {
    const text = data.get('text').trim()
    if (!text) return {text, error:'Введите текст задачи'}
    const task = {id:crypto.randomUUID(), text, done:false}
    draft.current = ''
    onOptimisticAdd(task)
    try {
      await saveTask(task)
      startTransition(() => onAdd(task))
      return {text:'', error:''}
    } catch (error) {
      draft.current = text
      return {text, error:error.message}
    }
  }, {text:'', error:''})

  return <form action={formAction}>
    <label htmlFor={id} className="title">Новая задача</label>
    <input id={id} name="text" defaultValue={draft.current || state.text} onChange={e=>draft.current=e.target.value} placeholder="Введите задачу"/>
    <SubmitButton/>
    {state.error && <strong role="alert">{state.error}</strong>}
  </form>
}
