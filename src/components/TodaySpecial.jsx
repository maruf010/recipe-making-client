import React from 'react';
import RunningBurger from './Animation/RunningBurger';
import Lottie from 'lottie-react';
import animation2 from '../assets/animation2.json'

const TodaySpecial = () => {
    return (

            <div className=" lg:w-11/12 lg:mx-auto mx-5 lg:flex justify-evenly my-10 items-center   shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)]">
                <div className=''>
                    <RunningBurger></RunningBurger>
                </div>
                <div className="mt-10 lg:mt-0 text-center">
                    <h3 className="text-3xl lg:text-5xl font-semibold sm:text-4xl">Today Special</h3>
                    <p className="text-lg text-gray-500 my-3">Burger,Juice</p>
                    <p className='text-red-600 text-4xl'>Limited Time Offer</p>
                </div>
                <div>
                    <Lottie animationData={animation2}></Lottie>
                </div>
            </div>
    );
};

export default TodaySpecial;