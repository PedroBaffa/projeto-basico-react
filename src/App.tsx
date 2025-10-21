import Footer from "./layout/Footer"
import Header from "./layout/Header"
import './layout/styles/App.css'

function App() {

  return (
    <>
      <Header />
      <main className="main-content">
        
        <section className="hero-section">
          <h1>Pedro Baffa Carvalho</h1>
          <p className="subtitle">Só uma página em React</p>
          <button className="cta-button">Saiba Mais!</button>
        </section>

        <section className="features-section">
          <h2>Meus Diferenciais</h2>
          <div className="features-grid">
            
            <div className="feature-card">
              <h3>Vibe Coding Total</h3>
              <p>Uso bastante I.A. para codar, mas sempre aprendendo.</p>
            </div>

            <div className="feature-card">
              <h3>Gosto de Desafios</h3>
              <p>Me desafiei no T.I. desde Java, PHP, JS, até Go.</p>
            </div>

            <div className="feature-card">
              <h3>Suporte Lendário</h3>
              <p>Porém só consigo vaga mesmo pra help desk</p>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default App;