/*
  TO-DO:
  1. Review the data.js file to see how pet data is organized

  2. Import the pets data from data.js

  3. Create a new array that includes only the featured pets
     Hint: Look for a property in each pet object that can help you filter them

  4. Inside the .pet-grid container, use .map() to display one card for each featured pet

  5. For each featured pet card, include:
     - the pet image inside a div with className="pet-image"
     - the pet name in an <h3>
     - the pet description in a <p>

  6. Make sure each rendered card has a unique key with className="card"
*/

export default function Home() {
  return (
    <section>
      <div className="section-heading">
        <h2>Welcome to Our Adoption Center</h2>
        <p>
          We connect caring families with pets who are ready for a safe and loving home.
        </p>
      </div>

      <div className="info-grid">
        <article className="card">
          <h3>Why Adopt?</h3>
          <p>
            Adoption gives animals a second chance and helps your community support local shelters.
          </p>
        </article>
      </div>

      <div className="section-heading top-gap">
        <h2>Featured Pets</h2>
      </div>

      <div className="pet-grid">
        {/* Display featured pet cards here */}
      </div>
    </section>
  );
}