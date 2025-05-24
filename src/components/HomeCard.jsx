import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';


const HomeCard = ({ singleRecipe }) => {
    const { _id, likeCount, image, title, ingredients, instructions, time, cuisineType } = singleRecipe;
    const navigate = useNavigate();
    const truncateText = (text, wordLimit = 13) => {
        const words = text.split(' ');
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const handleShowMore = () => {
        navigate(`/recipe-details/${_id}`);
    };

    useEffect(() => {
        AOS.init({
            duration: 700,
            once: true,
        });
    }, []);
    return (
        <div>
            <div data-aos="fade-down-right" data-aos-offset="100" className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
                <figure>
                    <img
                        className='h-60 lg:h-68 w-full'
                        src={image}
                        alt="Coming Soon..." />
                </figure>
                <div className="space-y-4 p-5">
                    <h2 className="card-title  md:text-2xl">
                        {title}
                        <div className="badge badge-secondary text-xl p-4 absolute -right-2 top-5">{cuisineType}</div>
                    </h2>
                    <div className="badge badge-outline 
                        text-[15px] md:text-lg p-4">Duration : {time ? time : 0} min</div>
                    <p className="text-green-500">
                        Ingredients:{' '}
                        <span className='text-gray-500'>
                            {truncateText(ingredients)}
                            {ingredients.split(' ').length > 10 && (
                                <button onClick={handleShowMore} className="text-blue-500 text-sm cursor-pointer   ml-1">Show more</button>
                            )}
                        </span>
                    </p>

                    <p className="text-green-500">
                        Instructions:{' '}
                        <span className='text-gray-500'>
                            {truncateText(instructions)}
                            {instructions.split(' ').length > 10 && (
                                <button onClick={handleShowMore} className="text-blue-500 text-sm cursor-pointer  ml-1">Show more</button>
                            )}
                        </span>
                    </p>
                    <div className="card-actions py-2 justify-end">
                        <div className='flex items-center gap-3'>
                            <Link to={`/recipe-details/${_id}`}>
                                <div className="badge bg-fuchsia-600 text-white  text-[15px] md:text-lg bold-font p-5 hover:bg-fuchsia-800 transition-colors delay-200 duration-300">See Details</div>
                            </Link>
                            <div className="text-lg md:text-xl lg:text-2xl mr-3">❤️ {likeCount}</div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HomeCard;