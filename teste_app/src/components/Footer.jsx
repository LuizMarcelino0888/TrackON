import logo from '../assets/logo.png'
import { HashLink } from 'react-router-hash-link';


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col">
        <div className="footer-brand">
          <h3>TRACKON</h3>
        </div>
        <p>Tecnologia que mantem suas maquinas em operacao.</p>
      </div>

      <div className="footer-col">
        <h4>Links Rapidos</h4>
         <HashLink smooth to="/#recursos">
          Recursos
        </HashLink>
                  <HashLink smooth to="/#como-funciona">
          Como funciona
        </HashLink>
        
                  <HashLink smooth to="/#ajuda">
          Ajuda
        </HashLink>
      </div>

      <div className="footer-col">
        <h4>Contatos</h4>
        <a href="#">Whatsapp</a>
        <a href="#">Instagram</a>
      </div>
    </footer>
  )
}

export default Footer
