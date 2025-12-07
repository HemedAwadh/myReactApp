import { useState } from "react";

function Form() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [isAdult, setIsAdult] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        console.log("Form Data Submitted successfully");
    
     // VALIDATION RULES

        // 1) Name validation (3 - 50 chars)
        if (name.trim().length < 3 || name.trim().length > 50) {
            alert("Name must be between 3 and 50 characters.");
            return;
        }

        // 2) Phone validation (+254 format)
        const phoneRegex = /^\+254\d{9}$/;
        if (!phoneRegex.test(phone)) {
            alert("Phone number must be in the format +254XXXXXXXXX (9 digits after +254).");
            return;
        }

        // 3) Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // 4) Ensure fields (except checkbox) are not empty
        if (!name || !phone || !email) {
            alert("All input fields except the checkbox must be filled.");
            return;
        }

        alert("Form submitted successfully!");
        console.log("Form Data Submitted successfully");
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name</label>
                    <input type="text"onChange={(e) => setName(e.target.value)} value={name} />
                </div>
                <h1>{name}</h1>

                <div>
                    <label>Phone</label>
                    <input type="text"onChange={(e) => setPhone(e.target.value)} value={phone}/>
                </div>
                <h1>{phone}</h1>

                <div>
                    <label>Email</label>
                    <input type="email" onChange={(e) => setEmail(e.target.value)} value={email}
                    />
                </div>
                <h1>{email}</h1>

                <div>
                    <label>Are you an adult?</label>
                    <input type="checkbox" checked={isAdult} onChange={(e) => setIsAdult(e.target.checked)}
                    />
                </div>
                <h1>Adult status: {isAdult ? "I am an adult" : "I am not an adult"}</h1>

                <button type="submit">Submit</button>
            </form>
        </>
    );
}

export default Form;
