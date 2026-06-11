import React, { useState, useEffect } from 'react';
import {fotosDogs} from './fotosDogs'
import GridFotos from './GridFotos'
import Footer from './Footer'
import TituloPagina from './TituloPagina'

function Feed() {
  const[todasFotos,setTodasFotos]=useState([])
  useEffect(() => {
    const fotosDoUsuarioRaw = JSON.parse(localStorage.getItem("listaFotos")) || [];
    setTodasFotos([...fotosDoUsuarioRaw, ...fotosDogs]); 
  }, []);
 return (
    <>
      <div className="mt-8">
      <GridFotos fotos={todasFotos} />
      </div>
    </>
  );
}
export default Feed;