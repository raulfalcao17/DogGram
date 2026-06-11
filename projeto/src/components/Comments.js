import TituloPagina from "./TituloPagina"
import { useState,useEffect} from 'react'
function Comments({ foto, onAdicionarComentario }){
    const periontime = ["Vini Capelli","Hori","Gui Hodgson","Calado","Gustavo","Raul"]
    const tamanho = periontime.length
    const comentarios = foto.coments
    const quant_comentarios = comentarios.length
    const nome = foto.nome
    const id = foto.id
    const [novoComent,setNovoComent] = useState("")
    const [nomeUsuario,setNomeUsuario]=useState("")
    const [meusComentarios,setMeusComentarios]=useState([])
    useEffect(()=>{
            const nomeTela = localStorage.getItem("nome")
            if(nomeTela){
                setNomeUsuario(nomeTela) 
            }
        },[]) 
        function adicionarComentario(e){
        e.preventDefault()
        onAdicionarComentario(foto.id, novoComent.trim())
        setNovoComent("")
    }
    return(
        <div className="bg-white w-full">
            <section className="flex flex-col items-start ml-4">
            <div className="mb-8 mt-4">
            <TituloPagina titulo={nome}/>
            </div>
            <br></br>
            <ul className="flex flex-col mt-8 pr-8">
                {(comentarios.length!==0) && (comentarios.map((comentario, indice)=>{
                    const autorDoComentario = comentario.autor || periontime[(tamanho + indice) % tamanho]
                    const textoDoComentario = comentario.texto || comentario
                    return(
                        <li key={indice}>
                            <p className="text-start">
                                <b>{autorDoComentario}:</b>
                                {textoDoComentario}
                            </p>
                        </li>
                    )
                })
                )}
        </ul>
            <ul>
        {(meusComentarios.length!==0)&& (meusComentarios.map((comentario,indice)=>{
            return(
                <li key={indice}>
                <p className="text-start"><b>{nomeUsuario}: </b>
                {meusComentarios[indice]}</p>
                </li>

            )
        }))}
             
                
            </ul>
        { (nomeUsuario && nomeUsuario!==0) && (
            <>
            <form onSubmit={adicionarComentario} className="fixed bottom-10 bg-gray-200">
                <input type='text' 
                placeholder="insira aqui eu comentário" 
                value={novoComent}
                onChange={(e)=>setNovoComent(e.target.value)}>
                </input>
                <button className="font-bold text-md" onClick={adicionarComentario}>OK!</button>
            </form>
            </>
        )
        }
        </section>
        </div>
    )

}
export default Comments