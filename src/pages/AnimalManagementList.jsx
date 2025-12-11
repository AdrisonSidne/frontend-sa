import { api } from '../services/api'; // Sua função utilitária para chamadas API
import { Link } from 'react-router-dom';

// Componente para listar e gerenciar animais (Admin)
function AnimalManagementList() {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState('');

    // --- 1. Função para Buscar os Animais ---
    const fetchAnimals = async () => {
        setLoading(true);
        setError(null);
        setMessage('');
        try {
            // Busca todos os animais da rota /animais (implementada no backend)
            const data = await api('/animais'); 
            setAnimals(data);
        } catch (err) {
            console.error("Erro ao buscar animais:", err);
            setError(err.message || "Não foi possível carregar a lista de animais.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnimals();
    }, []);

    // --- 2. Função para Excluir um Animal ---
    const handleDelete = async (id_animal, nome_animal) => {
        if (!window.confirm(`Tem certeza que deseja EXCLUIR o animal: ${nome_animal}? Esta ação é irreversível!`)) {
            return;
        }

        try {
            // Chama a API com DELETE para a rota /animais/:id_animal
            await api(`/animais/${id_animal}`, 'DELETE');
            
            setMessage(`Animal "${nome_animal}" excluído com sucesso!`);
            
            // Remove o animal da lista localmente
            setAnimals(prev => prev.filter(animal => animal.id_animal !== id_animal));

        } catch (err) {
            console.error("Erro ao excluir animal:", err);
            setError(`Erro ao excluir o animal ${nome_animal}.`);
        }
    };

    // --- Renderização de Status ---
    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando Animais...</div>;
    }
    
    // Seu backend parece ter um controller animaisController.js que implementa GET /animais
    
    // Se você não tiver a função calculateAge, remova as chamadas a ela ou implemente-a
    const calculateAge = (dateString) => {
        if (!dateString) return 'N/A';
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const month = today.getMonth() - birthDate.getMonth();
        if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };


    return (
        <div style={styles.container}>
            <h1>📋 Gerenciamento de Animais</h1>
            {message && <div style={styles.mensagemSucesso}>{message}</div>}
            {error && <div style={styles.mensagemErro}>Erro: {error}</div>}
            
            {animals.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px', border: '1px solid #ccc', borderRadius: '4px' }}>
                    Nenhum animal cadastrado no momento.
                </div>
            ) : (
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Nome</th>
                            <th style={styles.th}>Espécie</th>
                            <th style={styles.th}>Raça</th>
                            <th style={styles.th}>Porte</th>
                            <th style={styles.th}>Idade</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {animals.map((animal) => (
                            <tr key={animal.id_animal}>
                                <td style={styles.td}>{animal.id_animal}</td>
                                <td style={styles.td}>{animal.nome}</td>
                                <td style={styles.td}>{animal.espesci}</td>
                                <td style={styles.td}>{animal.raca || 'N/A'}</td>
                                <td style={styles.td}>{animal.porte}</td>
                                <td style={styles.td}>{calculateAge(animal.dt_nascimento)} anos</td>
                                <td style={styles.td}>
                                    <span style={{ color: animal.status_adocao === 'Disponível' ? 'green' : 'orange', fontWeight: 'bold' }}>
                                        {animal.status_adocao}
                                    </span>
                                </td>
                                <td style={styles.tdAcoes}>
                                    {/* Link para a rota de Edição (Você precisará criar o componente de edição!) */}
                                    <Link to={`/admin/animais/editar/${animal.id_animal}`}>
                                        <button style={styles.btnEditar}>Editar</button>
                                    </Link>
                                    {/* Botão de Excluir */}
                                    <button 
                                        onClick={() => handleDelete(animal.id_animal, animal.nome)}
                                        style={styles.btnExcluir}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

// Estilos básicos (Ajuste para o seu CSS global)
const styles = {
    container: { padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { border: '1px solid #ddd', padding: '12px', backgroundColor: '#f2f2f2', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '10px', textAlign: 'left' },
    tdAcoes: { border: '1px solid #ddd', padding: '10px', textAlign: 'center', display: 'flex', gap: '5px', justifyContent: 'center' },
    btnEditar: { padding: '8px 12px', backgroundColor: '#4a90e2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', flexGrow: 1 },
    btnExcluir: { padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', flexGrow: 1, marginLeft: '5px' },
    mensagemSucesso: { backgroundColor: '#d4edda', color: '#155724', padding: '10px', borderRadius: '4px', marginBottom: '15px' },
    mensagemErro: { backgroundColor: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '4px', marginBottom: '15px' },
};

export default AnimalManagementList;