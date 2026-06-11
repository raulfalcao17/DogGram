import TituloPagina from "./TituloPagina"
function Comments({foto}){
    const periontime = ["Vini Capelli","Hori","Gui Hodgson","Calado","Gustavo","Raul"]
    const tamanho = periontime.length
    const comentarios = foto.coments
    const quant_comentarios = comentarios.length
    const nome = foto.nome
    return(
        <div className="bg-white w-full">
            <section className="flex flex-col items-start ml-4">
            <div className="mb-8 mt-4">
            <TituloPagina titulo={nome}/>
            </div>
            <br></br>
            <ul className="flex flex-col mt-8 pr-8">
                {comentarios.length!==0 && (comentarios.map((comentario, indice)=>{
                    return(
                        <li key={indice}>
                            <p className="text-start"><b>{periontime[(tamanho + indice) % tamanho]}: </b>
                            {comentarios[(quant_comentarios + indice) % quant_comentarios]}</p>
                        </li>
                    )
                })

                )
                
                }

            </ul>
        </section>
        </div>
    )

}
export default Comments