import '../styles/components/Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-content compact">
                <div className="footer-left">
                    <h2 className="brand">Show7</h2>
                </div>

                <div className="footer-center">
                    <p>&copy; {currentYear} Show7. All rights reserved.</p>
                </div>

                <div className="footer-right">
                    <span>Powered by</span>
                    <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="tmdb-link">
                        TMDB
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
