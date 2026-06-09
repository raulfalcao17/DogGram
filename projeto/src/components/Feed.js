import React, { useState, useEffect } from 'react';
import {fotosDogs} from './fotosDogs'
import GridFotos from './GridFotos'

function Feed() {
    // Para facilitar minha vida, decidi importar o GridFotos. No entanto, o GridFotos
    // foi modelado para um formato diferente de imagem. Para o feed,as fotos são objetos, que 
    // possuem id, titulo e src, o que não ocorre para as fotos do Grid que é renderizado em 'Account'. 
    // Por isso, para trabalhar com o Grid no Feed, adaptamos o array do Grid 
  const[todasFotos,setTodasFotos]=useState([])
  useEffect(() => {
    const fotosDoUsuarioRaw = JSON.parse(localStorage.getItem("listaFotos")) || [];
    const fotosDoUsuarioFormatadas = fotosDoUsuarioRaw.map((url, index) => ({
      id: `user-${index}`,
      title: `Minha Foto ${index + 1}`,
      src: url
    }));
    setTodasFotos([...fotosDoUsuarioFormatadas, ...fotosDogs]); // usamos 'rest' para facilitar a passagem dos parâmetros
  }, []);
 return (
    <div className="flex flex-col h-screen py-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 my-8 font-titulo"> Seu Feed</h1>
      <GridFotos fotos={todasFotos} />
    </div>
  );
}
export default Feed;