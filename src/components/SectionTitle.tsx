// Mendefinisikan tipe props untuk judul section yang reusable
interface SectionTitleProps {
  id: string
  title: string
  subtitle: string
}

// Komponen judul bagian (section) yang dipakai ulang agar tampilan konsisten
function SectionTitle({ id, title, subtitle }: SectionTitleProps) {
  return (
    <div className="section-header">
      <h2 id={id}>{title}</h2>
      <p className="section-intro">{subtitle}</p>
    </div>
  )
}

export default SectionTitle