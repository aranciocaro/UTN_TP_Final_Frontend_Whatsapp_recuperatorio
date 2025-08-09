import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import ContactList from './components/ContactList/ContactList';
import ChatWindow from './components/ChatWindow/ChatWindow';
import Profile from './components/Profile/Profile';
import './App.css';
import contactsData from './Data/contacts';
import { Routes, Route } from 'react-router-dom';

function App() {
    const [contacts, setContacts] = useState(contactsData);

    const handleSendMessage = (contactId, text) => {
        const updatedContacts = contacts.map((contact) => {
            if (contact.id === parseInt(contactId)) {
                return {
                    ...contact,
                    messages: [...contact.messages, { text, from: 'me' }]
                };
            }
            return contact;
        });
        setContacts(updatedContacts);
    };

    return (
        <div className="app-container">
            <Sidebar />
            <ContactList contacts={contacts} />

            <div className="main-view">
                <Routes>
                    <Route
                        path="/"
                        element={<ChatWindow contacts={contacts} onSendMessage={handleSendMessage} />}
                    />
                    <Route
                        path="/chat/:id"
                        element={<ChatWindow contacts={contacts} onSendMessage={handleSendMessage} />}
                    />
                    <Route
                        path="/profile/:id"
                        element={<Profile contacts={contacts} />}
                    />

                </Routes>
            </div>
        </div>
    );
}

export default App;