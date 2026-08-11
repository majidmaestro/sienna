import { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import FavouriteList from "./components/FavouritesList";

function App() {
  const [contacts, setContacts] = useState([]);
  function addContact(newContact) {
    setContacts([...contacts, newContact]);
  }
  function deleteContact(id) {
    setContacts(contacts.filter((contact) => contact.id !== id));
  }
  function handleFavourite(id) {
    setContacts(
      contacts.map((contact) =>
        contact.id === id
          ? {
              ...contact,
              isFavourite: !contact.isFavourite,
            }
          : contact,
      ),
    );
  }
  return (
    <div>
      <header>
        <h1>contact manager</h1>
        <p>your contacts our priority</p>
      </header>

      {/* <ContactCard/> */}
      <ContactForm onAddContact={addContact} />
      <ContactList
        contacts={contacts}
        onDeleteContact={deleteContact}
        toggleFavourite={handleFavourite}
      />
      <FavouriteList contacts={contacts} />
    </div>
  );
}
export default App;

function updateContact(id, updatedContact) {
  setContacts(
    contacts.map((contact) =>
      contact.id === id
        ? {
            ...contact,
            ...updatedContact,
          }
        : contact,
    ),
  );
}
