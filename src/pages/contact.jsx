import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>
        Got questions about our extremely real, totally serious online store?
        Reach out and we’ll get back to you as soon as our tea break is over.
      </p>

      <div className="contact-details">
        <h2>Our (Totally Real) HQ</h2>
        <p>My Online Store Ltd.</p>
        <p>Biscuit House</p>
        <p>Barton in the Beans</p>
        <p>Leicestershire, UK</p>

        <p className="contact-info">
          Email: <a href="mailto:support@myonlinestore.fake">support@myonlinestore.fake</a>
          <br />
          Phone: +44 0200 123 456 (probably)
        </p>
      </div>

      <div className="map-wrapper">
        <h2>Find us on the map</h2>
        <iframe
          title="Store location - Barton in the Beans"
          src="https://www.google.com/maps?q=Barton+in+the+Beans+UK&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
