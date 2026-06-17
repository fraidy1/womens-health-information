// import React from 'react';


// const RegisterDetails = () => {
//     const handlePayment = (event) => {
//         event.preventDefault();
//         const formData = new FormData(event.target);
//         const cardNumber = formData.get('cardNumber');
//         const expirationDate = formData.get('expirationDate');
//         const cvv = formData.get('cvv');
        
//         // You can add your payment processing logic here.
//         if (cardNumber.length !== 16) {
//             alert('מספר הכרטיס לא תקין, מספר כרטיס הוא בעל 16 ספרות.');
//             return; // Prevent further execution
//         }
//         const expirationDatePattern = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/; // MM/YY pattern
//         if (!expirationDatePattern.test(expirationDate)) {
//             alert('תאריך התפוגה חייב להיות בפורמט MM/YY.');
//             return; // Prevent further execution
//         }
//         // Clear the form fields after submission
//         event.target.reset();
//     };

//     return (
//         <div className="container">
//             <h1>הרשמה לקורס</h1>
//             <form id="paymentForm" onSubmit={handlePayment}>
//                 <div className="form-group">
//                     <label htmlFor="cardNumber">מס כרטיס:</label><br></br>
//                     <input type="text" id="cardNumber" name="cardNumber" placeholder="---- ---- ---- ----" required /><br></br>
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="expirationDate">בתוקף עד:</label><br></br>
//                     <input type="text" id="expirationDate" name="expirationDate" placeholder="MM/YY" required /><br></br>
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="cvv"> CVC:  </label><br></br>
//                     <input type="password" id="cvv" name="cvv" placeholder="---" required />
//                 </div><br></br>
//                 <button type="submit">רישום ותשלום✔️</button>
//             </form>
//         </div>
//     );
// }

// export default RegisterDetails;

import React, { useState } from 'react';

const RegisterDetails = () => {
    const [expirationDate, setExpirationDate] = useState('');

    const handleExpirationDateChange = (event) => {
        const input = event.target.value.replace(/\D/g, '').substring(0, 4);
        const month = input.substring(0, 2);
        const year = input.substring(2, 4);
        setExpirationDate(month + (year.length > 0 ? '/' + year : ''));
    };

    const handlePayment = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const cardNumber = formData.get('cardNumber');
        const cvv = formData.get('cvv');
        
        // Validate card number length
        if (cardNumber.length !== 16) {
            alert('מספר הכרטיס לא תקין, כרטיס הינו בעל 16 ספרות.');
            return; // Prevent further execution
        }
        
        // Validate expiration date
        if (!expirationDate.match(/^(0[1-9]|1[0-2])\/?[0-9]{2}$/)) {
            alert('תאריך התפוגה חייב להיות בפורמט MM/YY.');
            return; // Prevent further execution
        }
        alert('הרישום נקלט בהצלחה!  המשך יום טוב מתנדבות מרכז בריאות האישה');
        // You can add your payment processing logic here.

        // Clear the form fields after submission
        event.target.reset();
        setExpirationDate('');
    };

    return (
        <div className="container">
            <h1>הרשמה לקורס</h1>
            <form id="paymentForm" onSubmit={handlePayment}>
                <div className="form-group">
                    <label htmlFor="cardNumber">מס כרטיס:</label><br></br>
                    <input type="text" id="cardNumber" name="cardNumber" placeholder="---- ---- ---- ----" required /><br></br>
                </div>
                <div className="form-group">
                    <label htmlFor="expirationDate">בתוקף עד:</label><br></br>
                    <input type="text" id="expirationDate" name="expirationDate" value={expirationDate} onChange={handleExpirationDateChange} placeholder="MM/YY" required /><br></br>
                </div>
                <div className="form-group">
                    <label htmlFor="cvv"> CVC:  </label><br></br>
                    <input type="password" id="cvv" name="cvv" placeholder="---" required />
                </div><br></br>
                <button type="submit">רישום ותשלום✔️</button>
            </form>
        </div>
    );
}

export default RegisterDetails;
