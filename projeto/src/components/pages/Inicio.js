import Feed from '../Feed';
import Icone from '../Icone';
import fotoDoUsuario from '../do-utilizador.png';
import Logo from '../Logo';
import Login from './Login'
function Inicio(){
    return(
        <div>
            <header className='my-4 flex justify-around'>
                <Logo/>
                <div className="flex flex-row items-center gap-2">
                <p>Faça seu login</p>
                <Icone fotoIcone={fotoDoUsuario} alt="perfil" paraOndeIr="/Login"/>
                </div>
            </header>
            <div className="border-2 border-gray-200 h-0.5"></div>
            <Feed/>

        </div>
    )
}
export default Inicio