const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="copyright">&copy; {new Date().getFullYear()} StudyHub. All rights reserved.</p>
          <p className="tagline">Plan. Study. Succeed.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;