import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

function SolicitacaoAdocao() {
    // Captura o id_animal da URL (definido no App.jsx como /solicitar-adocao/:id_animal)
    const { id_animal } = useParams(); 
    const navigate = useNavigate();

    const [animal, setAnimal] = useState(null);
    const [emailUsuario, setEmailUsuario] = useState('');
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');

    useEffect(() => {
        async function fetchAnimal() {
            try {
                // Tenta buscar os dados do animal para exibir na tela
                const data = await api(`/animais/${id_animal}`);
                setAnimal(data);
            } catch (err) {
                setErro('Animal não encontrado ou erro ao carregar dados.');
            } finally {
                setLoading(false);
            }
        }
        if (id_animal) {
            fetchAnimal();
        } else {
            setErro('ID do animal não fornecido na URL.');
            setLoading(false);
        }
    }, [id_animal]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        setMensagem('');

        if (!emailUsuario) {
            setErro('Por favor, digite seu email de cadastro.');
            return;
        }

        try {
            // 1. **Buscar o ID do Usuário pelo Email** (Endpoint que você deve criar no Backend, ex: GET /usuarios/por-email/:email)
            
            // Para simplificar agora, vamos simular que o email é o ID (ou que o Controller do Backend fará a busca):
            const payload = {
                id_animal: parseInt(id_animal),
                email_usuario: emailUsuario, // O Controller do Backend deve buscar o ID pelo email
                status_solicitacao: 'Pendente',
                observacoes: 'Solicitação inicial pelo site.'
            };
            
            // 2. **Enviar a Solicitação de Adoção**
            // Rota: POST /adocao
            const result = await api('/adocao', 'POST', payload);
            
            setMensagem(`Solicitação de Adoção para ${animal.nome} enviada com sucesso! Código: ${result.id_historico}.`);
            
            // Limpar formulário e redirecionar após 3 segundos
            setTimeout(() => {
                navigate('/animais');
            }, 3000);

        } catch (err) {
            console.error('Erro ao solicitar adoção:', err.message);
            setErro(err.message || 'Erro ao comunicar com o servidor. Verifique se seu email está cadastrado.');
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando animal...</div>;
    }

    if (erro && !animal) {
        return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>Erro Fatal: {erro}</div>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h1>Solicitar Adoção para {animal?.nome || 'Animal'}</h1>
            <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                <p>🐾 Você está solicitando a adoção do(a) **{animal.nome}** (Espécie: {animal.espesci}, Porte: {animal.porte}).</p>
                <p>É necessário que você já tenha feito seu **Cadastro de Adotante** (Nome, Email, Telefone).</p>
            </div>
            
            {mensagem && <div style={{ color: 'green', fontWeight: 'bold', marginBottom: '15px' }}>{mensagem}</div>}
            {erro && <div style={{ color: 'red', fontWeight: 'bold', marginBottom: '15px' }}>Erro: {erro}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                <label>Seu Email de Cadastro *</label>
                <input 
                    type="email" 
                    value={emailUsuario} 
                    onChange={(e) => setEmailUsuario(e.target.value)} 
                    style={{ padding: '10px', border: '1px solid #ccc' }} 
                    required 
                    placeholder="Seu email usado no Cadastro de Adotante"
                />

                <button 
                    type="submit" 
                    style={{ padding: '12px', marginTop: '20px', backgroundColor: '#4a90e2', color: 'white', border: 'none', cursor: 'pointer' }}
                    disabled={mensagem !== ''}
                >
                    Confirmar Solicitação de Adoção
                </button>
            </form>
        </div>
    );
}

export default SolicitacaoAdocao;