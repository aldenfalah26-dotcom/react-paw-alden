import SectionTitle from './SectionTitle'

// Komponen dokumentasi teknis yang menjelaskan arsitektur React di dalam aplikasi
function TechnicalNotes() {
  return (
    <section
      id="penjelasan-teknis"
      className="card section-card"
      aria-labelledby="judul-penjelasan-teknis"
    >
      <SectionTitle
        id="judul-penjelasan-teknis"
        title="Penjelasan Teknis React"
        subtitle="Ringkasan arsitektur Component-Based UI Development, daftar komponen, serta penerapan konsep React pada aplikasi ini."
      />

      <details className="tech-details" open>
        <summary>1. Daftar Komponen React &amp; Fungsinya (11 Komponen Terpisah)</summary>
        <ul>
          <li>
            <strong>Navbar.tsx:</strong> Navigasi atas dengan <em>smooth scroll</em> antar
            section dan tombol buka/tutup menu pada layar mobile.
          </li>
          <li>
            <strong>Hero.tsx:</strong> Bagian pembuka berisi sapaan, nama lengkap, NIM
            (1247050050), jurusan, bidang minat, tombol aksi, dan foto profil.
          </li>
          <li>
            <strong>SectionTitle.tsx (Reusable):</strong> Komponen judul dan subjudul section
            yang dipakai ulang pada 4 bagian halaman agar tipografi konsisten.
          </li>
          <li>
            <strong>Button.tsx (Reusable):</strong> Komponen tombol serbaguna dengan variasi
            gaya (<code>primary</code>, <code>secondary</code>, <code>outline</code>,{' '}
            <code>danger</code>) dan ukuran.
          </li>
          <li>
            <strong>SearchBar.tsx (Reusable):</strong> Komponen input pencarian dan tombol filter
            kategori/status yang dipakai ulang di bagian Proyek dan Dashboard Tugas.
          </li>
          <li>
            <strong>ProjectCard.tsx (Reusable):</strong> Kartu proyek portofolio dengan tombol
            tampil/sembunyikan detail deskripsi dan daftar teknologi.
          </li>
          <li>
            <strong>TaskForm.tsx:</strong> Formulir penambahan tugas kuliah baru (judul tugas,
            mata kuliah, dan deadline).
          </li>
          <li>
            <strong>TaskItem.tsx (Reusable):</strong> Satu baris tugas kuliah lengkap dengan
            badge status serta tombol ubah status dan hapus tugas.
          </li>
          <li>
            <strong>TaskList.tsx:</strong> Merender daftar tugas menggunakan <code>map()</code>{' '}
            dan <code>key</code> unik, serta menampilkan pesan saat daftar kosong.
          </li>
          <li>
            <strong>TechnicalNotes.tsx:</strong> Section dokumentasi arsitektur komponen dan
            penerapan konsep React.
          </li>
          <li>
            <strong>Footer.tsx:</strong> Bagian penutup halaman berisi informasi nama, NIM, dan
            program studi.
          </li>
        </ul>
      </details>

      <details className="tech-details" open>
        <summary>2. Pemetaan Konsep React pada Kode Aplikasi</summary>
        <div className="tech-table-wrap">
          <table className="tech-table">
            <thead>
              <tr>
                <th>Konsep React</th>
                <th>Lokasi File</th>
                <th>Penerapan Nyata di Kode</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Props</strong>
                </td>
                <td>
                  <code>App.tsx</code> &rarr; <code>SectionTitle</code>, <code>SearchBar</code>,{' '}
                  <code>ProjectCard</code>, <code>TaskForm</code>, <code>TaskList</code>,{' '}
                  <code>TaskItem</code>, <code>Button</code>
                </td>
                <td>
                  Mengirim data teks, array tugas, objek proyek, dan fungsi handler (
                  <code>onAddTask</code>, <code>onToggleStatus</code>, <code>onDeleteTask</code>)
                  dari parent ke child component.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>State (useState)</strong>
                </td>
                <td>
                  <code>App.tsx</code>, <code>Navbar.tsx</code>, <code>ProjectCard.tsx</code>,{' '}
                  <code>TaskForm.tsx</code>
                </td>
                <td>
                  Mengelola daftar tugas (<code>tasks</code>), kata kunci pencarian, kategori
                  filter, status menu mobile (<code>isMenuOpen</code>), detail kartu proyek (
                  <code>showDetail</code>), dan input form.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Event Handling</strong>
                </td>
                <td>
                  <code>Button.tsx</code>, <code>SearchBar.tsx</code>, <code>TaskForm.tsx</code>,{' '}
                  <code>Navbar.tsx</code>
                </td>
                <td>
                  Menangani aksi pengguna melalui <code>onClick</code> (klik tombol detail, status,
                  hapus, filter), <code>onChange</code> (input ketikan pencarian dan form), dan{' '}
                  <code>onSubmit</code> (pengiriman form tugas baru).
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Conditional Rendering</strong>
                </td>
                <td>
                  <code>ProjectCard.tsx</code>, <code>TaskList.tsx</code>, <code>App.tsx</code>,{' '}
                  <code>Navbar.tsx</code>
                </td>
                <td>
                  Menampilkan/menyembunyikan detail proyek (<code>showDetail &amp;&amp; ...</code>
                  ), pesan kosong saat hasil pencarian/tugas nihil, serta teks tombol dinamis.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>List Rendering</strong>
                </td>
                <td>
                  <code>App.tsx</code>, <code>TaskList.tsx</code>, <code>SearchBar.tsx</code>,{' '}
                  <code>ProjectCard.tsx</code>
                </td>
                <td>
                  Menggunakan <code>map()</code> dengan <code>key</code> unik berupa ID data (
                  <code>project.id</code> dan <code>task.id</code>), bukan index array.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className="tech-details">
        <summary>3. Penjelasan Singkat Konsep Utama</summary>
        <ul>
          <li>
            <strong>Component-Based UI:</strong> Antarmuka dipecah menjadi 11 komponen kecil yang
            mandiri sehingga mudah dirawat, diuji, dan digunakan kembali (<em>reusable</em>).
          </li>
          <li>
            <strong>Props vs State:</strong> <em>Props</em> adalah data yang dikirim dari komponen
            induk ke anak (bersifat <em>read-only</em>), sedangkan <em>State</em> (
            <code>useState</code>) adalah data internal komponen yang dapat berubah akibat
            interaksi pengguna dan otomatis memperbarui tampilan saat nilainya berubah.
          </li>
          <li>
            <strong>Event Handling &amp; Lifting State Up:</strong> Aksi pengguna pada form dan
            tombol diteruskan ke komponen induk (<code>App.tsx</code>) untuk memperbarui daftar
            tugas utama yang kemudian disimpan otomatis ke <code>localStorage</code>.
          </li>
        </ul>
      </details>
    </section>
  )
}

export default TechnicalNotes