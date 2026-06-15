import React from 'react';
import Style from '../Components/Footer.module.css'

const Footer = () => {
  return (
    <div>
      <p className={`${Style.footertest} ${Style.hariom}`}>This page is &copy; and &reg; too IICS</p>
    </div>
  );
}

export default Footer;