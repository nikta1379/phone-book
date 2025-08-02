"use client";
import { useState } from 'react';
import ContactForm from '../components/ContactForm';
import ContactList from '../components/contacts-list';

interface Contact {
    name: string;
    phone: string;
}

const Home: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);

    const addContact = (contact: Contact) => {
        setContacts((prevContacts) => [...prevContacts, contact]);
    };

    const deleteContact = (index: number) => {
        setContacts((prevContacts) => prevContacts.filter((_, i) => i !== index)); // حذف مخاطب بر اساس ایندکس
    };

    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <h1>☎️ Phone Book</h1>
            <ContactForm addContact={addContact} />
            <h2>Contacts:</h2>
            {contacts.length > 0 ? (
                <ContactList contacts={contacts} onDelete={deleteContact} />
                 
            ) : (
                <p>No contacts found.</p>
            )}
        </div>
    );
};

export default Home;
