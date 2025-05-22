import React from 'react';
import { Link } from 'react-router';

const RecipeCard = ({ recipe }) => {
    // console.log(recipe);
    const { _id, likeCount, image, title, time, cuisineType,ingredients } = recipe;

    return (
        <div className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
            <figure>
                <img
                    className='h-56 w-full'
                    src={image}
                    alt="Coming Soon..." />
            </figure>
            <div className="card-body space-y-3">
                <h2 className="card-title">
                    {title}
                    <div className="badge text-white bg-fuchsia-600">{cuisineType}</div>
                </h2>
                <p className='font-medium'>Ingredients: <span className='text-green-400'>{ingredients}</span></p>
                {/* <p className='font-medium'>Instructions: <span className='text-green-400'>{instructions}</span></p> */}
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">{time ? time : 0} min</div>
                    <Link to={`/recipe-details/${_id}`}>
                        <div className="badge text-white bg-green-500 font-medium">See Details</div>
                    </Link>
                    <div className="badge shadow-[0px_0px_30px_0px_rgba(163,48,134,0.7)]">❤️ {likeCount}</div>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;