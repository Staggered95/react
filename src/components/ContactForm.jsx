import { useState } from "react";

const ContactForm = () => {
    const [name, setName] = useState("no-name");
    const [email, setEmail] = useState("no-email");
    const [message, setMessage] = useState("no-message");

    const onSubmit = (e) => {
        e.preventDefault();
        alert(`${name}, Your message has been sent.\n Your mail is: ${email}`);
    }

    return (
        <div className="m-6">
            <form className="flex flex-col w-[50vh] gap-4" action="">
                <label className="text-white" htmlFor="name">Enter your name: </label>
                <input className="p-2 bg-green-100 rounded-lg" type="text" onChange={(e) => setName(e.target.value)}/>
                <label className="text-white" htmlFor="email">Enter your email: </label>
                <input className="p-2 bg-green-100 rounded-lg" type="email" onChange={(e) => setEmail(e.target.value)}/>
                <label className="text-white" htmlFor="message">Type your message </label>
                <textarea className="p-2 bg-green-100 rounded-lg" name="message" onChange={(e) => setMessage(e.target.value)}></textarea>

                <button type="submit" onClick={onSubmit} className="text-white bg-green-500 w-16 rounded-md">Submit</button>
            </form>
        </div>
    )
}

export default ContactForm;