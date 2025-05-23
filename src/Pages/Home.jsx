import React from 'react';
import Banner from '../components/Banner';
import RecipeContainer from '../components/RecipeContainer';
import TodaySpecial from '../components/TodaySpecial';
import AutoPauseSwiper from '../components/AutoPauseSwiper';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <div className='lg:w-11/12 lg:mx-auto'>
                <RecipeContainer></RecipeContainer>
            </div>
            <div>
                <TodaySpecial></TodaySpecial>
            </div>
            <div>
                <AutoPauseSwiper></AutoPauseSwiper>
            </div>
        </div>
    );
};

export default Home;