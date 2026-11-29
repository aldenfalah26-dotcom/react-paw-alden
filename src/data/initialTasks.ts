import type { Task } from '../types'

// Contoh data awal tugas kuliah semester 5 jika localStorage masih kosong
export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Tugas Pertemuan 7: Aplikasi React Component-Based UI',
    course: 'Pengembangan Aplikasi Web',
    deadline: '2026-11-30',
    status: 'Belum Selesai',
  },
  {
    id: 'task-2',
    title: 'Analisis Usability Google Drive (IMK)',
    course: 'Interaksi Manusia dan Komputer',
    deadline: '2026-11-25',
    status: 'Selesai',
  },
  {
    id: 'task-3',
    title: 'Perancangan ERD & Normalisasi Basis Data',
    course: 'Manajemen Basis Data',
    deadline: '2026-12-03',
    status: 'Belum Selesai',
  },
]