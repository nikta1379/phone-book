// components/ContactForm.tsx
import { useState } from 'react';

interface Contact {
    name: string;
    phone: string;
}

interface Props {
    addContact: (contact: Contact) => void;
}

const ContactForm: React.FC<Props> = ({ addContact }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !phone) return;
        addContact({ name, phone });
        setName('');
        setPhone('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
            />
            <button type="submit">Add Contact</button>
        </form>
    );
};

export default ContactForm;
