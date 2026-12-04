import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import ConfirmDialog from '../common/ConfirmDialog'
import styles from './TaskItem.module.css'

export default function TaskItem({ task, users, onToggle, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const assignee = users.find((user) => user.id === task.assigneeId)
  const dueLabel = task.dueDate
    ? format(parseISO(task.dueDate), 'd MMM yyyy')
    : ''

  return (
    <li className={`card ${styles.item}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={onToggle}
        aria-label={`Mark "${task.title}" as done`}
      />

      <div className={styles.body}>
        <span className={task.done ? styles.done : ''}>{task.title}</span>
        <span className="text-muted">
          {assignee ? assignee.name : 'Unassigned'}
          {dueLabel && ` · Due ${dueLabel}`}
        </span>
      </div>

      <button
        type="button"
        className="btn btn-danger btn-sm"
        onClick={() => setConfirmOpen(true)}
      >
        Delete
      </button>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this task?"
        message={`"${task.title}" will be removed from this event. This action can't be undone.`}
        confirmLabel="Delete task"
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </li>
  )
}