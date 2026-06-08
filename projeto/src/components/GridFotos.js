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
             <div className="flex flex-row flex-wrap gap-2 w-1/2 mx-auto my-4">
            {/* A ideia é: cada vez que uma foto for selecionada,ela será renderizada no grid */}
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
                            className={`object-cover ${
                                estaExpandida ? 'h-screen w-full m-auto z-10' : 'h-48 w-52 rounded-md cursor-pointer'
                            }`} 
                            // Passamos o index e a url para a função de clique
                            onClick={() => verFoto(index, urlFoto)}
                             />
                        );
                    })
                )}
            </div>
    )
    
}
export default GridFotos
// Inicialmente, na primeira tentativa de implementar a ampliação de fotos 
// a função 'verFoto' alterava só o booleano 'clicada', o que fazia com que
// todo o grid fosse ampliado quando clicávamos em qualquer uma das fotos. 
// Para solucionar isso, vamos utilizar o index! 