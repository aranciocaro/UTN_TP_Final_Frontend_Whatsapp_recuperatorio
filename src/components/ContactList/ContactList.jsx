import React from 'react';
import './ContactList.css';
import { Link } from 'react-router-dom';


function ContactList({ contacts, onSelectChat }) {
    return (
        <div className="contact-list">
            <input type="text" placeholder="Buscar o iniciar nuevo chat" className="search-bar" />
            {contacts.map((contact) => (

                <div key={contact.id} className="contact-item" onClick={() => onSelectChat(contact)}>
                    <img src={contact.avatar} alt={contact.name} className="avatar" />

                    <div className="contact-info">
                        <span className="contact-name">{contact.name}</span>
                        <span className="last-message">
                            {contact.messages[contact.messages.length - 1]?.text}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ContactList;