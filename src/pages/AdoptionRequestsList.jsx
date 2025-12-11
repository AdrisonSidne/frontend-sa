import React, { useState, useEffect } from 'react';
import { api } from '../services/api'; // Certifique-se que o caminho para sua API está correto

function AdoptionRequestsList() {
    const [solicitacoes, setSolicitacoes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');

    // Função para buscar os dados no Backend (GET /adocao)
    const fetchSolicitacoes = async () => {
        setLoading(true);
        setErro('');
        try {
            // A rota GET /adocao agora retorna apenas as solicitações 'Pendente'
            const data = await api('/adocao');
            
            if (data.mensagem && data.mensagem.includes("Nenhuma")) {
                setSolicitacoes([]);
            } else {
                setSolicitacoes(data);
            }
        } catch (err) {
            setErro('Erro ao carregar solicitações. Verifique a conexão com o Backend.');
            setSolicitacoes([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSolicitacoes();
    }, []);

    // Função para Aprovar ou Rejeitar (PUT /adocao/:id/aprovar ou /rejeitar)
    const handleAction = async (id_historico, acao) => {
        setMensagem('');
        setErro('');
        
        const confirmacao = window.confirm(`Tem certeza que deseja ${acao.toLowerCase()} a solicitação ID ${id_historico}?`);
        
        if (confirmacao) {
            try {
                // OBS: No seu Backend, 'id_adm_aprovador' é esperado no req.body. 
                // Para este placeholder, vamos simular o ID 1, mas idealmente viria do Login.
                const id_adm_aprovador = 1; 
                
                const endpoint = `/adocao/${id_historico}/${acao.toLowerCase()}`;
                
                await api(endpoint, 'PUT', { id_adm_aprovador: id_adm_aprovador }); 
                
                setMensagem(`Solicitação ID ${id_historico} ${acao.toLowerCase()}da com sucesso!`);
                // Recarrega a lista para remover a solicitação processada
                fetchSolicitacoes(); 
            } catch (err) {
                const erroMsg = err.response?.data?.mensagem || `Falha ao ${acao.toLowerCase()} a solicitação.`;
                setErro(erroMsg);
                console.error(err);
            }
        }
    };

    if (loading) {
        return <div style={styles.container}>Carregando solicitações...</div>;
    }

    return (
        <div style={styles.container}>
            <h1>📋 Gerenciamento de Solicitações de Adoção</h1>
            
            {mensagem && <div style={styles.mensagemSucesso}>{mensagem}</div>}
            {erro && <div style={styles.mensagemErro}>Erro: {erro}</div>}
            
            {solicitacoes.length === 0 ? (
                <p>✅ Nenhuma solicitação de adoção pendente no momento.</p>
            ) : (
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID Histórico</th>
                            <th style={styles.th}>Animal</th>
                            <th style={styles.th}>Espécie</th>
                            <th style={styles.th}>Adotante</th>
                            <th style={styles.th}>Contato (Email/Tel)</th>
                            <th style={styles.th}>Data Solicitação</th>
                            <th style={styles.th}>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {solicitacoes.map((s) => (
                            <tr key={s.id_historico}>
                                <td style={styles.td}>{s.id_historico}</td>
                                <td style={styles.td}>{s.Animai?.nome || 'N/A'}</td>
                                <td style={styles.td}>{s.Animai?.espesci || 'N/A'}</td>
                                {/* Ajustado para a estrutura do seu modelo Usuario/Contato */}
                                <td style={styles.td}>{s.Usuario?.nome_completo || 'N/A'}</td>
                                <td style={styles.td}>
                                    {s.Usuario?.Contato?.email || 'N/A'}
                                    <br/>
                                    {s.Usuario?.Contato?.tel_principal || 'N/A'}
                                </td>
                                <td style={styles.td}>{new Date(s.dt_adocao).toLocaleDateString('pt-BR')}</td>
                                <td style={styles.tdAcoes}>
                                    <button 
                                        onClick={() => handleAction(s.id_historico, 'Aprovar')} 
                                        style={styles.btnAprovar}
                                    >
                                        Aprovar
                                    </button>
                                    <button 
                                        onClick={() => handleAction(s.id_historico, 'Rejeitar')} 
                                        style={styles.btnRejeitar}
                                    >
                                        Rejeitar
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
    container: { padding: '20px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center', fontFamily: 'Arial, sans-serif' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { border: '1px solid #ddd', padding: '12px', backgroundColor: '#f2f2f2', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '10px', textAlign: 'left' },
    tdAcoes: { border: '1px solid #ddd', padding: '10px', textAlign: 'center', display: 'flex', gap: '5px', justifyContent: 'center' },
    btnAprovar: { padding: '8px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', flexGrow: 1 },
    btnRejeitar: { padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', flexGrow: 1 },
    mensagemSucesso: { backgroundColor: '#d4edda', color: '#155724', padding: '10px', borderRadius: '4px', marginBottom: '20px', border: '1px solid #c3e6cb' },
    mensagemErro: { backgroundColor: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '4px', marginBottom: '20px', border: '1px solid #f5c6cb' }
};

export default AdoptionRequestsList;