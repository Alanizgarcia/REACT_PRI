import React, {useState} from 'react'
import Login from './Login'
import Logout from './Logout'

function Sesion() {

  const [isLoggedIn, setIsLoggedIn] = useState(false) // boleado

  return (
    <div>
      {isLoggedIn ? <Logout/> : <Login/>}
      <button
        onClick={()=>setIsLoggedIn(!isLoggedIn)} //!isLoggedIn == true lo contrario de false
      >{isLoggedIn ? 'Cerrar sesión' : 'Iniciar seion'}</button>
    </div>
  )
}

export default Sesion
