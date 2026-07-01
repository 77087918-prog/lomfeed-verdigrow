import { CartProvider } from './cart'
import { Announcement } from './components/Announcement'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Benefits } from './components/Benefits'
import { Products } from './components/Products'
import { Story } from './components/Story'
import { Baskets } from './components/Baskets'
import { Process } from './components/Process'
import { Testimonials } from './components/Testimonials'
import { Newsletter } from './components/Newsletter'
import { Footer } from './components/Footer'
import { CartDrawer, CartToast } from './components/CartDrawer'

export default function App() {
  return (
    <CartProvider>
      <div className="vv min-h-screen">
        <Announcement />
        <Nav />
        <main>
          <Hero />
          <Benefits />
          <Products />
          <Story />
          <Baskets />
          <Process />
          <Testimonials />
          <Newsletter />
        </main>
        <Footer />
        <CartDrawer />
        <CartToast />
      </div>
    </CartProvider>
  )
}
