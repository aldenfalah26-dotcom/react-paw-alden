import { useState } from 'react'

// Komponen navigasi atas dengan menu responsif untuk layar mobile
function Navbar() {
  // State untuk mengatur buka/tutup menu pada layar HP
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <a className="brand" href="#beranda" aria-label="Kembali ke beranda">
          Alden<span>.</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={handleToggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Buka atau tutup menu navigasi"
        >
          {isMenuOpen ? 'Tutup Menu' : 'Menu'}
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`} aria-label="Navigasi utama">
          <ul className="nav-list">
            <li>
              <a href="#beranda" onClick={handleCloseMenu}>
                Profil
              </a>
            </li>
            <li>
              <a href="#proyek" onClick={handleCloseMenu}>
                Proyek
              </a>
            </li>
            <li>
              <a href="#tugas-kuliah" onClick={handleCloseMenu}>
                Dashboard Tugas
              </a>
            </li>
            <li>
              <a href="#penjelasan-teknis" onClick={handleCloseMenu}>
                Penjelasan Teknis
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar