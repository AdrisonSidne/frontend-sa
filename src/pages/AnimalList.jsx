import React, { useState, useEffect } from 'react';
import { api } from '../services/api'; 
import { Link } from 'react-router-dom';

function AnimalList() {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAnimals() {
            try {
                // Chama a API com GET (padrão) para a rota /animais
                // Seu arquivo routex.js mostra: router.get("/animais", listarAnimais);
                const data = await api('/animais'); 
                setAnimals(data);
            } catch (err) {
                console.error("Erro ao buscar animais:", err);
                setError(err.message || "Não foi possível carregar a lista de animais. Verifique o servidor.");
            } finally {
                setLoading(false);
            }
        }
        fetchAnimals();
    }, []);

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando Animais...</div>;
    }
    
    if (error) {
        return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>Erro: {error}</div>;
    }
    
    if (animals.length === 0) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Nenhum animal disponível no momento.</div>;
    }
    // Função simples para calcular idade aproximada
    const calculateAge = (dateOfBirth) => {
        if (!dateOfBirth) return 'N/I';
        const birthDate = new Date(dateOfBirth);
        const diff_ms = Date.now() - birthDate.getTime();
        const age_dt = new Date(diff_ms); 
        return age_dt.getUTCFullYear() - 1970;
// Math.abs(age_dt.getUTCFullYear() - 1970)
    }

    return (
        <div>
            <h1>Animais Disponíveis para Adoção</h1>
            <p>Total de animais disponíveis: **{animals.length}**</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
                {animals.map((animal) => (
                    // Card simples (usando inline styles para ser rápido e funcional)
                    <div key={animal.id_animal} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '300px', backgroundColor: '#f9f9f9' }}>
                        <h3>{animal.nome}</h3>
                        <p><strong>Espécie:</strong> {animal.espesci}</p>
                        <p><strong>Raça:</strong> {animal.raca || 'Não informada'}</p>
                        <p><strong>Idade:</strong> {calculateAge(animal.dt_nascimento)} anos</p>
                        <p><strong>Porte:</strong> {animal.porte}</p>
                        <p><strong>Status:</strong> <span style={{ color: animal.status_adocao === 'Disponível' ? 'green' : 'orange' }}>{animal.status_adocao}</span></p>
                        <Link to={`/solicitar-adocao/${animal.id_animal}`}>
                            <button style={{ marginTop: '10px', padding: '8px 15px', backgroundColor: '#4a90e2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Adotar
                            </button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AnimalList;