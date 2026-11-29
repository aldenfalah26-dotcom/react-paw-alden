import { useState, type FormEvent } from 'react'
import Button from './Button'

// Mendefinisikan tipe props untuk mengirim data tugas baru ke komponen induk (App)
interface TaskFormProps {
  onAddTask: (title: string, course: string, deadline: string) => void
}

// Komponen formulir untuk menambahkan tugas kuliah baru
function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [course, setCourse] = useState('')
  const [deadline, setDeadline] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const cleanTitle = title.trim()
    const cleanCourse = course.trim()

    if (!cleanTitle || !cleanCourse || !deadline) {
      return
    }

    onAddTask(cleanTitle, cleanCourse, deadline)

    // Mengosongkan input form setelah tugas berhasil ditambahkan
    setTitle('')
    setCourse('')
    setDeadline('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="task-title">Judul Tugas</label>
        <input
          id="task-title"
          type="text"
          className="text-input"
          placeholder="Contoh: Membuat Komponen React"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-course">Mata Kuliah</label>
        <input
          id="task-course"
          type="text"
          className="text-input"
          placeholder="Contoh: Pengembangan Aplikasi Web"
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-deadline">Deadline</label>
        <input
          id="task-deadline"
          type="date"
          className="text-input"
          value={deadline}
          onChange={(event) => setDeadline(event.target.value)}
          required
        />
      </div>

      <Button type="submit">Tambah Tugas</Button>
    </form>
  )
}

export default TaskForm