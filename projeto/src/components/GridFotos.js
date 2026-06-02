import { useState,useEffect} from 'react'
function GridFotos(){
    const [listaDeFotos, setListaDeFotos] = useState([]);
    useEffect(()=>{
        const fotosAdicionadas = JSON.parse(localStorage.getItem("listaFotos"))
        setListaDeFotos(fotosAdicionadas)
    },[])
    
    return(
             <div className="grid grid-cols-3 gap-2 w-3/4 mx-auto mt-4">
            {/* A ideia é: cada vez que uma foto for selecionada,ela será renderizada no grid */}
            {(!listaDeFotos || listaDeFotos.length === 0) ? (
            <p className="col-span-3 text-center text-gray-500">
             Nenhuma foto postada ainda. Seja o primeiro! 
                </p>
                ) : (
                    listaDeFotos.map((urlFoto, index) => (
                    <img key={index} src={urlFoto} alt="dog" className="w-full h-40 object-cover rounded-md" />
                    ))
                )}
            </div>
    )
    
}
export default GridFotos