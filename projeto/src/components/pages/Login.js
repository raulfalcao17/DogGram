import { Link } from 'react-router-dom';
import Form from '../Form';
import Footer from '../Footer'
import Logo from '../Logo'
function Login({name,password}){
    return(
        <div className="h-auto">
            <div className='my-4 flex justify-center'>
            <Logo tamanhoLogo="pequeno"/>
            </div>
            <div className="border-2 border-gray-200 h-0.5"></div>
            <div className="flex flex-row">
                <img src= 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=500&auto=format&fit=crop&q=60'
                alt="Cachorro resenha"
                className="w-1/2 object-cover"></img>
                <div className="flex flex-col pl-8 pt-16 flex ">
                    <Form tituloForm="Login" botaoForm="Entrar"/>
                    <h2 className="font-titulo text-2xl font-bold mt-12">Cadastre-se</h2>
                    <div className="border-2 border-gray-200 h-0.5 w-8"></div>
                    <p>Ainda não possui conta? Cadastre-se no site.</p>
                    <Link to="/Cadastro"
                    className="bg-yellow-300 font-bold 
                    text-yellow-700 hover:text-yellow-800 w-24 mt-4 p-3 rounded-md text-center mb-4"
                    >Cadastrar</Link>
                </div>
            </div>

            <Footer/>
        </div>
    )
}
export default Login 