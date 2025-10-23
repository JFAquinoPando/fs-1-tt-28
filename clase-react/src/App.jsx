import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export function App() {  
  return (
    <>
     <Tarjeta nombre="Donna Gueterman" imagen="https://rickandmortyapi.com/api/character/avatar/102.jpeg" raza="Robot" />
     <Tarjeta nombre="Doofus Rick" imagen="https://rickandmortyapi.com/api/character/avatar/103.jpeg" raza="Human" />
     <Tarjeta nombre="Doofus Rick" imagen="https://rickandmortyapi.com/api/character/avatar/103.jpeg" raza="Human" />
    </>
  )
}

export const Tarjeta = (propiedades) => {

  const [ estado, cambiarEstado] = useState("vivo");

  function handleClick(){
    //const nuevoEstado = estado === "vivo" ? "muerto" : "vivo"
    cambiarEstado((nuevoEstado) => {
      return nuevoEstado === "vivo" ? "muerto" : "vivo"
    })
  }


  const { nombre, imagen, raza } = propiedades
  return (<>
  <article className="card">
    <div className="">
        <img src={imagen} alt={nombre} />
    </div>
    <div className="">
        <div className="">
            <h2>{nombre}</h2>
            <span className={`status-${estado}`}>{estado} - {raza} </span>
        </div>
        <button onClick={handleClick}>Cambio de estado</button>

    </div>
</article>
  </>);
}


export function Cabecera(propiedades){
  const { nombre, edad } = propiedades
  return (
    <>
      <h1>Hola a todos soy {nombre}, tengo {edad} años!</h1>
    </>
  );
}


