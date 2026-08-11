import ContactCard from "./ContactCard";

function ContactList({contacts, onDeleteContact, toggleFavourite}) {
    return (
        <div>
          <h2>All Contacts</h2>
        {contacts.map((contact) => (
            <ContactCard
            key={contact.id}
            contact = {contact}
             onDeleteContact={onDeleteContact}
             toggleFavourite={toggleFavourite}
            />
        ))}  
        </div>
    );
}

export default ContactList;