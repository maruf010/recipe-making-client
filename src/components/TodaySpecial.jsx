import React from 'react';
import RunningBurger from './Animation/RunningBurger';
import Lottie from 'lottie-react';
import animation2 from '../assets/animation2.json';
import { Typewriter } from 'react-simple-typewriter';

const TodaySpecial = () => {
    return (

        <div className=" lg:w-11/12 lg:mx-auto mx-3 lg:flex justify-evenly my-10 items-center rounded-lg  shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)]">
            <div className=''>
                <RunningBurger></RunningBurger>
            </div>
            <div className="mt-10 lg:mt-0 text-center">
                <h3 className="text-3xl lg:text-5xl font-semibold sm:text-4xl bold-font">Today Special</h3>
                <p className="text-lg text-gray-500 my-3">Burger,Juice</p>
                <span className="text-red-600 text-4xl">
                    Limited  {' '}
                    <Typewriter
                        words={['Time', 'Offer']}
                        loop={0}
                        cursor
                        cursorStyle="|"
                        typeSpeed={70}
                        deleteSpeed={50}
                        delaySpeed={900}
                    />
                </span>
            </div>
            <div>
                <Lottie animationData={animation2}></Lottie>
            </div>
        </div>
    );
};

export default TodaySpecial;