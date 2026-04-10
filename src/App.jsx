import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Stats from './components/Stats/Stats'
import Features from './components/Features/Features'
import SustainingChange from './components/SustainingChange/SustainingChange'
import Platform from './components/Platform/Platform'
import LatestArticles from './components/LatestArticles/LatestArticles'
import Supporters from './components/Supporters/Supporters'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <SustainingChange />
        <Platform />
        <LatestArticles />
        <Supporters />
      </main>
      <Footer />
    </>
  )
}

export default App
