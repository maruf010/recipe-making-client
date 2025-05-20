import React from 'react';
import Banner from '../components/Banner';
import { useLoaderData } from 'react-router';
import RecipeContainer from '../components/RecipeContainer';


const Home = () => {
    const recipes = useLoaderData()

    return (
        <div>
            <Banner></Banner>
                <div className='mx-5 lg:w-11/12 lg:mx-auto'>
                    <RecipeContainer recipes={recipes}></RecipeContainer>
                </div>
        </div>
    );
};

export default Home;