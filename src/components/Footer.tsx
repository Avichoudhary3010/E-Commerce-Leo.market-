export function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Leo.market</h3>
        <p>
          Purpose-built retail operating system helping emerging designers scale
          responsibly.
        </p>
      </div>
      <div className="footer__columns">
        <div>
          <strong>Help</strong>
          <a href="#">Shipping & returns</a>
          <a href="#">Member services</a>
          <a href="#">Size guide</a>
        </div>
        <div>
          <strong>Company</strong>
          <a href="#">Our story</a>
          <a href="#">Journal</a>
          <a href="#">Careers</a>
        </div>
        <div>
          <strong>Visit</strong>
          <a href="#">Los Angeles House</a>
          <a href="#">London Residency</a>
          <a href="#">Singapore Studio</a>
        </div>
      </div>
      <p className="muted">© {new Date().getFullYear()} Leo</p>
    </footer>
  )
}

