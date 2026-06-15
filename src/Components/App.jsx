import React from 'react';
import image from '../Assets/images.jpg'
import image2 from '../Assets/mern.jpg'
import Header from './Header';
import Footer from './Footer';

const App = () => {

  return (
    <div align="center">
        <Header/>
        <h1> welcome in react js student!!</h1>
        <img src={image} width="50%" height="150" alt="image not found!" />
        <img src={image2} width="50%" height="150" alt="image not found!" />
        <Footer/>
    </div>
  )
}

export default App