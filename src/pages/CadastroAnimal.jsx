// src/pages/CadastroAnimal.jsx

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';

const CadastroAnimal = () => {
  const [formData, setFormData] = useState({
    nome: '',
    espesci: '',
    raca: '',
    cor: '',
    dt_nascimento: '',
    sexo: '',
    porte: '',
  });

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const { id_animal } = useParams();
  const isEditMode = !!id_animal;

  // Buscar dados do animal se estiver no modo edição
  useEffect(() => {
    if (isEditMode) {
      const fetchAnimalData = async () => {
        try {
          const data = await api(`/animais/${id_animal}`);
          setFormData({
            nome: data.nome || '',
            espesci: data.espesci || '',
            raca: data.raca || '',
            cor: data.cor || '',
            dt_nascimento: data.dt_nascimento ? data.dt_nascimento.split('T')[0] : '',
            sexo: data.sexo || '',
            porte: data.porte || '',
          });
        } catch (err) {
          setErro('Erro ao carregar dados do animal para edição.');
        }
      };
      fetchAnimalData();
    }
  }, [id_animal, isEditMode]);

  // Handle change nos inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Submit do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem('');
    setErro('');

    // Validação básica
    if (!formData.nome || !formData.espesci || !formData.sexo || !formData.porte) {
      setErro('Por favor, preencha todos os campos obrigatórios (Nome, Espécie, Sexo, Porte).');
      return;
    }

    try {
      const endpoint = isEditMode ? `/animais/${id_animal}` : '/animais';
      const method = isEditMode ? 'PUT' : 'POST';

      const data = await api(endpoint, method, formData);
      setMensagem(data.mensagem || (isEditMode ? 'Animal atualizado com sucesso!' : 'Animal cadastrado com sucesso!'));

      // Limpa formulário após cadastro, mas não limpa no modo edição
      if (!isEditMode) {
        setFormData({
          nome: '',
          espesci: '',
          raca: '',
          cor: '',
          dt_nascimento: '',
          sexo: '',
          porte: '',
        });
      }
    } catch (err) {
      setErro(err.message || 'Erro ao comunicar com o servidor.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>{isEditMode ? 'Editar Animal' : 'Cadastro de Novo Animal'}</h1>

      {mensagem && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensagem}</p>}
      {erro && <p style={{ color: 'red', fontWeight: 'bold' }}>Erro: {erro}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <label>Nome do Animal *</label>
        <input type="text" name="nome" value={formData.nome} onChange={handleChange} required />

        <label>Espécie *</label>
        <input type="text" name="espesci" value={formData.espesci} onChange={handleChange} required />

        <label>Raça</label>
        <input type="text" name="raca" value={formData.raca} onChange={handleChange} />

        <label>Cor</label>
        <input type="text" name="cor" value={formData.cor} onChange={handleChange} />

        <label>Data de Nascimento</label>
        <input type="date" name="dt_nascimento" value={formData.dt_nascimento} onChange={handleChange} />

        <label>Sexo *</label>
        <select name="sexo" value={formData.sexo} onChange={handleChange} required>
          <option value="">Selecione</option>
          <option value="M">Macho</option>
          <option value="F">Fêmea</option>
        </select>

        <label>Porte *</label>
        <select name="porte" value={formData.porte} onChange={handleChange} required>
          <option value="">Selecione</option>
          <option value="Pequeno">Pequeno</option>
          <option value="Médio">Médio</option>
          <option value="Grande">Grande</option>
        </select>

        <button
          type="submit"
          style={{
            padding: '10px',
            marginTop: '20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {isEditMode ? 'Atualizar Animal' : 'Cadastrar Animal'}
        </button>
      </form>
    </div>
  );
};

export default CadastroAnimal;
