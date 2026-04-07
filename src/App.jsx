import Header from './components/Header';
import NavBar from './components/NavBar';
import Footer from './components/Footer';

/*
  TO-DO:
  1. Import Routes and Route from react-router-dom

  2. Import all pages:
     - Home
     - Pets
     - Contact
     - NotFound
     
  3. Add Routes inside <main>
*/

export default function App() {
  return (
    <div className="site-shell">
      <Header />
      <NavBar />

      <main className="page-content container">
        {/* Add Routes and Route components here */}
      </main>

      <Footer />
    </div>
  );
}