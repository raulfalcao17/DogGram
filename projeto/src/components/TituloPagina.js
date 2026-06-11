function TituloPagina({titulo}){
    return (
        <div>
            <div className="relative w-full">
                <div className="absolute top-4 bg-yellow-300 w-6 h-6 pl-4"></div>
                <h1 className="absolute z-10 font-titulo text-5xl font-semibold mb-16 text-nowrap">{titulo}</h1>
            </div>
        </div>
    )
}
export default TituloPagina