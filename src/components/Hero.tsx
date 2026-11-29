import Button from './Button'

// Komponen bagian pembuka (Hero) berisi identitas mahasiswa dan foto profil
function Hero() {
  // Fungsi bantu untuk scroll halus ke section tujuan
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="beranda" className="hero" aria-labelledby="judul-utama">
      <div className="card hero-content">
        <p className="eyebrow">Student • Developer • AI Enthusiast</p>

        <h1 id="judul-utama">
          Halo, saya <span>Alden Shalih Falah</span>.
        </h1>

        <p className="hero-description">
          <strong>NIM: 1247050050</strong> • Mahasiswa S1 Teknik Informatika UIN Sunan Gunung
          Djati Bandung (Semester 5) yang fokus pada Web Development, Artificial Intelligence,
          dan UI/UX.
        </p>

        <ul className="tag-list" aria-label="Bidang yang diminati">
          <li>Web Development</li>
          <li>Artificial Intelligence</li>
          <li>UI/UX</li>
        </ul>

        <div className="hero-actions">
          <Button onClick={() => scrollToSection('proyek')}>Lihat Proyek</Button>
          <Button variant="secondary" onClick={() => scrollToSection('tugas-kuliah')}>
            Dashboard Tugas
          </Button>
        </div>
      </div>

      <div className="card profile-photo-card">
        <img
          className="profile-photo"
          src="./foto-profil.jpeg"
          alt="Foto profil Alden Shalih Falah"
        />
        <p className="photo-name">Alden Shalih Falah</p>
        <p className="photo-label">NIM 1247050050 • Teknik Informatika</p>
      </div>
    </section>
  )
}

export default Hero