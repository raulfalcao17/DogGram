import { useState,useEffect} from 'react'
import Footer from './Footer' 
import Comments from "./Comments"
function GridFotos({fotos}){
    //Com a mudança na forma como as fotos que o usuario coloca são adicionadas,
    // alteramos a forma como visualizamos as fotos adicionadas
    const [fotoSelecionada, setFotoSelecionada] = useState(null);
    const [listaFotos, setListaFotos] = useState([]);
    function abrirFoto(foto) {
        setFotoSelecionada(foto);
    }
    function fecharModal() {
        setFotoSelecionada(null);
    }
    useEffect(() => {
        setListaFotos(fotos);
    }, [])
    function adicionarComentario(idFoto, novoComentario) {
    const usuarioLogado = localStorage.getItem("nome")
    // Para diferenciar comentários "nativos" do que são adicionados pelo usuário,é
    // conveniente estrutura um comentário como um objeto com autor e texto 
    const estruturaDoComentario = {
        autor: usuarioLogado,
        texto: novoComentario
    };
    const listaCompleta = JSON.parse(localStorage.getItem("listaFotos")) || [];
    // injeta o objeto do comentário na foto certa
    const listaAtualizada = listaCompleta.map(foto => {
        if (foto.id === idFoto) {
            return {
                ...foto,
                coments: [...(foto.coments || []), estruturaDoComentario] 
            };
        }
        return foto;
    });
    localStorage.setItem("listaFotos", JSON.stringify(listaAtualizada));
    
    // Atualiza o estado da foto aberta para renderizar na hora
    setFotoSelecionada(prev => ({
        ...prev,
        coments: [...(prev.coments || []), estruturaDoComentario]
    }));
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
                            
                            <img 
                            key={foto.id || index}
                            src={foto.src} 
                            alt={foto.title} 
                            className="h-48 w-52 rounded-md object-cover cursor-pointer 
                            hover:opacity-90" 
                            // Passamos o index e a url para a função de clique
                            onClick={() => abrirFoto(foto)}
                             />
                        );
                    })
                )}
                {/* 1.MODAL PARA FOTO AMPLIADA */}
            </div>
            { fotoSelecionada !==null &&(
                <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4" 
                onClick={fecharModal}>
                    <div className=" flex flex-row relative w-3/4 h-[90vh] rounded-lg"
                        onClick={(e) => e.stopPropagation()}>
                    <img 
                        src={fotoSelecionada.src} 
                        alt={fotoSelecionada.title} 
                        className="w-4/6 object-cover h-auto h-[85vh] rounded-md"/>
                    <Comments foto={fotoSelecionada} 
                    onAdicionarComentario={adicionarComentario}/>
                    
                    <button className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold"
                            onClick={fecharModal}>✕</button> 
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