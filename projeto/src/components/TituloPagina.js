function TituloPagina({titulo,isNome}){
    return (
        <div>
            <div className="relative w-full">
                <div className="absolute top-4 bg-yellow-300 w-6 h-6 pl-4"></div>
                <h1 className={`relative z-10 font-titulo font-semibold leading-tight
                 ${isNome ? 'text-wrap text-4xl' : 'text-nowrap text-5xl'}`}>{titulo}</h1>
                 {/* Colocamos 'relative' no h1 para que a flutuação dele funcione da forma com queremos.
                 Caso não colocássemos 'relative' o quadradinho ficaria em cima do nome*/}
            </div>
        </div>
    )
}
export default TituloPagina