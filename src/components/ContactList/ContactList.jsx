import React from 'react';
import './ContactList.css';
import { Link } from 'react-router-dom';

function ContactList({ contacts }) {
    return (
        
        <div className="contact-list">
            <input type="text" placeholder="Buscar un chat o iniciar uno nuevo" className="search-bar" />
            <div className='chat-filters'>
                <button className="filter-btn">Todos</button>
                <button className="filter-btn">No leídos</button>
                <button className="filter-btn">Grupos</button>
                <button className="filter-btn">Favoritos</button>
            </div>
            {contacts.map(contact => (
                <Link
                    to={`/chat/${contact.id}`}
                    key={contact.id}
                    className="contact-item"
                >
                    <img src={contact.avatar} alt={contact.name} className="avatar" />
                    <div className="contact-info">
                        <span className="contact-name">{contact.name}</span>
                        <span className="last-message">
                            {contact.messages[contact.messages.length - 1]?.text}
                        </span>
                    </div>
                </Link>
                
            ))}
        </div>
    );
}

export default ContactList;