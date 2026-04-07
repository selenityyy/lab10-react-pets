export default function Header() {
  return (
    <header className="hero">
      <div className="container header-content">
        
        <div className="hero-text-content">
          <p className="eyebrow">URI Pet Adoption Center</p>
          <h1>Find Your New Best Friend</h1>
          <p className="hero-text">
            Explore adoptable pets, learn more about our center, and send us a message
            if you are interested in adopting.
          </p>
        </div>

        <img 
          className="logo" 
          src="/imgs/uri-logo.png" 
          alt="URI Logo" 
        />

      </div>
    </header>
  );
}
