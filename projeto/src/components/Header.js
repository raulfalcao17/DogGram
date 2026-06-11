import Logo from './Logo';
import Icone from './Icone';
import fotoDoUsuario from './do-utilizador.png';

function Header({nomeUsuario,paraOndeIr}){
    return(
        <>
        <header className='my-4 flex justify-around '>
            <Logo />
            <div className="flex flex-row items-center gap-2">
                <p className="text-black">{nomeUsuario}</p>
                <Icone fotoIcone={fotoDoUsuario} alt="perfil" paraOndeIr={paraOndeIr}/>
            </div>
            </header>
        </>
    )
}
export default Header