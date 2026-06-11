import { useState,useEffect} from 'react'
import Footer from './Footer' 
import Comments from "./Comments"
function GridFotos({fotos}){
    //Adaptamos GridFotos para ficar "exportável" 
    const [fotoClicadaIndex, setFotoClicadaIndex] = useState(null)  
    const [fotoAtual,setFotoAtual] = useState(""); 
    function verFoto(index,urlFoto){
        const jaEstaAberta = (fotoClicadaIndex === index); 
        const novoIndex = jaEstaAberta ? null : index; 
        setFotoClicadaIndex(novoIndex);
        if (jaEstaAberta) {
            setFotoAtual("");
        } else {
            setFotoAtual(urlFoto);
        }
    }
    return(
             <div>
            {/* 1. GRID DE FOTOS */}
            {/* A ideia é: cada vez que uma foto for selecionada,ela será renderizada no grid */}
            <div className="flex flex-row flex-wrap gap-2 w-1/2 mx-auto my-4">
            {(!fotos || fotos.length === 0) ? (
            <p className="mx-auto mt-8 text-center text-gray-500 w-full">
             Nenhuma foto postada ainda. Seja o primeiro! 
                </p>
                ) : (
                    fotos.map((foto, index) => {
                        return (
                            <>
                            <img 
                            key={index}
                            src={foto.src} 
                            alt={foto.title} 
                            className="h-48 w-52 rounded-md object-cover cursor-pointer 
                            hover:opacity-90" 
                            // Passamos o index e a url para a função de clique
                            onClick={() => verFoto(index, foto.src)}
                             />
                             </>
                        );
                    })
                )}
                {/* 1.MODAL PARA FOTO AMPLIADA */}
            </div>
            { fotoClicadaIndex !==null &&(
                <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4" 
                onClick={() => verFoto(fotoClicadaIndex, "")}>
                    <div className="mx-auto flex flex-row relative w-3/4 h-[90vh] rounded-lg"
                        onClick={(e) => e.stopPropagation()}>
                    <img 
                        src={fotoAtual} 
                        alt="Dog expandido" 
                        className="w-1/2 h-auto h-[85vh] rounded-md"/>
                    <Comments foto={fotos[fotoClicadaIndex]}/>
                    
                    <button className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold"
                            onClick={() => verFoto(fotoClicadaIndex, "")}>✕</button> 
                    </div>
            </div>        
            )
            } 
        </div>
    )
    
}
export default GridFotos
// Inicialmente, na primeira tentativa de implementar a ampliação de fotos 
// a função 'verFoto' alterava só o booleano 'clicada', o que fazia com que
// todo o grid fosse ampliado quando clicávamos em qualquer uma das fotos. 
// Para solucionar isso, vamos utilizar o index!
// Com essa abordagem, conseguimos ampliar as fotos clicadas. No entanto, elas ainda 
// ficam centralizadas e 'quebram' o grid. Para consertar isso, precisamos construir um 'Modal'
// Explicação: Uma janela modal é um elemento de interface que aparece sobre 
// o conteúdo principal da página, exigindo a atenção ou ação do usuário 