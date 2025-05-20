import React from 'react';

const HomeCard = ({ singleRecipe }) => {
    const { image, title, ingredients, instructions, time, cuisineType } = singleRecipe;
    return (
        <div>
            <div className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
                <figure>
                    <img
                        className='h-56 w-full'
                        src={image}
                        alt="Coming Soon..." />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {title}
                        <div className="badge badge-secondary">{cuisineType}</div>
                    </h2>
                    <p>Ingredients: {ingredients}</p>
                    <p>Instructions: {instructions}</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{time ? time : 0} min</div>
                        <div className="badge badge-outline">See Details</div>
                        <div className="badge badge-outline">Like</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeCard;