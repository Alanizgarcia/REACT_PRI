import React, {useEffect} from 'react'

function MensajeConsola() {

    useEffect(() =>{
        console.log('El componente se ha renderizado')
    },[])

  return (
    <div>
      mira la consola para ver el mensaje
    </div>
  )
}

export default MensajeConsola
