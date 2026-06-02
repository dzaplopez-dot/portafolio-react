import './HeroApp.css'
import { ProfileImageApp } from '../ProfileImageApp/ProfileImageApp'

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
      <ProfileImageApp />
    </section>
  )
}

export default HeroApp
