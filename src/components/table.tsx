"use client";

import React from "react";

export type Contact = {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
}
export type Contacts = Contact[];
export type OnDeleteItem = (item: Contact) => void

interface IProps {
    contacts: Contacts;
    onDeleteItem?: OnDeleteItem
}

const CotnactListComponent: React.FC<IProps> =
    ({ contacts , onDeleteItem}: IProps) => {
        return <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>Phone</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {contacts.map((contact: Contact) =>
                    <tr key={contact.id}>
                        <td>{contact.id}</td>
                        <td>{contact.firstName}</td>
                        <td>{contact.lastName}</td>
                        <td>{contact.phone}</td>
                        <td>
                            <button onClick={() => onDeleteItem?.(contact)} className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">
                                Delete
                            </button>
                        </td>
                    </tr>
                )
                }
            </tbody>
        </table>
    }

export default CotnactListComponent;