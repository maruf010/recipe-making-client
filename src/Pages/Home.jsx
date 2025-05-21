import React from 'react';
import Banner from '../components/Banner';
import RecipeContainer from '../components/RecipeContainer';
import TodaySpecial from '../components/TodaySpecial';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <div className='mx-5 lg:w-11/12 lg:mx-auto'>
                <RecipeContainer></RecipeContainer>
            </div>
            <div>
                <TodaySpecial></TodaySpecial>
            </div>
        </div>
    );
};

export default Home;