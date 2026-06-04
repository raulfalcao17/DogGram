import { useState,useEffect} from 'react'
import Footer from './Footer' 
function GridFotos(){
    const [listaDeFotos, setListaDeFotos] = useState([]);
    useEffect(()=>{
        const fotosAdicionadas = JSON.parse(localStorage.getItem("listaFotos"))
        setListaDeFotos(fotosAdicionadas)
    },[])
    
    return(
             <div className="flex flex-row flex-wrap gap-2 w-1/2 mx-auto my-4">
            {/* A ideia é: cada vez que uma foto for selecionada,ela será renderizada no grid */}
            {(!listaDeFotos || listaDeFotos.length === 0) ? (
            <p className="mx-auto text-center text-gray-500 w-full">
             Nenhuma foto postada ainda. Seja o primeiro! 
                </p>
                ) : (
                    listaDeFotos.map((urlFoto, index) => {
                        return (
                            <img key={index} src={urlFoto} alt="dog" className="h-48 w-52 object-cover rounded-md"/>
                             );
                         })
                )} 
                 
            </div>
    )
    
}
export default GridFotos