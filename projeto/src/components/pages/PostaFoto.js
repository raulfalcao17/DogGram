import Logo from '../Logo';
import Icone from '../Icone';
import fotoDoUsuario from '../do-utilizador.png'; 
import fotoAdd from '../add.png'
import fotoSeta from '../seta.png'
import { useState, useEffect } from 'react';
function PostaFoto(){
    const [nomeUsuario,setNomeUsuario]=useState("")
        useEffect(()=>{
            const nomeTela = localStorage.getItem("nome")
            if(nomeTela){
                setNomeUsuario(nomeTela)
            }
        },[]) 
        function postarFoto(){
            console.log("postada")
        }
        const [nome,setNome] = useState()
        const [peso,setPeso]=useState()
        const [idade,setIdade]=useState()
    return (
        <div>
            <header className='my-4 flex justify-around'>
            <Logo />
            <div className="flex flex-row items-center gap-2">
                <p >{nomeUsuario}</p>
                <Icone fotoIcone={fotoDoUsuario} alt="perfil"/>
            </div>
            </header>
            <div className="border-2 border-gray-200 h-0.5"></div> 
                <section className="flex flex-row justify-around mt-4 h-auto">
                    <div className="flex flex-col">
                        <h1 className="font-titulo text-5xl font-bold mb-16">Poste Sua Foto</h1>
                        <form onSubmit={postarFoto} className="flex flex-col">
                            <label>Nome</label>
                            <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md" 
                        type="text" 
                        nChange={(e) => setNome(e.target.value)}></input>
                        <label>Peso</label>
                        <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md" 
                        type="number" 
                        onChange={(e) => setPeso(e.target.value)}></input>
                        <label>Idade</label>
                        <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md" 
                        type="number" 
                        onChange={(e) => setIdade(e.target.value)}></input>
                        </form>
                    </div>
                    <ul className="flex flex-row gap-4">
                        <li>
                            <Icone fotoIcone={fotoAdd} paraOndeIr="/PostaFoto"/>
                        </li>
                        <li>
                            <Icone fotoIcone={fotoSeta} paraOndeIr="/Login"/>
                        </li>
                    </ul>
                </section> 
    
        </div>
    )
}
export default PostaFoto