/*
  TO-DO:
  1. Accept props for:
     - the pet object
     - a function for toggling favorites
     - whether this pet is currently a favorite
     - whether the page is currently showing favorites only

  2. Create an <article> with className="card".

  3. Add a div for the image:
     - always use className="pet-image"
     - when the favorites-only view is active, also apply the class "pet-image-full"
       so the full image can be shown without affecting other pages

  4. Inside the image container, display the pet image and use the pet's name for the alt text.

  5. Display the pet's name in an <h3> and the description in a <p>.

  6. Add a button with className="button":
     - when clicked, it should call the function passed down from Pets.jsx
     - pass the current pet's id into that function
     - the button text should change depending on whether the pet is already a favorite
*/

export default function PetCard() {
  return (
    <article className="card">
      {/* Build the pet card here */}
    </article>
  );
}
