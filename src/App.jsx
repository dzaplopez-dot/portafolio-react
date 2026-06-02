import { HeaderApp } from './components/HeaderApp/HeaderApp'
import { HeroApp } from './components/HeroApp/HeroApp'
import { AboutApp } from './components/AboutApp/AboutApp'
import { SkillsApp } from './components/SkillsApp/SkillsApp'
import { ContactApp } from './components/ContactApp/ContactApp'
import { FooterApp } from './components/FooterApp/FooterApp'

function App() {
  return (
    <>
      <HeaderApp />
      <HeroApp />
      <AboutApp />
      <SkillsApp />
      <ContactApp />
      <FooterApp />
    </>
  )
}

export default App