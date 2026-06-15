import React from 'react';
import './App.css'

const Header = () => {
  let title = "hariom";

  return (
    <div>
      <h4 className='test'>www.{title}.com</h4>
      <a href="#">Home</a> ||
      <a href="#">About</a> ||
    </div>
  );
};

export default Header;