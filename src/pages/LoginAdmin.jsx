import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api'; // Assuma que você tem uma função utilitária para fetch

function LoginAdmin() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');

        try {
            const response = await api('/login', 'POST', { email, senha });
            
            // Armazenar o token no localStorage ou em um contexto de estado global
            localStorage.setItem('adminToken', response.token);
            localStorage.setItem('adminInfo', JSON.stringify(response.admin));

            // Redirecionar para uma rota de admin, por exemplo, a lista de solicitações
            navigate('/admin/solicitacoes'); 

        } catch (err) {
            const erroMsg = err.mensagem || 'Falha na conexão ou credenciais inválidas.';
            setErro(erroMsg);
        }
    };

    return (
        <div style={styles.container}>
            <h1>🔒 Login do Administrador</h1>
            {erro && <div style={styles.mensagemErro}>{erro}</div>}
            
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formGroup}>
                    <label htmlFor="email" style={styles.label}>Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                <div style={styles.formGroup}>
                    <label htmlFor="senha" style={styles.label}>Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                <button type="submit" style={styles.button}>Entrar</button>
            </form>
        </div>
    );
}

// Estilos básicos
const styles = {
    container: { padding: '20px', maxWidth: '400px', margin: '50px auto', textAlign: 'center', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    formGroup: { textAlign: 'left' },
    label: { display: 'block', marginBottom: '5px', fontWeight: 'bold' },
    input: { width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ddd', borderRadius: '4px' },
    button: { padding: '10px 15px', backgroundColor: '#5cb85c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' },
    mensagemErro: { backgroundColor: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '4px', marginBottom: '20px', border: '1px solid #f5c6cb' }
};

export default LoginAdmin;