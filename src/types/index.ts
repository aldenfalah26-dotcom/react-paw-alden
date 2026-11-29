// Kategori proyek portofolio
export type ProjectCategory = 'Web Development' | 'Artificial Intelligence' | 'Kuliah PAW'

// Struktur data untuk setiap item proyek
export interface Project {
  id: string
  title: string
  category: ProjectCategory
  summary: string
  detail: string
  techStack: string[]
  repoUrl?: string
  demoUrl?: string
}

// Union type untuk status tugas kuliah
export type TaskStatus = 'Belum Selesai' | 'Selesai'

// Struktur data untuk setiap item tugas kuliah
export interface Task {
  id: string
  title: string
  course: string
  deadline: string
  status: TaskStatus
}