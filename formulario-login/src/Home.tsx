type HomeProps = {
  onLogout: () => void
}

function Home({ onLogout }: HomeProps) {

  const usuarioGuardado = localStorage.getItem("usuario")

  const usuario = usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : null

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg border-0"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="card-body text-center p-5">

          <h1 className="display-5 fw-bold text-primary mb-2">
            Bienvenido! 
          </h1>

          <p className="text-muted mb-4">
            Has iniciado sesión correctamente
          </p>

          {usuario && (
            <div className="alert alert-light border shadow-sm mb-4">
              <h4 className="fw-bold mb-3">
                Hola, {usuario.nombre} 
              </h4>

              <p className="mb-0">
                <strong>Correo:</strong> {usuario.correo}
              </p>
            </div>
          )}

          <button
            onClick={onLogout}
            className="btn btn-danger btn-lg px-5"
          >
            Cerrar sesión
          </button>

        </div>
      </div>
    </div>
  )
}

export default Home