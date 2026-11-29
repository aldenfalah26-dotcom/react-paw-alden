import type { Project } from '../types'

// Data awal proyek yang ditampilkan dengan map() pada bagian Portofolio
export const projectsData: Project[] = [
  {
    id: 'proj-1',
    title: 'Habit Tracker',
    category: 'Web Development',
    summary:
      'Aplikasi web produktivitas untuk membantu pengguna memantau dan membangun kebiasaan harian secara terstruktur.',
    detail:
      'Dikembangkan menggunakan arsitektur frontend dan backend terpisah dengan pencatatan progres harian, pengelompokan aktivitas, serta antarmuka yang bersih agar mudah dipantau setiap hari.',
    techStack: ['React', 'TypeScript', 'Spring Boot', 'REST API'],
  },
  {
    id: 'proj-2',
    title: 'AI Music Composer',
    category: 'Artificial Intelligence',
    summary:
      'Eksplorasi produk digital yang menggabungkan konsep Artificial Intelligence dengan pengalaman pengguna interaktif.',
    detail:
      'Dirancang dengan pendekatan product-oriented untuk membantu pengguna menyusun ide pola nada dan komposisi musik berbasis kecerdasan buatan dengan alur antarmuka yang intuitif.',
    techStack: ['Artificial Intelligence', 'Python', 'UI/UX', 'Web App'],
  },
  {
    id: 'proj-3',
    title: 'Daftar Tugas Kuliah (Pertemuan 6)',
    category: 'Kuliah PAW',
    summary:
      'Aplikasi pengelola daftar tugas kuliah berbasis TypeScript murni dan Vite dengan penyimpanan lokal.',
    detail:
      'Dikerjakan sebagai tugas Pertemuan 6 Pengembangan Aplikasi Web dengan menerapkan interface, generics, union type, environment variables (.env), serta alur Pull Request di GitHub.',
    techStack: ['TypeScript', 'Vite', 'HTML5', 'CSS3', 'Git'],
    repoUrl: 'https://github.com/aldenfalah26-dotcom/tugas-paw-alden',
    demoUrl: 'https://aldendev.site/pertemuan-6/',
  },
]