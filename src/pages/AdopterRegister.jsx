// src/pages/AdopterRegister.jsx
import React, { useState } from 'react';
import { api } from '../services/api'; 

function AdopterRegister() {
    const [formData, setFormData] = useState({
        nome: '',
        cpf: '',
        dt_cadastro: '',
        email: '',
        rua: '',
        numero: '',
        bairro: '',
        cidade: '',
        estado: '',
        cep: '',
        telefone: '',
    });

    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensagem('');
        setErro('');

        // Validação básica
        const { nome, cpf, dt_cadastro, email, rua, numero, bairro, cidade, estado, cep } = formData;
        if (!nome || !cpf || !dt_cadastro || !email || !rua || !numero || !bairro || !cidade || !estado || !cep) {
            setErro('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        try {
            const result = await api('/usuarios', 'POST', formData); 
            setMensagem(`Adotante ${result.nome || 'cadastrado'} registrado com sucesso!`);

            // Limpa o formulário após sucesso
            setFormData({
                nome: '',
                cpf: '',
                dt_cadastro: '',
                email: '',
                rua: '',
                numero: '',
                bairro: '',
                cidade: '',
                estado: '',
                cep: '',
                telefone: '',
            });

        } catch (err) {
            console.error('Erro ao cadastrar adotante:', err.message);
            setErro(err.message || 'Erro ao comunicar com o servidor.');
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h1>Cadastro de Potencial Adotante</h1>
            
            {mensagem && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensagem}</p>}
            {erro && <p style={{ color: 'red', fontWeight: 'bold' }}>Erro: {erro}</p>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                <label>Nome Completo *</label>
                <input type="text" name="nome" value={formData.nome} onChange={handleChange} required />

                <label>CPF *</label>
                <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} required />

                <label>Data de Cadastro *</label>
                <input type="date" name="dt_cadastro" value={formData.dt_cadastro} onChange={handleChange} required />

                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />

                <label>Rua *</label>
                <input type="text" name="rua" value={formData.rua} onChange={handleChange} required />

                <label>Número da Casa *</label>
                <input type="number" name="numero" value={formData.numero} onChange={handleChange} required />

                <label>Bairro *</label>
                <input type="text" name="bairro" value={formData.bairro} onChange={handleChange} required />

                <label>Cidade *</label>
                <input type="text" name="cidade" value={formData.cidade} onChange={handleChange} required />

                <label>Estado *</label>
                <input type="text" name="estado" value={formData.estado} onChange={handleChange} required />

                <label>CEP *</label>
                <input type="text" name="cep" value={formData.cep} onChange={handleChange} required />

                <label>Telefone</label>
                <input type="text" name="telefone" value={formData.telefone} onChange={handleChange} />

                <button type="submit" style={{ padding: '12px', marginTop: '20px', backgroundColor: '#4a90e2', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Registrar Adotante
                </button>
            </form>
        </div>
    );
}

export default AdopterRegister;
