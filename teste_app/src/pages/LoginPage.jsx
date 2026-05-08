import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useEffect } from 'react'
import perfil from '../assets/perfil.png'

function LoginPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
    if (isLoggedIn) {
      navigate('/app')
    }
  }, [navigate])

  function handleSubmit(event) {
    event.preventDefault()
    localStorage.setItem('isLoggedIn', 'true')
    navigate('/app')
  }

  return (
    <div className="page page-login">
      <header className="topbar">
        <Link to="/" className="logo">
          <img src={logo} alt="Logo Trackon" className="sidebar-logo" />          

        </Link>
        <nav>
          <a href="#">Recursos</a>
          <a href="#">Como Funciona</a>
          <a href="#">Ajuda</a>
          <Link to="/" className="btn-secondary">
            Início
          </Link>
        </nav>
      </header>

      <div className="login-page-body">
        <div className="login-card">
<h2>Entrar</h2>
<img src={perfil} alt="" />
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">E-mail:</label>
            <input
              id="email"
              type="email"
              placeholder="usuario@email.com"
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              id="senha"
              type="password"
              placeholder="********"
              required
            />

            <small>Esqueci minha senha</small>

            <div className="login-info-box">
              <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
              <p>
                O seu perfil depende de uma conta cadastrada pela empresa. Se
                houver algum problema entre em contato com o Suporte.
              </p>
            </div>

            <button type="submit" className="btn-login-submit">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
