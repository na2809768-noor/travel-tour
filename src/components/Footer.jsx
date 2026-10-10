import "./FooterStyles.css";

const Footer = () => {
    return (
        <div className="footer">

            <div className="footer-top">
                <div className="footer-brand">
                    <h1>Trippy</h1>
                    <p>Choose Your Favourite Destination.</p>
                </div>

                <div className="footer-social">
                    <a href="/" aria-label="Facebook">
                        <i className="fa-brands fa-facebook-square"></i>
                    </a>
                    <a href="/" aria-label="Behance">
                        <i className="fa-brands fa-behance-square"></i>
                    </a>
                    <a href="/" aria-label="Instagram">
                        <i className="fa-brands fa-instagram-square"></i>
                    </a>
                    <a href="/" aria-label="Twitter">
                        <i className="fa-brands fa-twitter-square"></i>
                    </a>
                </div>
            </div>

            <div className="footer-bottom">

                <div className="footer-column">
                    <h4>Projects</h4>
                    <a href="/">Changelog</a>
                    <a href="/">Status</a>
                    <a href="/">License</a>
                    <a href="/">All Versions</a>
                </div>

                <div className="footer-column">
                    <h4>Community</h4>
                    <a href="/">Projects</a>
                    <a href="/">GitHub</a>
                    <a href="/">Issues</a>
                    <a href="/">Twitter</a>
                </div>

                <div className="footer-column">
                    <h4>Help &amp; Support</h4>
                    <a href="/">Support</a>
                    <a href="/">Troubleshooting</a>
                    <a href="/">Contact Us</a>
                </div>

                <div className="footer-column">
                    <h4>Legal &amp; Others</h4>
                    <a href="/">Terms of Service</a>
                    <a href="/">Privacy Policy</a>
                    <a href="/">License</a>
                </div>

            </div>

            <div className="footer-copyright">
                <p>© 2026 Trippy. All rights reserved.</p>
            </div>

        </div>
    );
};

export default Footer;