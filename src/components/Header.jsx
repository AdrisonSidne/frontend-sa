import React from 'react';
import { Link } from 'react-router-dom';

const headerStyle = {
    backgroundColor: '#333',
    padding: '15px 40px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const navStyle = {
    display: 'flex',
    gap: '20px',
};

const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    transition: 'color 0.3s',
};

function Header() {
    return (
        <header style={headerStyle}>
            <div style={{ fontSize: '1.5em' }}>
                <Link to="/" style={{...linkStyle, fontSize: '1.2em'}}>Adote-Me 🐾</Link>
            </div>
            <nav style={navStyle}>
                <Link to="/animais" style={linkStyle}>Animais</Link>
                <Link to="/cadastro-animal" style={linkStyle}>Cad. Animal</Link>
                <Link to="/cadastro-adotante" style={linkStyle}>Cad. Adotante</Link>
                {/* Você pode adicionar /solicitacoes aqui no futuro */}
            </nav>
        </header>
    );
}

export default Header;