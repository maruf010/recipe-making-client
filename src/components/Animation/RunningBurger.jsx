import React from 'react';
import burger from '../../assets/runningBurger.json'
import Lottie from 'lottie-react';

const RunningBurger = () => {
    return (
        <Lottie animationData={burger}
            // style={{ width: 200, height: 200 }}
        ></Lottie>
    );
};

export default RunningBurger;