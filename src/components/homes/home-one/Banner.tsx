"use client"
import { useEffect, useRef } from "react"
import { HeroCopy } from "./BLockFeatureOne"
import { Sectors } from "./Sectors"
import Slider from "react-slick"
import DropdownOne from "@/components/search-dropdown/home-dropdown/DropdownOne"

const PrevArrow = (props: any) => {
   const { className, style, onClick } = props
   return (
      <button
         type="button"
         aria-label="Photo précédente"
         className={`hero-slider-arrow hero-slider-arrow-prev ${className || ""}`}
         style={style}
         onClick={onClick}
      >
         <span />
      </button>
   )
}

const NextArrow = (props: any) => {
   const { className, style, onClick } = props
   return (
      <button
         type="button"
         aria-label="Photo suivante"
         className={`hero-slider-arrow hero-slider-arrow-next ${className || ""}`}
         style={style}
         onClick={onClick}
      >
         <span />
      </button>
   )
}

const slides = [
   { src: "/slider/gerson-repreza-PW3tJkRkSy8-unsplash.webp", alt: "Oportunidades inmobiliarias frente al mar en Cancún", position: "center" },
   { src: "/slider/sergio-rodriguez-2EOHVbvum9w-unsplash.webp", alt: "Desarrollo urbano y espacios corporativos en México", position: "center" },
   { src: "/slider/spencer-watson-ioy3bN5Irew-unsplash.webp", alt: "Activo hotelero y playa premium en México", position: "center" },
   { src: "/slider/IMG_5868.webp", alt: "Villa de lujo en México con vista premium", position: "center" },
   { src: "/slider/IMG_5869.webp", alt: "Propiedad exclusiva en México", position: "center" },
   { src: "/slider/IMG_5870.webp", alt: "Residencia de lujo en México", position: "center" },
   { src: "/slider/IMG_5871.webp", alt: "Inmueble premium en México", position: "center" },
   { src: "/slider/IMG_5872.webp", alt: "Propiedad de inversión en México", position: "center" },
   { src: "/slider/IMG_5873.webp", alt: "Vista exclusiva de propiedad en México", position: "center" },
]

const Banner = () => {
   const sliderRef = useRef<Slider | null>(null)

   const settings = {
      dots: true,
      arrows: true,
      prevArrow: <PrevArrow />,
      nextArrow: <NextArrow />,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 5000,
      speed: 1000,
      fade: true,
      slidesToShow: 1,
      slidesToScroll: 1,
   }

   useEffect(() => {
      const slider = sliderRef.current
      if (slider) {
         slider.slickPlay()
      }
   }, [])

   return (
      <div className="zevi-showcase">
         <div className="hero-banner-one zevi-stage position-relative">
         {/* Background Slider */}
         <div className="hero-slider-wrapper position-absolute" style={{ 
            top: 0, 
            left: 0, 
            width: '100%',
            height: '100%',
            zIndex: 0
         }}>
            <Slider ref={sliderRef} {...settings}>
               {slides.map((slide, index) => (
                  <div key={slide.src} style={{ height: '100%', width: '100%' }}>
                     <img
                        src={slide.src}
                        alt={slide.alt}
                        loading={index === 0 ? "eager" : "lazy"}
                     style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                           objectPosition: slide.position
                     }}
                  />
               </div>
               ))}
            </Slider>
         </div>

         <div className="container position-relative"><HeroCopy /></div>
         <Sectors />
         </div>
         <div className="container zevi-finder">
            <div className="search-wrapper-one layout-one bg position-relative">
               <div className="bg-wrapper">
                  <DropdownOne style={false} />
               </div>
            </div>
         </div>
         <style jsx>{`
            .hero-slider-wrapper :global(.slick-slider),
            .hero-slider-wrapper :global(.slick-list),
            .hero-slider-wrapper :global(.slick-track) {
               height: 100% !important;
            }
            .hero-slider-wrapper :global(.slick-slide) {
               height: 100% !important;
            }
            .hero-slider-wrapper :global(.slick-slide) > div {
               height: 100% !important;
               display: block !important;
            }

            /* Flèches et pastilles restent cliquables malgré le pointer-events:none du wrapper */
            .hero-slider-wrapper :global(.slick-arrow),
            .hero-slider-wrapper :global(.slick-dots) {
               pointer-events: auto;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow) {
               position: absolute;
               top: 50%;
               z-index: 3;
               width: 44px;
               height: 44px;
               border-radius: 50%;
               background: rgba(0, 0, 0, 0.35);
               border: none;
               display: flex;
               align-items: center;
               justify-content: center;
               cursor: pointer;
               transition: background 0.3s ease;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow:hover) {
               background: rgba(0, 0, 0, 0.6);
            }

            .hero-slider-wrapper :global(.hero-slider-arrow-prev) {
               left: 24px;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow-next) {
               right: 24px;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow span) {
               display: block;
               width: 10px;
               height: 10px;
               border-top: 2px solid #fff;
               border-right: 2px solid #fff;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow-prev span) {
               transform: rotate(-135deg);
               margin-left: 3px;
            }

            .hero-slider-wrapper :global(.hero-slider-arrow-next span) {
               transform: rotate(45deg);
               margin-right: 3px;
            }

            .hero-slider-wrapper :global(.slick-dots) {
               position: absolute;
               bottom: 24px;
               left: 0;
               right: 0;
               z-index: 3;
               display: flex !important;
               align-items: center;
               justify-content: center;
               gap: 8px;
               list-style: none;
               margin: 0;
               padding: 0;
            }

            .hero-slider-wrapper :global(.slick-dots li) {
               margin: 0;
            }

            .hero-slider-wrapper :global(.slick-dots li button) {
               width: 10px;
               height: 10px;
               padding: 0;
               border: none;
               border-radius: 50%;
               background: rgba(255, 255, 255, 0.5);
               text-indent: -9999px;
               cursor: pointer;
               transition: background 0.3s ease, transform 0.3s ease;
            }

            .hero-slider-wrapper :global(.slick-dots li.slick-active button) {
               background: #fff;
               transform: scale(1.2);
            }

         `}</style>
      </div>
   )
}

export default Banner
