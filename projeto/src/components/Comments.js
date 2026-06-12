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
        if(!novoComent){
            window.alert("Comente algo para enviar")
            return 
        }
        onAdicionarComentario(foto.id, novoComent.trim())
        setNovoComent("")
    }
    return(
        <div className="flex-1 max-w-md bg-white flex flex-col p-6 h-full justify-between">
           {/* flex-1 faz o elemento ocupar o espaço restante. No entanto, isso pode fazer a div ficar muito grande.
           Assim, para controlar o tamanho máximo dela, usamos max-w-md */}
            <div className="mb-2 mt-4">
            <TituloPagina titulo={nome} isNome={true}/>
            </div>
            <div className="flex-1 overflow-y-auto pr-4 my-4 flex flex-col gap-2">
                {/* overflow-y-auto para ativar o scroll a medida que adicionamos comentarios */}
            <ul className="flex flex-col gap-2">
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
            <ul className="flex flex-col gap-2 mt-2">
        {(meusComentarios.length!==0)&& (meusComentarios.map((comentario,indice)=>{
            return(
                <li key={indice}>
                <p className="text-start"><b>{nomeUsuario}: </b>
                {meusComentarios[indice]}</p>
                </li>

            )
        }))}
        </ul>
        </div> 
        { (nomeUsuario && nomeUsuario!==0) && (
            <>
            <form onSubmit={adicionarComentario} className="flex items-center gap-2 pt-4 border-t mt-auto">
                <input type='text' 
                placeholder="insira aqui eu comentário" 
                value={novoComent}
                onChange={(e)=>setNovoComent(e.target.value)}>
                </input>
                <button className="font-bold text-md" type="submit" >OK!</button>
            </form>
            </>
        )
        }
        </div>
    )

}
export default Comments