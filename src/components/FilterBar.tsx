type FilterBarProps = {
  search: string
  onSearchChange: (value: string) => void
  categories: string[]
  selectedCategory: string
  onCategoryChange: (value: string) => void
  priceRange: string
  onPriceChange: (value: string) => void
  sortBy: string
  onSortChange: (value: string) => void
}

const priceOptions = [
  { label: 'Any price', value: 'any' },
  { label: 'Under ₹75', value: 'under-75' },
  { label: '₹75 - ₹150', value: '75-150' },
  { label: '₹150 - ₹300', value: '150-300' },
  { label: '₹300+', value: '300+' },
]

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Rating', value: 'rating' },
]

export function FilterBar({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  return (
    <section className="filters shadow">
      <div className="search">
        <label htmlFor="search">Search catalog</label>
        <input
          id="search"
          type="search"
          placeholder="Try “cashmere throw” or “sneakers”"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <div className="selects">
        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="price">Price</label>
          <select
            id="price"
            value={priceRange}
            onChange={(event) => onPriceChange(event.target.value)}
          >
            {priceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}

