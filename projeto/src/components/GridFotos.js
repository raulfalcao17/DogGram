import { useState,useEffect} from 'react'
import Footer from './Footer' 
function GridFotos(){
    const [listaDeFotos, setListaDeFotos] = useState([]); // Variável que iremos manipular nesa página
    // primeira tentative: const [clicada,setClicada] = useState(false); (booleano que diz se a foto está ampliada ou não)
    const [fotoClicadaIndex, setFotoClicadaIndex] = useState(null) // Segunda tentativa de implementar a ampliação de foto 
    const [fundoOpaco,setFundoOpaco] = useState(false); 
    const [fotoAtual,setFotoAtual] = useState(""); // Variável que diz pro programa a foto que está sendo vista (ampliada)
    useEffect(()=>{
        const fotosAdicionadas = JSON.parse(localStorage.getItem("listaFotos"))
        setListaDeFotos(fotosAdicionadas)
    },[])
    function verFoto(index,urlFoto){
        const jaEstaAberta = (fotoClicadaIndex === index); 
        const novoIndex = jaEstaAberta ? null : index; 
        // Verifica se já está aberta. Se estiver, novo index recebe 'null'. Caso contrário, novo index recebe 'index' passado como parâmetro
        setFotoClicadaIndex(novoIndex);
        setFundoOpaco(!jaEstaAberta);
        localStorage.setItem("fundoOpaco", !jaEstaAberta); // variavel que irá fazer a comunicação entre 'Account' e 'GridFotos'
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
            {(!listaDeFotos || listaDeFotos.length === 0) ? (
            <p className="mx-auto text-center text-gray-500 w-full">
             Nenhuma foto postada ainda. Seja o primeiro! 
                </p>
                ) : (
                    listaDeFotos.map((urlFoto, index) => {
                        const estaExpandida = (fotoClicadaIndex === index);
                        return (
                            <img 
                            key={index} 
                            src={urlFoto} 
                            alt="dog" 
                            // O ternário agora olha para o boolean individual "estaExpandida"
                            className="h-48 w-52 rounded-md object-cover cursor-pointer hover:opacity-90 transition-all" 
                            // Passamos o index e a url para a função de clique
                            onClick={() => verFoto(index, urlFoto)}
                             />
                        );
                    })
                )}
                {/* 1.MODAL PARA FOTO AMPLIADA */}
            </div>
            { fotoClicadaIndex !==null &&(
                <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4" 
                onClick={() => verFoto(fotoClicadaIndex, "")}>
                    <div className="max-w-4xl max-h-[90vh] rounded-lg"
                        onClick={(e) => e.stopPropagation()}>
                    <img 
                        src={fotoAtual} 
                        alt="Dog expandido" 
                        className="w-full h-auto max-h-[85vh] rounded-md"/>
                    <button className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors font-bold cursor-pointer"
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