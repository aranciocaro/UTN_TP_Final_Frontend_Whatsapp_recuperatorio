import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import ContactList from './components/ContactList/ContactList';
import ChatWindow from './components/ChatWindow/ChatWindow';
import './App.css';
import contactsData from './Data/contacts';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Profile from './components/Profile/Profile';



function App() {



const [contacts, setContacts] = useState(contactsData);


const [selectedChat, setSelectedChat] = useState(contactsData[0]);

const handleSelectChat = (contact) => {
  setSelectedChat(contact);
};

const handleSendMessage = (text) => {
  const updatedContacts = contacts.map((contact) => {
    if (contact.id === selectedChat.id) {
      return {
        ...contact,
        messages: [...contact.messages, { text, from: 'me' }]
      };
    }
    return contact;
  });

  setContacts(updatedContacts);

  const updatedChat = updatedContacts.find(c => c.id === selectedChat.id);
  setSelectedChat(updatedChat);
};

return (
  <div className="app-container">
    <Sidebar />
    <ContactList contacts={contacts} onSelectChat={handleSelectChat} />
    <ChatWindow contact={selectedChat} onSendMessage={handleSendMessage} />
  </div>
);
}

export default App;