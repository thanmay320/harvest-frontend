import React from "react";
import { Carousel, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// Define a style for the overlay
const overlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  // Semi-transparent black background (rgba(0, 0, 0, 0.5) is a good starting point)
  backgroundColor: 'rgba(0, 0, 0, 0.4)', 
  zIndex: 1, // Ensure the overlay is below the caption but above the image
};

// Define a style for the image to ensure it's positioned correctly
const imageContainerStyle = {
  position: 'relative', // Necessary to make the absolute overlay work
  height: '600px', // Set the desired height for the entire slide area
};

// Define a style for the caption to ensure it sits on top of the overlay
const captionStyle = {
  zIndex: 2, // Ensure the caption is on top of the overlay
  // You might also want to adjust the text color if your default is too dark
  color: 'white',
    bottom: '12rem'
    }


const CustomCarousel = () => {
  return (
    <Carousel>
      
      {/* ITEM 1 */}
      <Carousel.Item style={imageContainerStyle}>
        <div style={overlayStyle} /> {/* The new overlay element */}
        <img className="d-block w-100" src="image1.jpg" alt="Fresh Produce" style={{ height: '100%', objectFit: 'cover' }} />
        <Carousel.Caption style={captionStyle}>
          <h1>Fresh from Farm to Your Door</h1>
          <p>Discover healthy, organic produce directly from local farmers.</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* ITEM 2 */}
      <Carousel.Item style={imageContainerStyle}>
        <div style={overlayStyle} /> {/* The new overlay element */}
        <img className="d-block w-100" src="image2.jpg" alt="Categories" style={{ height: '100%', objectFit: 'cover' }} />
        <Carousel.Caption style={captionStyle}>
          <h1>Explore Our Categories</h1>
          <p>Fruits, Vegetables, Grains, and more—all sourced fresh from farms.</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* ITEM 3 */}
      <Carousel.Item style={imageContainerStyle}>
        <div style={overlayStyle} /> {/* The new overlay element */}
        <img className="d-block w-100" src="image3.jpg" alt="Join Farmers" style={{ height: '100%', objectFit: 'cover' }} />
        <Carousel.Caption style={captionStyle}>
          <h1>Farmers: Grow Your Business</h1>
          <p>Join Harvest Connect and sell your produce directly to consumers.</p>
        </Carousel.Caption>
      </Carousel.Item>
      
    </Carousel>
  );
};

export default CustomCarousel;