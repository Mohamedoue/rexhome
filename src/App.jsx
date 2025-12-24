
import './App.scss'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import Produits from './components/Produits/Produits'
import Nosvaleurs from './components/Nosvaleurs/Nosvaleurs'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
  
  return (
    <div className="app">
      <section className="conteneur-home">   
        <div className="home">
           <Navbar/>
           <Home/>
        </div>
      </section>
      <section className='conteneur-produits'>
         <div className="produits">
             <Produits />
         </div>
      </section>
      <section className="conteneur-valeurs">
         <div className="valeurs">
            <Nosvaleurs/>
         </div>
      </section>
      <section className="conteneur-contact">
          <div className="contact">
              <Contact />
          </div>
      </section>
      <section className="conteneur-footer">
           <div className="footer">
               <Footer />
           </div>
      </section>
    </div>
  )
}

export default App
