import Feed from '../Feed';
import Icone from '../Icone';
import fotoDoUsuario from '../do-utilizador.png';
import Logo from '../Logo';
import Login from './Login';
import Footer from '../Footer'
import { useState, useEffect } from 'react';
import TituloPagina from "../TituloPagina"
function Inicio(){
    const [nomeTelaFeed,setNomeTelaFeed]=useState()
    useEffect(()=>{
        const nomeLogado = localStorage.getItem("nome");
        if(nomeLogado!==0){
            setNomeTelaFeed(nomeLogado); 
        } 
    },[])
    return(
        <div>
            <header className='h-auto my-4 flex justify-around'>
                <Logo/>
                <div>
                <div className="flex flex-row items-center gap-2">
                { nomeTelaFeed && nomeTelaFeed!==0 ? (
                    <p>{nomeTelaFeed}</p>
                    ):(
                   <p>Faça seu login</p> 
                )}
                <Icone fotoIcone={fotoDoUsuario} alt="perfil" paraOndeIr="/Login"/>
                </div>
                </div>
            </header>
            <div className="border-2 border-gray-200 h-0.5"></div>
            <Feed/>

        </div>
    )
}
export default Inicio