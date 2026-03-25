import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <nav>
                <ul>
                    <li><Link to="/">Personnages</Link></li>
                    <li><Link to="/groups">Groupes</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;