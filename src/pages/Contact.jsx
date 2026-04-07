import { useState } from 'react';

/*
  TO-DO:
  1. Create an object that stores the starting values for all form fields:
     - fullName
     - email
     - petName
     - message

  2. Use state to keep track of:
     - the form data object
     - whether the form has been submitted

  3. Create a change handler that updates the correct field in the form data object.
     Hint: Use the input's name attribute to decide which property to update.
     Hint: When updating an object in React state, use spread syntax.

  4. Create a submit handler that:
     - prevents the default form submission
     - updates the submitted state

  5. Create a variable that checks whether the form is valid.
     Your form should only be valid when:
     - Full Name is not blank
     - Email includes an @ symbol
     - Pet Name is not blank
     - Message is at least 10 characters long

  6. Turn each input into a controlled input by connecting it to state.
     For each field, make sure the value comes from state and changes update state.

  7. Disable the submit button when the form is not valid.

  8. Add conditional messages below the button:
     - show an error message with className="error-message" when the form is invalid
     - show a success message with className="success-message" after a valid submission

  9. In the success message, include the user's full name and selected pet name from the form data.
*/

export default function Contact() {
  return (
    <section>
      <div className="section-heading">
        <h2>Contact the Adoption Center</h2>
        <p>Send us a message to ask about a pet or begin the adoption process.</p>
      </div>

      <form className="card form-layout">
        <label>
          Full Name
          <input
            type="text"
            name="fullName"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
          />
        </label>

        <label>
          Pet Name
          <input
            type="text"
            name="petName"
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows="5"
          />
        </label>

        <button type="submit" className="button">
          Submit Request
        </button>

        {/* Add validation and success messages here */}
      </form>
    </section>
  );
}
