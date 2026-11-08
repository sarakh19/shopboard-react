import { Outlet, useLocation } from 'react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import AsyncBoundary from '../shared/components/AsyncBoundary'

// The shared layout: the header and footer stay on screen while
// <Outlet /> shows the page that matches the URL.
function RootLayout() {
  const { pathname } = useLocation()

  return (
    <>
      <Header />
      <main className="container page">
        {/* Catches a page that is still downloading or that crashed.
            Opening another page clears the error. */}
        <AsyncBoundary
          loadingTitle="Loading page…"
          errorTitle="Could not show this page."
          resetKeys={[pathname]}
        >
          <Outlet />
        </AsyncBoundary>
      </main>
      <Footer />
    </>
  )
}

export default RootLayout
