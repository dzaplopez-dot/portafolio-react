import './HeaderApp.css'

export const HeaderApp = () => {
  return (
    <header className="header">
      <h1 className="logo">Daniela Zapata López</h1>
      <nav>
        <ul className="nav-links">
          <li>
            <a href="#home">Inicio</a>
          </li>
          <li>
            <a href="#about">Sobre mí</a>
          </li>
          <li>
            <a href="#skills">Habilidades</a>
          </li>
          <li>
            <a href="#contact">Contacto</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default HeaderApp
