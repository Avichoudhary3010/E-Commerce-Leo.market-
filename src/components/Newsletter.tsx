export function Newsletter() {
  return (
    <section className="newsletter shadow">
      <div>
        <p className="eyebrow">Weekly edit</p>
        <h2>Stay ahead of the next drop.</h2>
        <p>
          Early access to capsule collections, studio visits, and private member
          events across Los Angeles, London, and Singapore.
        </p>
      </div>
      <form
        className="newsletter__form"
        onSubmit={(event) => {
          event.preventDefault()
          const form = event.currentTarget
          form.reset()
          alert('Thanks! Check your inbox for a confirmation link.')
        }}
      >
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="you@email.com"
          required
        />
        <button className="btn primary" type="submit">
          Get invites
        </button>
        <span>We send one thoughtful note each Sunday. No spam.</span>
      </form>
    </section>
  )
}

