// Mendefinisikan tipe props agar SearchBar bisa dipakai ulang di bagian Proyek maupun Tugas
interface SearchBarProps {
  searchId: string
  searchLabel: string
  searchPlaceholder: string
  searchQuery: string
  onSearchChange: (value: string) => void
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  filterAriaLabel: string
}

// Komponen reusable untuk kotak pencarian dan tombol filter kategori/status
function SearchBar({
  searchId,
  searchLabel,
  searchPlaceholder,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  filterAriaLabel,
}: SearchBarProps) {
  return (
    <div className="filter-toolbar">
      <div className="search-input-group">
        <label className="search-label" htmlFor={searchId}>
          {searchLabel}
        </label>
        <input
          id={searchId}
          type="text"
          className="text-input"
          placeholder={searchPlaceholder}
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="filter-pills" role="group" aria-label={filterAriaLabel}>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-pill ${selectedCategory === category ? 'active' : ''}`.trim()}
            onClick={() => onCategoryChange(category)}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar