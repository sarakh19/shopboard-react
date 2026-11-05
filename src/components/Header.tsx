interface HeaderProps {
  cartCount: number
}

function Header({ cartCount }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top">
          ShopBoard
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            <li>
              <a href="#products">Products</a>
            </li>
            <li>
              <a href="#cart" className="cart-link">
                Cart
                <span className="badge">{cartCount}</span>
                <span className="visually-hidden"> items</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
