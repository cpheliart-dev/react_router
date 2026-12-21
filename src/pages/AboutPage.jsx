import React from 'react'
import {Link} from 'react-router'

export default function AboutPage() {
  return <>
    <h2>О приложении</h2>
    <p>Менеджер задач помогает планировать дела и отмечать выполненные задачи.</p>
    <p>Чтобы открыть карточку, нажмите на название задачи. Список сохраняется в этом браузере.</p>
    <Link to="/">К задачам</Link>
  </>
}
