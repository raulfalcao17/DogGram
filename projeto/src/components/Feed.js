import React, { useState, useEffect } from 'react';
function Feed(){
    const[fotosFeed,setFotosFeed]=useState([])
   // useEffect(()=>{
        //Por algum motivo, o fetch dá err, mesmo depois de todas as medidas tomadas
    //    fetch('/json/api/photo/?_page=1&_total=6&_user=0').then((resposta)=>resposta.json()).then((data)=>setFotosFeed(data))
    //},[])
    return(
       <div className="flex flex-row flex-wrap gap-2 w-1/2 mx-auto my-4">
        {fotosFeed.map((foto) => {
            return (
        <div key={foto.id}>
        <img src={foto.src} alt={foto.title} />
        </div>
  );
})}
    </div>


    )
}
export default Feed; 