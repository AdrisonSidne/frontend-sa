import React, { useState, useEffect } from 'react';
import { api } from '../services/api'; 

function UserList() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        async function fetchUsuarios() {
            try {
                // Rota que deve ser implementada no seu Backend: GET /admin/usuarios
                const data = await api('/admin/usuarios'); 
                setUsuarios(data);
            } catch (err) {
                console.error("Erro ao buscar usuários:", err);
                setErro(err.message || "Não foi possível carregar a lista de usuários.");
            } finally {
                setLoading(false);
            }
        }
        fetchUsuarios();
    }, []);
 
    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando Usuários...</div>;
    }
    
    if (erro) {
        return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>Erro: {erro}</div>;
    }
    
    if (usuarios.length === 0) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Nenhum adotante cadastrado no momento.</div>;
    }

    return (
        <div style={styles.container}>
            <h1>Lista de Adotantes Cadastrados</h1>
            <p>Total de usuários: **{usuarios.length}**</p>
            
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>ID</th>
                        <th style={styles.th}>Nome</th>
                        <th style={styles.th}>CPF</th>
                        <th style={styles.th}>Email</th>
                        <th style={styles.th}>Telefone</th>
                        <th style={styles.th}>Cidade/Estado</th>
                        <th style={styles.th}>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {/* OBS: O backend deve retornar os dados de Contato e Endereco do usuário (via 'include' do Sequelize) */}
                    {usuarios.map((user) => (
                        <tr key={user.id_usuario}>
                            <td style={styles.td}>{user.id_usuario}</td>
                            <td style={styles.td}>{user.nome}</td>
                            <td style={styles.td}>{user.cpf}</td>
                            {/* Assumindo que o Contato e Endereco vêm aninhados, como no seu modelo */}
                            <td style={styles.td}>{user.Contato?.email || 'N/A'}</td> 
                            <td style={styles.td}>{user.Contato?.tel_principal || 'N/A'}</td>
                            <td style={styles.td}>
                                {user.Endereço?.cidade || 'N/A'} / {user.Endereço?.estado || 'N/A'}
                            </td>
                            <td style={styles.tdAcoes}>
                                {/* Link para uma futura tela de detalhes do usuário */}
                                <button style={styles.btnDetalhes}>Ver Detalhes</button> 
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

// Estilos básicos (Você pode reutilizar os estilos de AdoptionRequestsList.jsx ou ajustar)
const styles = {
    container: { padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { border: '1px solid #ddd', padding: '12px', backgroundColor: '#f2f2f2', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '10px', textAlign: 'left' },
    tdAcoes: { border: '1px solid #ddd', padding: '10px', textAlign: 'center' },
    btnDetalhes: { padding: '8px 12px', backgroundColor: '#4a90e2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default UserList;


