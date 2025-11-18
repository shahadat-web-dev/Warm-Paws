// components/MySwiper.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Images
import img1 from "../assets/111.png";
import img2 from "../assets/22.png";
import img3 from "../assets/33.png";


const Slider = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={16}
      slidesPerView={1}
      loop={true}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 1 },
        1024: { slidesPerView: 1},
      }}
      style={{ padding: "1rem 0" }}
    >
      <SwiperSlide>
        <div className="flex justify-center items-center"><img
        className="rounded-2xl" src={img1} alt="Slide 1" /></div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex justify-center items-center" ><img
         className="rounded-2xl"  src={img2} alt="Slide 2" /></div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex justify-center items-center" ><img 
         className="rounded-2xl" src={img3} alt="Slide 3" /></div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Slider;