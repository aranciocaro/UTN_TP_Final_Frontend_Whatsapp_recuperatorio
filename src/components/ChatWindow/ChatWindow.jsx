import React, { useState } from 'react';
import './ChatWindow.css';
import { Link } from 'react-router-dom';

<Link to="/Profile?id=1">Ver perfil</Link>


function ChatWindow({ contact, onSendMessage }) {
    const [newMessage, setNewMessage] = useState('');


    if (!contact) {
        return <div className="chat-window">Seleccioná un contacto</div>;
    }

    const handleSend = () => {
        if (!newMessage.trim()) return;
        onSendMessage(newMessage.trim());
        setNewMessage('');
    };

    return (
        <div className="chat-window">
            <div className="chat-header">{contact.name}</div>
            <div className="chat-messages">
                {(contact.messages || []).map((message, index) => (
                    <div
                        key={index}
                        className={`chat-message ${message.from === 'me' ? 'from-me' : 'from-them'}`}
                    >
                        {message.text}
                    </div>
                ))}
            </div>
            <div className="chat-input">
                <input
                    type="text"
                    placeholder="Escribe un mensaje"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend}>Enviar</button>
            </div>
        </div>
    );
}


export default ChatWindow;
