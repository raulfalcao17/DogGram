import { useState,useEffect} from 'react'
function GridFotos(){
    const [link,setLink] =useState("")
    useEffect(()=>{
        const linkNovaImagem= localStorage.getItem("linkFoto")
        if(linkNovaImagem){
            setLink(linkNovaImagem)
            
        }
    },[])
    
    return(
        <>
            <div className="grid grid-cols-3 gap-2 w-3/4 mx-auto mt-4">
            {/* A ideia é: cada vez que uma foto for selecionada,ela será renderizada no grid */}
            { link.length!==0 &&(
            <img src={link} className="w-full h-auto rounded" alt="fotos"></img>
            )}
            </div>
        </>
    )
}
export default GridFotos