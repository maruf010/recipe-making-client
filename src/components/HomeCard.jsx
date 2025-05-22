import React from 'react';
import { Link } from 'react-router';

const HomeCard = ({ singleRecipe }) => {
    const {_id,likeCount, image, title, ingredients, instructions, time, cuisineType } = singleRecipe;
    return (
        <div>
            <div className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
                <figure>
                    <img
                        className='h-60 w-full'
                        src={image}
                        alt="Coming Soon..." />
                </figure>
                <div className="space-y-3 p-5">
                    <h2 className="card-title">
                        {title}
                        <div className="badge badge-secondary">{cuisineType}</div>
                    </h2>
                    <p className='text-fuchsia-500'>Ingredients: <span className='text-green-500'>{ingredients}</span></p>
                    <p className='text-fuchsia-500'>Instructions: <span className='text-green-500'>{instructions}</span></p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">Duration : {time ? time : 0} min</div>
                        <Link to={`/recipe-details/${_id}`}>
                            <div className="badge bg-fuchsia-600">See Details</div>
                        </Link>
                        <div className="badge text-lg">❤️ {likeCount}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeCard;