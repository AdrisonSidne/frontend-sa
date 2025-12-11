
 import React from 'react';
import { Routes, Route } from 'react-router-dom';
// Componentes de Layout e Páginas
import AdopterRegister from './pages/AdopterRegister';
import AdoptionRequestsList from './pages/AdoptionRequestsList';
import AnimalList from './pages/AnimalList'; 
import CadastroAnimal from './pages/CadastroAnimal'; 
import Header from './components/Header'; 
import Home from './pages/Home';
import SolicitacaoAdocao from './pages/SolicitacaoAdocao';
import UserDetail from './pages/UsuarioDetales';
import UsuarioList from './pages/UsuarioList';
import AnimalManagementList from './pages/AnimalManagementList';



function App() {
  // A div externa é necessária para aplicar estilos de layout, se houver
  return (
    // <BrowserRouter> deve estar no seu main.jsx!
    <> 
      <Header />
      {/* Container principal para centralizar o conteúdo */}
      <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animais" element={<AnimalList />} />
          <Route path="/cadastro-animal" element={<CadastroAnimal />} />
          <Route path="/cadastro-adotante" element={<AdopterRegister />} />
          <Route path="/solicitar-adocao/:id_animal" element={<SolicitacaoAdocao />} />
          <Route path="/gerenciar-solicitacoes" element={<AdoptionRequestsList />} />
          <Route path="/admin/usuarios/:id_usuario" element={<UserDetail />} />
          <Route path="/admin/usuarios" element={<UsuarioList />} />
          <Route path="/admin/animais" element={<AnimalManagementList />} />
          <Route path="/admin/animais/editar/:id_animal" element={<CadastroAnimal />} />
          


          {/* Rotas futuras, se necessário */}
          <Route path="/solicitar-adocao/:id_animal" element={<h2 style={{marginTop: '50px'}}>Página de Solicitação de Adoção (Em breve)</h2>} />
          
          {/* Rota 404 para URLs inválidas */}
          <Route path="*" element={<h2 style={{marginTop: '50px'}}>404 | Página Não Encontrada</h2>} />
        </Routes>
      </div>
    </>
  );
}

export default App;