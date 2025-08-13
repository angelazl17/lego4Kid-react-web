import React from 'react';
// import { Link } from 'react-router-dom';
import logo from '@assets/images/lego3.PNG';
import logoSmall from '@assets/images/logo-small.png'; // 移动端专用小logo
import './Header.css';
import './reset.min.css';

const Header = () => {
  return (

    <header className="site-header">
      <div className="wrapper site-header__wrapper">
        <a href="#" className="brand">Lego4Kids</a>
        <nav className="nav">
          <button className="nav__toggle" aria-expanded="false" type="button">
            menu
          </button>
          <ul className="nav__wrapper">
            <li className="nav__item"><a href="#">Home</a></li>
            <li className="nav__item"><a href="#">About</a></li>
            <li className="nav__item"><a href="#">Services</a></li>
            <li className="nav__item"><a href="#">Hire us</a></li>
            <li className="nav__item"><a href="#">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
    
  );
};

export default Header