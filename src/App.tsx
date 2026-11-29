import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionTitle from './components/SectionTitle'
import SearchBar from './components/SearchBar'
import ProjectCard from './components/ProjectCard'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TechnicalNotes from './components/TechnicalNotes'
import Footer from './components/Footer'
import { projectsData } from './data/projectsData'
import { initialTasks } from './data/initialTasks'
import type { Task } from './types'

const STORAGE_KEY = 'react_paw_alden_tasks_v1'
const PROJECT_CATEGORIES = ['Semua', 'Web Development', 'Artificial Intelligence', 'Kuliah PAW']
const TASK_STATUS_FILTERS = ['Semua', 'Belum Selesai', 'Selesai']

// Fungsi aman untuk memuat data awal tugas dari localStorage
function loadInitialTasks(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return initialTasks
    }
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : initialTasks
  } catch {
    return initialTasks
  }
}

// Komponen induk utama aplikasi portofolio dan dashboard tugas
function App() {
  // State untuk section Portofolio Proyek
  const [projectSearch, setProjectSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')

  // State utama daftar tugas (Lifting State Up agar bisa dibaca & diubah beberapa komponen anak)
  const [tasks, setTasks] = useState<Task[]>(loadInitialTasks)
  const [taskSearch, setTaskSearch] = useState('')
  const [taskStatusFilter, setTaskStatusFilter] = useState('Semua')

  // Menyimpan perubahan daftar tugas secara otomatis ke localStorage browser
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Abaikan jika penyimpanan browser penuh atau dibatasi
    }
  }, [tasks])

  // Menyaring daftar proyek berdasarkan kategori dan kata kunci pencarian
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory =
      selectedCategory === 'Semua' || project.category === selectedCategory
    const keyword = projectSearch.trim().toLowerCase()
    const matchesSearch =
      project.title.toLowerCase().includes(keyword) ||
      project.summary.toLowerCase().includes(keyword) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(keyword))

    return matchesCategory && matchesSearch
  })

  // Handler menambah tugas baru
  const handleAddTask = (title: string, course: string, deadline: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      course,
      deadline,
      status: 'Belum Selesai',
    }
    setTasks((prevTasks) => [newTask, ...prevTasks])
  }

  // Handler mengubah status tugas antara Belum Selesai dan Selesai
  const handleToggleTaskStatus = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Belum Selesai' ? 'Selesai' : 'Belum Selesai',
            }
          : task
      )
    )
  }

  // Handler menghapus tugas berdasarkan id
  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  // Menyaring daftar tugas berdasarkan filter status dan kata kunci pencarian
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = taskStatusFilter === 'Semua' || task.status === taskStatusFilter
    const keyword = taskSearch.trim().toLowerCase()
    const matchesSearch =
      task.title.toLowerCase().includes(keyword) ||
      task.course.toLowerCase().includes(keyword)

    return matchesStatus && matchesSearch
  })

  // Ringkasan jumlah tugas
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.status === 'Selesai').length
  const pendingTasks = totalTasks - completedTasks

  return (
    <>
      <Navbar />

      <main id="main-content" className="container">
        <Hero />

        {/* Section Profil Singkat */}
        <section id="profil" className="card section-card" aria-labelledby="judul-profil">
          <SectionTitle
            id="judul-profil"
            title="Profil Singkat"
            subtitle="Mahasiswa S1 Teknik Informatika yang fokus pada pengembangan web, Artificial Intelligence, dan UI/UX."
          />

          <div className="info-grid">
            <article className="info-box">
              <p className="info-label">Nama &amp; NIM</p>
              <h3>Alden Shalih Falah</h3>
              <p>NIM 1247050050 • Kelas A Pengembangan Aplikasi Web.</p>
            </article>

            <article className="info-box">
              <p className="info-label">Perguruan Tinggi</p>
              <h3>UIN Sunan Gunung Djati Bandung</h3>
              <p>Program Studi S1 Teknik Informatika • Semester 5 (2026/2027).</p>
            </article>
          </div>
        </section>

        {/* Section Portofolio Proyek */}
        <section id="proyek" className="card section-card" aria-labelledby="judul-proyek">
          <SectionTitle
            id="judul-proyek"
            title="Proyek Portofolio"
            subtitle="Kumpulan proyek yang pernah dikerjakan. Gunakan pencarian, filter kategori, atau tombol detail di bawah."
          />

          <SearchBar
            searchId="cari-proyek"
            searchLabel="Cari Proyek atau Teknologi"
            searchPlaceholder="Ketik judul proyek atau teknologi (misal: React, AI, TypeScript)..."
            searchQuery={projectSearch}
            onSearchChange={setProjectSearch}
            categories={PROJECT_CATEGORIES}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            filterAriaLabel="Filter kategori proyek"
          />

          {filteredProjects.length === 0 ? (
            <div className="empty-state">
              <p>Tidak ada proyek yang cocok dengan pencarian atau kategori yang dipilih.</p>
            </div>
          ) : (
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>

        {/* Section Dashboard Tugas Kuliah Interaktif */}
        <section id="tugas-kuliah" className="card section-card" aria-labelledby="judul-tugas">
          <SectionTitle
            id="judul-tugas"
            title="Dashboard Tugas Kuliah"
            subtitle="Kelola daftar tugas kuliah secara interaktif. Data tersimpan otomatis di browser Anda."
          />

          <div className="task-stats" aria-label="Ringkasan statistik tugas">
            <span className="stat-badge">Total Tugas: {totalTasks}</span>
            <span className="stat-badge">Belum Selesai: {pendingTasks}</span>
            <span className="stat-badge">Selesai: {completedTasks}</span>
          </div>

          <TaskForm onAddTask={handleAddTask} />

          <SearchBar
            searchId="cari-tugas"
            searchLabel="Cari Tugas atau Mata Kuliah"
            searchPlaceholder="Ketik judul tugas atau nama mata kuliah..."
            searchQuery={taskSearch}
            onSearchChange={setTaskSearch}
            categories={TASK_STATUS_FILTERS}
            selectedCategory={taskStatusFilter}
            onCategoryChange={setTaskStatusFilter}
            filterAriaLabel="Filter status tugas"
          />

          <TaskList
            tasks={filteredTasks}
            onToggleStatus={handleToggleTaskStatus}
            onDeleteTask={handleDeleteTask}
          />
        </section>

        {/* Section Dokumentasi Teknis React */}
        <TechnicalNotes />
      </main>

      <Footer />
    </>
  )
}

export default App