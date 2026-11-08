import { Link } from 'react-router'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">Welcome to ShopBoard</h1>
      <p className="hero__text">
        Browse bags, shoes, and accessories, then build your cart. Your cart is
        saved in this browser.
      </p>
      <Link className="button" to="/products">
        Browse products
      </Link>
    </section>
  )
}

export default Hero
