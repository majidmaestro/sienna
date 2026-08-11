import { useState } from "react";

function ContactForm ({onAddContact}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    function handleSubmit(event){
    event.preventDefault();
    const newContact = {
        id: Date.now(),
       name: name,
        phone: phone,
        email: email,
        isFavourite: false,
    };
    onAddContact(newContact);

}
    return(
        <form onSubmit={handleSubmit}>
              <div> 
        <input
        value = {name} 
        onChange={(event) => setName(event.target.value)}
        />
        <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        />
        <input
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        />
        <button type="submit">Add Contact</button>
        </div>
</form>
       
    )
}

export default ContactForm;
