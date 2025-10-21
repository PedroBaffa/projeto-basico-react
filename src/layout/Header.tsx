import './styles/Header.css'

export default function Header(){
    return (
        <header className="header-container">
            <div className="logo">
                <a href="/">Pedro</a>
            </div>
            <nav>
                <ul className="nav-links">
                    <li><a href="https://www.youtube.com/" target="_blank">YouTube</a></li>
                    <li><a href="www.instagram.com/pdrobaffa__" target="_blank">Instagram</a></li>
                    <li><a href="https://wa.me/5511946819306" target="_blank">WhatsApp</a></li>
                </ul>
            </nav>
        </header>
    );
}