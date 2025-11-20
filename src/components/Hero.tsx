type HeroProps = {
  onShopClick: () => void
}

const stats = [
  { label: 'Design-led brands', value: '24' },
  { label: 'Avg. review score', value: '4.8/5' },
  { label: 'Orders shipped', value: '120k+' },
]

export function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="eyebrow">Curated Marketplace</p>
        <h1>
          Modern essentials crafted for
          <span> intentional living.</span>
        </h1>
        <p className="lead">
          Discover limited collections from independent studios. Elevated
          apparel, considered home staples, and daily objects that pair function
          with calm aesthetics.
        </p>
        <div className="hero__actions">
          <button className="btn primary" onClick={onShopClick}>
            Explore Catalog
          </button>
          <button className="btn ghost">Customize a gift set</button>
        </div>
        <div className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p>{stat.value}</p>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <div className="hero__card shadow">
          <p>Member-exclusive drop</p>
          <h3>Atelier Studio</h3>
          <span>Opens Friday 10 AM</span>
        </div>
        <div className="hero__pill shadow">
          <p>Free worldwide shipping</p>
        </div>
        <div className="hero__glass shadow">
          <h4>Try at home, keep 7 days</h4>
          <p>Only pay for what you keep</p>
        </div>
      </div>
    </section>
  )
}

