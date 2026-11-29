import type { Task } from '../types'
import Button from './Button'

// Mendefinisikan tipe props untuk satu baris item tugas
interface TaskItemProps {
  task: Task
  onToggleStatus: (id: string) => void
  onDeleteTask: (id: string) => void
}

// Komponen reusable untuk menampilkan satu tugas beserta tombol ubah status dan hapus
function TaskItem({ task, onToggleStatus, onDeleteTask }: TaskItemProps) {
  const isCompleted = task.status === 'Selesai'

  return (
    <li className={`task-item ${isCompleted ? 'completed' : ''}`.trim()}>
      <div>
        <h3 className="task-title">{task.title}</h3>
        <div className="task-meta">
          <span>{task.course}</span>
          <span>•</span>
          <span>Deadline: {task.deadline}</span>
          <span className={`status-badge ${isCompleted ? 'status-done' : 'status-pending'}`}>
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <Button
          variant={isCompleted ? 'outline' : 'secondary'}
          size="sm"
          onClick={() => onToggleStatus(task.id)}
          ariaLabel={`Ubah status tugas ${task.title}`}
        >
          {isCompleted ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
        </Button>

        <Button
          variant="danger"
          size="sm"
          onClick={() => onDeleteTask(task.id)}
          ariaLabel={`Hapus tugas ${task.title}`}
        >
          Hapus
        </Button>
      </div>
    </li>
  )
}

export default TaskItem