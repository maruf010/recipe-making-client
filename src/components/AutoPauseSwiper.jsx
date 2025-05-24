import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

const ContinuousSwiper = () => {
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className=' my-15'>
            <h2 className='text-center text-3xl bold-font my-5'> Best Chef of the Year</h2>
            <div
                onMouseEnter={() => swiperRef.current?.swiper.autoplay.stop()}
                onMouseLeave={() => swiperRef.current?.swiper.autoplay.start()}
                className="w-full rounded-xl max-w-11/12 mx-auto py-10 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)]"
            >

                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    freeMode={true}
                    centeredSlides={true}
                    slidesPerView={3}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    spaceBetween={30}
                    speed={5000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    allowTouchMove={false}
                    onSwiper={(swiper) => {
                        swiperRef.current = { swiper };
                    }}
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.realIndex);
                    }}
                >
                    <SwiperSlide>
                        <div className={`transition-all mx-3 duration-500 ease-in-out rounded-xl p-4 flex items-center justify-center text-2xl font-bold border 
                        ${activeIndex === 0 ? 'scale-110 z-20 blur-0 shadow-lg' : 'scale-95 blur-sm '} `}>
                            <div className="w-full max-w-xs overflow-hidden  rounded-lg shadow-lg">
                                <img className="object-cover w-full h-56" src="https://i.ibb.co/vCS5r0zs/158-Diploma-in-Professional-Chef.jpg" alt="" />
                                <div className="py-5 text-center">
                                    <p className="block text-xl font-bold " role="link">Jorina Begum</p>
                                    <span className="text-sm ">Master Chef</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`transition-all mx-3 duration-500 ease-in-out rounded-xl p-4 flex items-center justify-center text-2xl font-bold border  
                        ${activeIndex === 1 ? 'scale-110 z-20 blur-0 shadow-lg' : 'scale-95 blur-sm '}`}>
                            <div className="w-full max-w-xs overflow-hidden  rounded-lg shadow-lg">
                                <img className="object-cover w-full h-56" src="https://i.ibb.co/gbs8n9Bd/images-2.jpg" alt="" />
                                <div className="py-5 text-center">
                                    <p className="block text-xl font-bold " role="link">Jhankar Mahbub</p>
                                    <span className="text-sm ">Master Chef Pro Max</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`transition-all mx-3 duration-500 ease-in-out rounded-xl p-4 flex items-center justify-center text-2xl font-bold border  
                        ${activeIndex === 2 ? 'scale-110 z-20 blur-0 shadow-lg' : 'scale-95 blur-sm '}`}>
                            <div className="w-full max-w-xs overflow-hidden  rounded-lg shadow-lg">
                                <img className="object-cover w-full h-56" src="https://i.ibb.co/Kpvp8DKn/469801999-3996519410633268-8403532295120953709-n.jpg" alt="" />
                                <div className="py-5 text-center">
                                    <p className="block text-xl font-bold " role="link">Gias Uddin</p>
                                    <span className="text-sm ">Master Chef</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`transition-all mx-3 duration-500 ease-in-out rounded-xl p-4 flex items-center justify-center text-2xl font-bold   border 
                        ${activeIndex === 3 ? 'scale-110 z-20 blur-0 shadow-lg' : 'scale-95 blur-sm '}`}>
                            <div className="w-full max-w-xs overflow-hidden  rounded-lg shadow-lg">
                                <img className="object-cover w-full h-56" src="https://i.ibb.co/fVgXK5tZ/images-3.jpg" alt="" />
                                <div className="py-5 text-center">
                                    <p className="block text-xl font-bold " role="link">Abdur Rakib</p>
                                    <span className="text-sm ">Master Chef Halka</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`transition-all mx-3 duration-500 ease-in-out rounded-xl p-4 flex items-center justify-center text-2xl font-bold border  
                        ${activeIndex === 4 ? 'scale-110 z-20 blur-0 shadow-lg' : 'scale-95 blur-sm '}`}>
                            <div className="w-full max-w-xs overflow-hidden  rounded-lg shadow-lg">
                                <img className="object-cover w-full h-56" src="https://i.ibb.co/hJkG65nQ/Escoffier-graduate-Trenin-Nubiru-stands-proudly-smiling-in-an-Escoffier-kitchen-768.jpg" alt="" />
                                <div className="py-5 text-center">
                                    <p className="block text-xl font-bold " role="link">Moga Uddin</p>
                                    <span className="text-sm ">Master Chef Pro</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                </Swiper>
            </div>
        </div>
    );
};

export default ContinuousSwiper;
