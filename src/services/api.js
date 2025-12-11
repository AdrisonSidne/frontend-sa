// src/services/api.js (Versão Corrigida)

const BASE_URL = 'http://localhost:3000';

/**
 * Função utilitária para fazer requisições HTTP para a API.
 * @param {string} endpoint - O caminho da rota, ex: '/animais'
 * @param {string} method - O método HTTP, ex: 'GET', 'POST', 'PUT', 'DELETE'. Padrão é 'GET'.
 * @param {object} data - O corpo da requisição para POST/PUT (opcional)
 */
export const api = async (endpoint, method = 'GET', data = null) => {
    // 1. Configuração do Cabeçalho e Método
    const config = {
        method, // Corrigido: agora o método HTTP é passado corretamente
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // 2. Adiciona o corpo apenas para POST ou PUT
    if (data && (method === 'POST' || method === 'PUT')) {
        config.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, config);

        // 3. Trata a Resposta de Erro (HTTP Status 4xx ou 5xx)
        if (!response.ok) {
            let errorMessage = `Erro na requisição: Status ${response.status}`;

            // Tenta obter a mensagem de erro do JSON do backend
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const errorData = await response.json();
                errorMessage = errorData.mensagem || errorMessage;
            }

            throw new Error(errorMessage);
        }

        // 4. Trata o retorno (evita erro ao tentar ler JSON de resposta vazia)
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        } else {
            return {}; // Retorna objeto vazio para sucesso sem conteúdo
        }

    } catch (error) {
        console.error('Erro de API:', error.message);
        throw error;
    }
};
