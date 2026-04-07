/*
  TO-DO:
  1. Import NavLink from react-router-dom
  
  2. Add navigation links for:
     - Home (/)
     - Pets (/pets)
     - Contact (/contact)

  3. Use NavLink (not Link) so the active page is highlighted.

     - Each link should have:
       className="nav-link"

     - When the link is active, it should also include:
       "active"

     - Use the function version of className to conditionally
       apply the "active" class when the link matches the current route.

     - The Home link should use the "end" attribute so it is only active on "/"
*/

export default function NavBar() {
  return (
    <nav className="nav-bar">
      <div className="container nav-links">
        {/* Add NavLink components here */}
      </div>
    </nav>
  );
}