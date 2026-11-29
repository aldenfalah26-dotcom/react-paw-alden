import type { Task } from '../types'
import TaskItem from './TaskItem'

// Mendefinisikan tipe props untuk daftar tugas
interface TaskListProps {
  tasks: Task[]
  onToggleStatus: (id: string) => void
  onDeleteTask: (id: string) => void
}

// Komponen daftar tugas yang merender array tugas dengan map() dan key unik
function TaskList({ tasks, onToggleStatus, onDeleteTask }: TaskListProps) {
  // Conditional Rendering: tampilkan pesan saat daftar tugas kosong
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>Belum ada tugas yang sesuai. Silakan tambah tugas baru atau ubah filter pencarian.</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  )
}

export default TaskList