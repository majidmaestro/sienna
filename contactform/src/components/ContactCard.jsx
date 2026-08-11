import ContactList from "./ContactList"

function ContactCard ({contact , onDeleteContact, toggleFavourite, favourite}) {
    return (
      <div>
        <h3>{contact.name}</h3>
        <p>{contact.phone}</p>
        <p>{contact.email}</p>
        <button onClick={() => toggleFavourite(contact.id)}>
          {contact.isFavourite
          ? "Unfavourite" : "Favourite"}
        </button>
        <button onClick={() => onDeleteContact(contact.id)}>Delete</button>
      </div>
    );
}

export default ContactCard;

contacts.map((contact) => 
contact.id === id
? {
  ...contact
  phone:"079999999"
}

)