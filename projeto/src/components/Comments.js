import TituloNome from "./TituloNome"
function Comments({foto}){
    const periontime = ["Vini Capelli","Hori","Gui Hodgson","Calado","Gustavo","Raul"]
    const tamanho = periontime.length
    const comentarios = foto.coments
    const quant_comentarios = comentarios.length
    const nome = foto.nome
    return(
        <div className="bg-white">
            <div className="mb-8">
            <TituloNome titulo={nome}/>
            </div>
            <ul className="flex flex-col mt-4 ml-4">
                {comentarios.length!==0 && (comentarios.map((comentario, indice)=>{
                    return(
                        <li key={indice}>
                            <p><b>{periontime[(tamanho + indice) % tamanho]}: </b>
                            {comentarios[(quant_comentarios + indice) % quant_comentarios]}</p>
                        </li>
                    )
                })

                )
                
                }

            </ul>
        </div>
    )

}
export default Comments