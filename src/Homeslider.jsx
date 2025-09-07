import React, { useState } from "react";
import Slider from "react-slick";
import "./ImageSlider.css";

function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    fade: true,
    cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
    beforeChange: (current, next) => setCurrentSlide(next),
    customPaging: (i) => (
      <div className={`custom-dot ${i === currentSlide ? 'active' : ''}`}>
        <span></span>
      </div>
    ),
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          dots: true,
        }
      },
      {
        breakpoint: 640,
        settings: {
          arrows: false,
          dots: true,
          autoplaySpeed: 3000,
        }
      }
    ]
  };

  const slides = [
    {
      src: "https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_500,c_limit/f55bf732-7fa9-4b38-8464-3332d97f879a/nike%E2%80%99s-best-casual-shoes-for-everyday-wear.jpg",
      alt: "Premium Casual Shoes",
      title: "Step Into Style",
      subtitle: "Discover our premium casual collection"
    },
    {
      src: "https://image.hm.com/assets/hm/15/87/15874ffbff66983dbd1786db710303c4208046fa.jpg?imwidth=768",
      alt: "Modern Fashion",
      title: "Modern Elegance",
      subtitle: "Redefine your wardrobe with contemporary designs"
    },
    {
      src: "https://static.zara.net/assets/public/4ce5/969f/17fa4d3ab1fb/74491f4ab979/03991393427-p/03991393427-p.jpg?ts=1753697584135&w=750",
      alt: "Luxury Wear",
      title: "Luxury Redefined",
      subtitle: "Experience sophistication in every thread"
    },
    {
      src: "https://image.hm.com/assets/hm/04/de/04ded8472c6389e0d32ca22b8c71db64285aefe4.jpg?imwidth=768",
      alt: "Premium Collection",
      title: "Premium Collection",
      subtitle: "Where comfort meets uncompromising style"
    }
  ];

  return (
    <div className="slider-wrapper">
      <div className="slider-container">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="slide-item">
              <div className="slide-content">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="slider-img"
                />
                <div className="slide-overlay">
                  <div className="slide-text">
                    <h2 className="slide-title">{slide.title}</h2>
                    <p className="slide-subtitle">{slide.subtitle}</p>
                    <button className="slide-cta">Explore Collection</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

// Custom Arrow Components
const CustomPrevArrow = ({ onClick }) => (
  <div className="custom-arrow custom-prev" onClick={onClick}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const CustomNextArrow = ({ onClick }) => (
  <div className="custom-arrow custom-next" onClick={onClick}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

export default ImageSlider;