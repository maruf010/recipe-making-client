import React, { useEffect } from 'react';
import { Link } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AuthContext } from '../Context/AuthContext';

const RecipeCard = ({ recipe }) => {
    // console.log(recipe);


    const { _id, likeCount, image, title, time, cuisineType, ingredients } = recipe;

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        });
    }, []);

    return (
        <div data-aos="fade-down-right" data-aos-offset="100" className="card bg-base-100 font-one shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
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
                        <div className="badge text-white bg-green-500 font-medium p-3 bold-font">See Details</div>
                    </Link>
                    <div className="badge shadow-[0px_0px_42px_-2px_rgba(57,57,61,0.35)]">❤️ {likeCount}</div>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;