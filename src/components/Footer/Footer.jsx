import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>Proyecto individual de React · {year}</p>
    </footer>
  );
}

export default Footer;