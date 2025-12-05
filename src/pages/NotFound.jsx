import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-container">
      <h1 className="notfound-title">404 – Page Not Found</h1>

      <p className="notfound-text">
        This page has wandered off somewhere… probably to grab biscuits.
      </p>

      <img
        className="notfound-img"
        width={400}
        src="https://i.imgflip.com/7x2o3y.jpg"
        alt="Confused pigeon"
      />

      <p className="notfound-text">
        The page you're looking for is either lost, hiding, or being held hostage in
        <strong> Upper Slaughter, Gloucestershire</strong> (yes, that’s a real place).
      </p>

      <a href="/" className="notfound-link">
        ⬅️ Take me back home before things get sillier
      </a>
    </div>
  );
}

export default NotFound;
