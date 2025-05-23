import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const StaticThreeCardSlider = () => {
    const swiperRef = useRef(null);

    return (
        <div
            onMouseEnter={() => swiperRef.current?.swiper.autoplay.stop()}
            onMouseLeave={() => swiperRef.current?.swiper.autoplay.start()}
            className="w-full max-w-6xl mx-auto py-12 px-4"
        >
            <Swiper
                modules={[Autoplay]}
                loop={true}
                centeredSlides={true}
                slidesPerView={1.5} // show part of left/right
                spaceBetween={30}
                speed={4000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                }}
                allowTouchMove={false}
                onSwiper={(swiper) => {
                    swiperRef.current = { swiper };
                }}
                className="select-none"
            >
                <SwiperSlide>
                    {({ isActive }) => (
                        <div className={`h-64 w-80 rounded-xl p-4 text-white text-2xl font-bold flex items-center justify-center bg-red-500 transition-all duration-500
              ${isActive ? 'scale-110 blur-0 z-20 shadow-2xl' : 'scale-90 blur-sm z-10 opacity-70'}
            `}>
                            Card 1
                        </div>
                    )}
                </SwiperSlide>

                <SwiperSlide>
                    {({ isActive }) => (
                        <div className={`h-64 w-80 rounded-xl p-4 text-white text-2xl font-bold flex items-center justify-center bg-green-500 transition-all duration-500
              ${isActive ? 'scale-110 blur-0 z-20 shadow-2xl' : 'scale-90 blur-sm z-10 opacity-70'}
            `}>
                            Card 2
                        </div>
                    )}
                </SwiperSlide>

                <SwiperSlide>
                    {({ isActive }) => (
                        <div className={`h-64 w-80 rounded-xl p-4 text-white text-2xl font-bold flex items-center justify-center bg-blue-500 transition-all duration-500
              ${isActive ? 'scale-110 blur-0 z-20 shadow-2xl' : 'scale-90 blur-sm z-10 opacity-70'}
            `}>
                            Card 3
                        </div>
                    )}
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default StaticThreeCardSlider;
