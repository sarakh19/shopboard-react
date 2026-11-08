import { Link, NavLink } from 'react-router'
import { useCart } from '../modules/cart/useCart'

function Header() {
  // Read from the cart Context: no cartCount prop passed down from the layout.
  const { count } = useCart()

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to="/">
          ShopBoard
        </Link>
        <nav aria-label="Main">
          {/* NavLink adds the "active" class and aria-current="page"
              to the link of the page that is open. */}
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products">Products</NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="cart-link">
                Cart
                <span className="badge">{count}</span>
                <span className="visually-hidden"> items</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
