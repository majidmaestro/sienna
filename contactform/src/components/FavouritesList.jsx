import ContactCard from "./ContactCard";


function FavouriteList({ contacts, onDeleteContact, toggleFavourite }) {
  const favourites = contacts.filter((contact) => contact.isFavourite === true);
  return (
    <div>
      <h2>Favourite Contacts</h2>
      {favourites.map((favourite) => (
        <ContactCard key={favourite.id} 
        contact={favourite} 
        onDeleteContact={onDeleteContact}
        toggleFavourite={toggleFavourite}
        />
      ))}
    </div>
  );
}
export default FavouriteList;