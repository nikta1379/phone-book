// components/ContactList.tsx
import React from 'react';

interface Contact {
    name: string;
    phone: string;
}

interface Props {
    contacts: Contact[];
    onDelete: (index: number) => void;
}

const ContactList: React.FC<Props> = ({ contacts , onDelete}) => {
    return (
        <ul>
            {contacts.map((contact, index) => (
                <li key={index}>
                    <span>
                        {contact.name} - {contact.phone}
                    </span>
                    <button onClick={() => onDelete(index)} style={{ marginLeft: '10px' }}>
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default ContactList;
