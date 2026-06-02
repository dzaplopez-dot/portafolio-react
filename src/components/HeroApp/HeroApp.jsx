import './HeroApp.css'
import foto from '../../assets/daniela.png'

export const HeroApp = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <h3>Estudiante de Tecnología en Análisis y Desarrollo de Software</h3>
        <p>
          Actualmente curso cuarto trimestre de ADSO en el SENA. Además, estudio
          el diplomado en inglés de la Universidad del Quindío.
        </p>
        <a href="#contact">
          <button>Contactarme</button>
        </a>
      </div>
      <div className="hero-img">
        <img src={foto} alt="Foto de perfil Daniela Zapata" />
      </div>
    </section>
  )
}

export default HeroApp
