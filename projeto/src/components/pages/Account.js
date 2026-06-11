import { Link } from 'react-router-dom';
import Logo from '../Logo';
import Icone from '../Icone';
import fotoDoUsuario from '../do-utilizador.png';
import fotoAdd from '../add.png'
import fotoSeta from '../seta.png'
import { useState, useEffect } from 'react';
import PostaFoto from './PostaFoto'
import GridFotos from '../GridFotos'
import Login from "./Inicio"
import fotoFeed from "../feed.png"
import TituloPagina from "../TituloPagina"
import Header from "../Header"
function Account(){
    const [nomeUsuario,setNomeUsuario]=useState("")
    const [minhasFotos,setMinhasFotos]=useState([])
    useEffect(()=>{
        const nomeTela = localStorage.getItem("nome")
        if(nomeTela){
            setNomeUsuario(nomeTela) 
        }
    },[]) 
    useEffect(() => {
        const fotosDoUsuarioRaw = JSON.parse(localStorage.getItem("listaFotos")) || [];
        const fotosDoUsuarioFormatadas = fotosDoUsuarioRaw.map((url, index) => ({
          id: `user-${index}`,
          title: `Minha Foto ${index + 1}`,
          src: url
        }));
        setMinhasFotos(fotosDoUsuarioFormatadas); // usamos 'rest' para facilitar a passagem dos parâmetros
      }, []);
    return(
        <div>
            <Header nomeUsuario={nomeUsuario}/>
            <div className="border-2 border-gray-200 h-0.5"></div> 
            <section className="flex flex-row justify-around mt-4 h-auto ">
                <TituloPagina titulo = "Minha Conta"/>
                <ul className="flex flex-row gap-4">
                    <li>
                        <Icone fotoIcone={fotoAdd} paraOndeIr="/PostaFoto"/>
                        
                    </li>
                    <li>
                        <Icone fotoIcone={fotoSeta} paraOndeIr="/Login"/>
                    </li>
                     <li>
                        <Icone fotoIcone={fotoFeed} paraOndeIr="/"/>
                    </li>
                </ul>
            </section>   
            <GridFotos fotos={minhasFotos}/>

            </div> 
    )
}
export default Account