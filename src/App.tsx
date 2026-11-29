import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionTitle from './components/SectionTitle'
import Footer from './components/Footer'

// Komponen induk utama aplikasi portofolio dan dashboard tugas
function App() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="container">
        <Hero />

        {/* Section Profil Singkat menggunakan komponen reusable SectionTitle */}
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
      </main>

      <Footer />
    </>
  )
}

export default App