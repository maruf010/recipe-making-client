import React from 'react';
import { Link, useNavigate } from 'react-router';

const HomeCard = ({ singleRecipe }) => {
    const { _id, likeCount, image, title, ingredients, instructions, time, cuisineType } = singleRecipe;
    const navigate = useNavigate();
    const truncateText = (text, wordLimit = 12) => {
        const words = text.split(' ');
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const handleShowMore = () => {
        navigate(`/recipe-details/${_id}`);
    };
    return (
        <div>
            <div className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
                <figure>
                    <img
                        className='h-60 w-full'
                        src={image}
                        alt="Coming Soon..." />
                </figure>
                <div className="space-y-4 p-5">
                    <h2 className="card-title">
                        {title}
                        <div className="badge badge-secondary">{cuisineType}</div>
                    </h2>
                    <p className="text-green-500">
                        Ingredients:{' '}
                        <span className='text-gray-500'>
                            {truncateText(ingredients)}
                            {ingredients.split(' ').length > 10 && (
                                <button onClick={handleShowMore} className="text-gray-400 underline  ml-1">Show more</button>
                            )}
                        </span>
                    </p>

                    <p className="text-green-500">
                        Instructions:{' '}
                        <span className='text-gray-500'>
                            {truncateText(instructions)}
                            {instructions.split(' ').length > 10 && (
                                <button onClick={handleShowMore} className="text-gray-400 underline ml-1">Show more</button>
                            )}
                        </span>
                    </p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">Duration : {time ? time : 0} min</div>
                        <Link to={`/recipe-details/${_id}`}>
                            <div className="badge bg-fuchsia-600 text-white font-medium">See Details</div>
                        </Link>
                        <div className="badge text-lg">❤️ {likeCount}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeCard;