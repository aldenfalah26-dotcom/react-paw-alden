import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionTitle from './components/SectionTitle'
import SearchBar from './components/SearchBar'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'
import { projectsData } from './data/projectsData'

const PROJECT_CATEGORIES = ['Semua', 'Web Development', 'Artificial Intelligence', 'Kuliah PAW']

// Komponen induk utama aplikasi portofolio dan dashboard tugas
function App() {
  // State untuk menyimpan kata kunci pencarian dan kategori filter proyek
  const [projectSearch, setProjectSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')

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

        {/* Section Portofolio Proyek dengan Pencarian, Filter, dan Buka/Tutup Detail */}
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

          {/* Conditional Rendering: tampilkan pesan kosong jika tidak ada hasil, atau daftar kartu */}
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
      </main>

      <Footer />
    </>
  )
}

export default App