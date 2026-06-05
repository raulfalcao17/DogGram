import Logo from '../Logo';
import Icone from '../Icone';
import fotoDoUsuario from '../do-utilizador.png'; 
import fotoAdd from '../add.png'
import fotoSeta from '../seta.png'
import { useState, useEffect } from 'react';
import Account from './Account'
import { Link } from 'react-router-dom'

function PostaFoto(){
        const [nome,setNome] = useState()
        const [peso,setPeso]=useState()
        const [idade,setIdade]=useState()
        const [link,setLink] = useState("")
        const [nomeUsuario,setNomeUsuario]=useState("")
        useEffect(()=>{
            const nomeTela = localStorage.getItem("nome")
            if(nomeTela){
                setNomeUsuario(nomeTela)
            }
        },[])  
        function postarFoto(e){
            e.preventDefault()
            if(!link){
                alert("Adicione fotos para continuar")
                 
            } else{
                const minhasFotos = JSON.parse(localStorage.getItem("listaFotos")) || []
        
                minhasFotos.unshift(link) //Método que adiciona no inicio e permite que as fotos sejam adicionadas a esquerda e no topo
                localStorage.setItem("listaFotos",JSON.stringify(minhasFotos))
                window.alert("Foto adicionada ao seu perfil");
                setLink("") // Esvazia o link para que a imagem suma 
                
            }
        }
    return (
        <div>
            <header className='my-4 flex justify-around'>
            <Logo />
            <div className="flex flex-row items-center gap-2">
                <p >{nomeUsuario}</p>
                <Icone fotoIcone={fotoDoUsuario} paraOndeIr="/Account" alt="perfil"/>
            </div>
            </header>
            <div className="border-2 border-gray-200 h-0.5"></div> 
                <section className="flex flex-row mt-4 h-auto">
                    <div className="flex flex-col w-1/2 flex items-center">
                        <h1 className="font-titulo text-5xl font-bold mb-16">Poste Sua Foto</h1>
                        <form onSubmit={postarFoto} className="block flex flex-col gap-2">
                            <label>Nome</label>
                            <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md" 
                        type="text" 
                        nChange={(e) => setNome(e.target.value)}></input>
                        <label>Peso</label>
                        <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md" 
                        type="number" 
                        onChange={(e) => setPeso(e.target.value)}></input>
                        <label>Idade</label>
                        <input className="bg-gray-200 border-2 border-black hover:border-yellow-300 w-full p-3 rounded-md mb-2" 
                        type="number" 
                        onChange={(e) => setIdade(e.target.value)}></input>
                        <input type="file" onChange={(e) => {
                            const arquivo = e.target.files[0]
                            if (arquivo){
                                const urlDaImagem = URL.createObjectURL(arquivo);
                                setLink(urlDaImagem);
                                localStorage.setItem("fotoAtual",link) 
                            } 
                        }}></input>
                        <button className="bg-yellow-300 font-bold 
                        text-yellow-700 hover:text-black border-2 
                        border-yellow-500 hover:border-black w-24 mt-4 p-3 rounded-md text-center mb-4"
                        onClick={postarFoto}>Postar</button> 
                        </form>
                    </div>
                    <div className="flex flex-col items-end gap-8 w-1/2 pr-16">
                    <ul className="flex flex-row gap-4 mx-auto">
                        <li>
                            <Icone fotoIcone={fotoAdd} paraOndeIr="/PostaFoto"/>
                        </li>
                        <li>
                            <Icone fotoIcone={fotoSeta} paraOndeIr="/Login"/>
                        </li>
                    </ul>
                    <div className="w-full h-3/4 flex items-center">
                        { link.length!==0 &&(
                        <img src={link} alt="fotoAtual" class="w-1/2 h-full rounded-md"/>
                        )}
                    </div> 
                
                    </div>
                </section> 
    
        </div>
    )
}
export default PostaFoto