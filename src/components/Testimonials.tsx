const testimonials = [
  {
    quote:
      'Every shipment feels curated just for me. The unboxing experience rivals luxury boutiques.',
    author: 'Leila Harper',
    role: 'Creative Director, Atelier South',
  },
  {
    quote:
      'We source client gifts exclusively here now. Fast fulfillment and impeccable quality every time.',
    author: 'Noah Patel',
    role: 'Founder, Softline Studio',
  },
  {
    quote:
      'The membership drops are unmatched—thoughtful makers and limited runs you cannot find elsewhere.',
    author: 'Sophie Kim',
    role: 'Interior Stylist',
  },
]

export function Testimonials() {
  return (
    <section className="testimonials shadow">
      <p className="eyebrow">Community voices</p>
      <h2>People-first retail, globally shipped.</h2>
      <div className="testimonials__grid">
        {testimonials.map((testimonial) => (
          <article key={testimonial.author}>
            <p>“{testimonial.quote}”</p>
            <div>
              <strong>{testimonial.author}</strong>
              <span>{testimonial.role}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

