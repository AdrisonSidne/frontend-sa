import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api'; 
//import { FaSave, FaArrowLeft } from 'react-icons/fa';
//FaTrash

const styles = {
    container: { padding: '30px', maxWidth: '800px', margin: '30px auto', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' },
    h1: { color: '#333', fontSize: '1.8em' },
    form: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' },
    formGroup: { display: 'flex', flexDirection: 'column' },
    label: { marginBottom: '5px', fontWeight: 'bold', color: '#555' },
    input: { padding: '10px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' },
    select: { padding: '10px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' },
    fullWidth: { gridColumn: '1 / -1' },
    sectionTitle: { gridColumn: '1 / -1', borderBottom: '1px solid #ddd', paddingBottom: '5px', marginBottom: '10px', marginTop: '15px', color: '#4a90e2' },
    buttonGroup: { gridColumn: '1 / -1', display: 'flex', gap: '15px', marginTop: '20px', justifyContent: 'flex-end' },
    btnPrimary: { padding: '10px 15px', backgroundColor: '#4a90e2', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
    btnBack: { padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
    mensagem: { padding: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '5px', marginBottom: '15px' },
    erro: { padding: '10px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '5px', marginBottom: '15px' }
};

function UserDetail() {
    const { id_usuario } = useParams();
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');

    // Estado inicial com todos os campos esperados (Baseado em Usuario.js, Contato.js, Endereco.js)
    const [formData, setFormData] = useState({
        nome_completo: '',
        cpf: '',
        status: '',
        // Contato
        email: '',
        tel_principal: '',
        tel_segundario: '',
        // Endereço
        rua: '',
        numero: '',
        bairro: '',
        cidade: '',
        estado: '',
        cep: '',
    });

    // 1. Fetch dos dados do usuário
    useEffect(() => {
        async function fetchUser() {
            try {
                // Rota que deve buscar Usuário com Contato e Endereço aninhados (include: [Contato, Endereco])
                const data = await api(`/admin/usuarios/${id_usuario}`); 
                
                // Mapear dados do backend para o estado do formulário
                setUserData(data);
                setFormData({
                    nome_completo: data.nome_completo || '',
                    cpf: data.cpf || '',
                    status: data.status || 'Ativo',
                    // Contato
                    email: data.Contato?.email || '',
                    tel_principal: data.Contato?.tel_principal || '',
                    tel_segundario: data.Contato?.tel_segundario || '',
                    // Endereço
                    rua: data.Endereço?.rua || '', // Atenção ao nome "Endereço"
                    numero: data.Endereço?.numero || '',
                    bairro: data.Endereço?.bairro || '',
                    cidade: data.Endereço?.cidade || '',
                    estado: data.Endereço?.estado || '',
                    cep: data.Endereço?.cep || '',
                });

            } catch (err) {
                setErro('Erro ao carregar os detalhes do usuário. Verifique a rota GET /admin/usuarios/:id.');
            } finally {
                setLoading(false);
            }
        }
        if (id_usuario) {
            fetchUser();
        }
    }, [id_usuario]);

    // 2. Manipulação de mudança no formulário
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Envio do formulário para atualização (PUT)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensagem('');
        setErro('');
        
        try {
            // PUT para a rota /admin/usuarios/:id
            const result = await api(`/admin/usuarios/${id_usuario}`, 'PUT', formData); 
            
            setMensagem('Dados do adotante atualizados com sucesso!');
            // Opcional: Atualizar userData com o retorno do backend
            setUserData(result.usuario); 

        } catch (err) {
            const errorMsg = err.response?.data?.mensagem || 'Falha na atualização. Verifique a rota PUT /admin/usuarios/:id.';
            setErro(errorMsg);
        }
    };

    if (loading) {
        return <div style={styles.container}>Carregando Detalhes do Usuário...</div>;
    }

    if (erro && !userData) {
        return <div style={{ ...styles.container, color: 'red' }}>Erro: {erro}</div>;
    }
    
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.h1}>Detalhes e Edição do Adotante (ID: {id_usuario})</h1>
                <button 
                    onClick={() => navigate('/admin/usuarios')} 
                    style={styles.btnBack}
                >
                    <FaArrowLeft /> Voltar para Lista
                </button>
            </div>
            
            {mensagem && <div style={styles.mensagem}>{mensagem}</div>}
            {erro && <div style={styles.erro}>Erro: {erro}</div>}
            
            <form onSubmit={handleSubmit} style={styles.form}>
                {/* DADOS PRINCIPAIS */}
                <h2 style={styles.sectionTitle}>Dados Pessoais</h2>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Nome Completo</label>
                    <input type="text" name="nome_completo" value={formData.nome_completo} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>CPF</label>
                    <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} style={styles.input} required disabled />
                </div>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Status do Adotante</label>
                    <select name="status" value={formData.status} onChange={handleChange} style={styles.select} required>
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                    </select>
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Data de Cadastro</label>
                    <input type="text" value={new Date(userData.dt_cadastro).toLocaleDateString()} style={styles.input} disabled />
                </div>

                {/* DADOS DE CONTATO */}
                <h2 style={styles.sectionTitle}>Contato</h2>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Email Principal</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Telefone Principal</label>
                    <input type="text" name="tel_principal" value={formData.tel_principal} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Telefone Secundário</label>
                    <input type="text" name="tel_segundario" value={formData.tel_segundario} onChange={handleChange} style={styles.input} />
                </div>

                {/* DADOS DE ENDEREÇO */}
                <h2 style={styles.sectionTitle}>Endereço</h2>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Rua</label>
                    <input type="text" name="rua" value={formData.rua} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Número</label>
                    <input type="text" name="numero" value={formData.numero} onChange={handleChange} style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Bairro</label>
                    <input type="text" name="bairro" value={formData.bairro} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Cidade</label>
                    <input type="text" name="cidade" value={formData.cidade} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Estado (UF)</label>
                    <input type="text" name="estado" maxLength="2" value={formData.estado} onChange={handleChange} style={styles.input} required />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>CEP</label>
                    <input type="text" name="cep" maxLength="8" value={formData.cep} onChange={handleChange} style={styles.input} required />
                </div>

                <div style={styles.buttonGroup}>
                    <button type="submit" style={styles.btnPrimary}>
                        <FaSave /> Salvar Alterações
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserDetail;