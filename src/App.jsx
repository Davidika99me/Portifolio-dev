import { Footer } from './components/Footer/Foooter'
import { Hero } from './components/Hero/Hero'
import { Navbar } from './components/Navbar/Navbar' 
import { SectionTitle } from './components/SectionTitle/SectionTitle'
import { About } from './sections/About/About' 
import { Contacts } from './sections/Contacts/Contacts'
import { Projects } from './sections/Projects/Projects'


export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionTitle title="Sobre Mim"  />
        <About /> 
        <SectionTitle title="Projetos"  />
        <Projects/>
        <SectionTitle title="Contatos"  />
        <Contacts/>
        <Footer/>
      </main>
    </>
  )
}