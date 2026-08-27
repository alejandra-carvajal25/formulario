import { useState } from "react"
import Register from "./Register"
import Login from "./Login"
import Home from "./Home"

function App() {

  const [pagina, setPagina] = useState(
    localStorage.getItem("sesion") === "true"
      ? "home"
      : "login"
  )

  const iniciarSesion = () => {
    localStorage.setItem("sesion", "true")
    setPagina("home")
  }

  const cerrarSesion = () => {
    localStorage.removeItem("sesion")
    setPagina("login")
  }

  const irAHome = () => {

    const sesionActiva =
      localStorage.getItem("sesion") === "true"

    if (sesionActiva) {
      setPagina("home")
    } else {
      setPagina("login")
    }
  }

  return (
    <>
      {pagina === "login" && (
        <>
          <Login onLogin={iniciarSesion} />

          <div className="text-center mt-3">
            <button
            className="btn btn-secondary"
            onClick={() => setPagina("registro")}
  >
    Crear una cuenta
  </button>
</div>
        </>
      )}

      {pagina === "registro" && (
  <>
    <Register />

    <div className="text-center mt-3">
      <button
        className="btn btn-secondary"
        onClick={() => setPagina("login")}
      >
        Ir a iniciar sesión
      </button>
    </div>
  </>
)}
      {pagina === "home" && (
        <Home onLogout={cerrarSesion} />
      )}
    </>
  )
}

export default App