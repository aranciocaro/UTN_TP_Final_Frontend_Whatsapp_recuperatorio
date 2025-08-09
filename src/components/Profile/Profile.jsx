import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './Profile.css';

function Profile({ contacts }) {
    const { id } = useParams();
    const contact = contacts.find(c => c.id === parseInt(id));

    if (!contact) {
        return <div className="profile-container">Contacto no encontrado</div>;
    }

    return (
        <div className="profile-container">
            <Link to={`/chat/${contact.id}`} className="back-link">← Volver al chat</Link>
            <img src={contact.avatar} alt={contact.name} className="profile-avatar" />
            <h2>{contact.name}</h2>
            <p>Último mensaje: {contact.messages[contact.messages.length - 1]?.text}</p>
        </div>
    );
}

export default Profile;
