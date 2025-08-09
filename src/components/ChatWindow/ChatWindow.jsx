import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ChatWindow.css';

function ChatWindow({ contacts, onSendMessage }) {
    const { id } = useParams();
    const contact = contacts.find(c => c.id === parseInt(id));
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (message.trim() === '') return;
        onSendMessage(id, message);
        setMessage('');
    };
    if (!contact) {
        return (
            <div className="chat-empty">
                <div className="chat-empty-content">
                    <img src="/downloadwhatsapp.png" alt="WhatsApp" className="empty-logo" />
                    <h2>Descarga Whatsapp para Windows</h2>
                    <p>Descarga la aplicación para Windows y haz llamadas, comparte pantalla y disfruta de una experiencia mas rápida</p>
                    <a
                        href="https://www.whatsapp.com/download"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-button"
                    >
                        Descargar
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <img src={contact.avatar} alt={contact.name} className="avatar" />
                <span className="chat-name">{contact.name}</span>
                <Link to={`/profile/${contact.id}`} className="profile-link">
                    Ver perfil
                </Link>
            </div>

            <div className="chat-messages">
                {(contact.messages || []).map((msg, index) => (
                    <div
                        key={index}
                        className={`message ${msg.from === 'me' ? 'sent' : 'received'}`}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            <div className="chat-input">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe un mensaje"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend}>Enviar</button>
            </div>
        </div>
    );
}

export default ChatWindow;