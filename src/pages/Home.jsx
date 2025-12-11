import { Link } from 'react-router-dom';

function Home() {
    return (
        <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <h1>🐾 Bem-vindo ao Gerenciador de Adoção!</h1>
            <p style={{ margin: '20px 0 40px', fontSize: '1.1em' }}>
                Use o menu superior para navegar entre as funções de listagem e cadastro.
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                <Link to="/animais">
                    <button style={{ padding: '10px 20px', backgroundColor: '#50e3c2', color: '#333', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                        Ver Animais Disponíveis
                    </button>
                </Link>
                <Link to="/cadastro-animal">
                    <button style={{ padding: '10px 20px', backgroundColor: '#4a90e2', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                        Cadastrar Novo Animal
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default Home;