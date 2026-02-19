import Header from './components/Header'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top">
      <Header />
      <NavBar />
      <main>
        <Hero />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  )
}
