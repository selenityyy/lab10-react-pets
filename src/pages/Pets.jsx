/*
  TO-DO:
  1. Import the pets data from data.js.

  2. Use state to keep track of:
     - which pets have been marked as favorites
     - whether the page should show all pets or only favorites

  3. Create a function that adds or removes a pet's id from the favorites array.
     Hint: If the id is already in the array, remove it. If it is not in the array, add it.

  4. Create a new array that determines which pets should be displayed:
     - when the favorites filter is off, show all pets
     - when the favorites filter is on, show only the pets whose ids appear in the favorites array

  5. In the .toolbar section:
     - add a button with className="button"
     - use the button to toggle between showing all pets and only favorites
     - display the total number of favorite pets selected

  6. Inside the .pet-grid:
     - use .map() to render one PetCard component for each displayed pet
     - pass the pet object as a prop
     - pass the favorite toggle function as a prop
     - pass a prop that tells PetCard whether the pet is currently a favorite
     - pass a prop that can be used to change the image style when the favorites filter is active

  7. Make sure each PetCard has a unique key.
*/

import { useState } from 'react';
import PetCard from '../components/PetCard';

export default function Pets() {
  return (
    <section>
      <div className="section-heading">
        <h2>Meet Our Pets</h2>
        <p>Browse our available animals and mark your favorites.</p>
      </div>

      <div className="toolbar">
        {/* Add your filter button and favorites count here */}
      </div>

      <div className="pet-grid">
        {/* Render PetCard components here */}
      </div>
    </section>
  );
}