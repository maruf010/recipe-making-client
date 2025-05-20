import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import RecipeCard from './RecipeCard';
import HomeCard from './HomeCard';





const RecipeContainer = ({ recipes }) => {
    console.log(recipes);

    const [displayRecipe, setDisplayRecipe] = useState([]);
    const [showAll, setShowAll] = useState(false)
    useEffect(() => {
        if (showAll) {
            setDisplayRecipe(recipes)
        }
        else {
            setDisplayRecipe(recipes.slice(0, 6))
        }
    }, [recipes, showAll]);

    return (
        <div className='py-12'>
            <h2 className='text-4xl font-bold text-center'> Top Recipes</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 mx-3 lg:mx-auto' >
                {
                    displayRecipe.map((singleRecipe, index) =>
                        <HomeCard key={index} singleRecipe={singleRecipe}>
                        </HomeCard>)
                }
            </div>
            <div className='flex justify-center'>
                <button
                    onClick={() => {
                        setShowAll(prev => !prev)
                        if (showAll) window.scrollTo({ top: 750, behavior: 'smooth' })
                    }}
                    className=" rounded relative inline-flex group items-center justify-center px-3.5 py-2 m-1 cursor-pointer border-b-4 border-l-2 active:border-purple-600 active:shadow-none shadow-lg bg-gradient-to-tr from-purple-600 to-purple-500 border-purple-700 text-white">
                    <span className="absolute w-0 h-0 transition-all duration-300 ease-out bg-white rounded-full group-hover:w-32 group-hover:h-32 opacity-10"></span>
                    <span className="relative"> {showAll ? 'Show Less' : <Link to='/allRecipe'>See All Recipes</Link>}</span>
                </button>
            </div>
        </div>
    );
};

export default RecipeContainer;