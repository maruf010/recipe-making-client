import React, { useContext, useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import Lottie from 'lottie-react';
import loveLike from '../assets/like.json'
import AOS from 'aos';
import 'aos/dist/aos.css';




const RecipeDetails = () => {
    const { _id, email, title, likeCount, image, cuisineType, time, instructions, ingredients, categories } = useLoaderData();
    const [likes, setLikes] = useState(likeCount);
    const { user } = useContext(AuthContext);

    const handleLike = async () => {
        if (user.email === email) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "You can't like your own recipe!",
            });
            return;
        }

        const res = await fetch(`${import.meta.env.VITE_baseurl}/recipes/${_id}`, { method: "PATCH" });
        if (res.ok) setLikes(likes + 1);
    };

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);


    return (
        <div data-aos="fade-down-right" data-aos-offset="200" className='font-three w-11/12 mx-auto py-10 md:py-5 lg:py-0'>
            <section className="min-h-screen">
                <div className="container flex items-center gap-10  mx-auto sm:py-12 lg:py-12 lg:flex-row flex-col-reverse">
                    {/* details */}
                    <div className="w-full text-center rounded-sm  lg:text-left p-5 lg:p-10 shadow-[0px_0px_32px_-15px_rgba(245,0,255,0.5)]">
                        <p className='md:text-xl mb-3 text-green-500'><span className='text-pink-500 bold-font'>{likes}</span> people interested in this recipe</p>
                        <h1 className="bold-font text-2xl md:text-5xl font-bold leading-none sm:text-5xl">
                            Title: {title}
                        </h1>


                        <div className='my-4 '>
                            <span className='mr-2 text-xl font-medium text-blue-600  p-1'>Cuisine Type :</span>

                            <a className="relative px-5 py-2 font-medium text-white group">
                                <span className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform translate-x-0 -skew-x-12 bg-purple-500 group-hover:bg-purple-700 group-hover:skew-x-12"></span>
                                <span className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform skew-x-12 bg-purple-700 group-hover:bg-purple-500 group-hover:-skew-x-12"></span>

                                <span className="absolute bottom-0 left-0 hidden w-10 h-20 transition-all duration-100 ease-out transform -translate-x-8 translate-y-10 bg-purple-600 -rotate-12"></span>
                                <span className="absolute bottom-0 right-0 hidden w-10 h-20 transition-all duration-100 ease-out transform translate-x-10 translate-y-8 bg-purple-400 -rotate-12"></span>
                                <span className="relative">{cuisineType}</span>
                            </a>
                        </div>
                        <p className="mt-6 text-lg text-gray-500">
                            <span className='text-green-500'>Category : </span> {categories}
                        </p>
                        <div className='space-y-2 mt-5'>
                            <p className='text-lg font-medium'>Time : <span className='text-green-500'>{time} min</span></p>
                            <p className="mt-6 mb-4 text-lg text-gray-500">
                                <span className='text-green-500'>Instructions : </span> {instructions}
                            </p>
                            <p className='text-lg font-medium'>Ingredients : <span className='text-green-600'>{ingredients}</span></p>
                        </div>
                        <div className="mt-5 flex flex-col-reverse  space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start gap-2">

                            <Link to='/' onClick={() => {
                                (prev => !prev)
                                window.scrollTo({ top: 0, behavior: 'smooth' })
                            }} className="rounded-md px-6 py-2.5 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium border-indigo-600 text-indigo-600 ">
                                <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-indigo-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                                <span className="relative text-indigo-600 transition duration-300 group-hover:text-white ease">Back to Home</span>
                            </Link>

                            <Link to="/allRecipe" className="px-7 py-3 relative rounded group  text-white font-medium inline-block">
                                <span className="absolute top-0 left-0 w-full h-full rounded opacity-50 filter blur-sm bg-gradient-to-br from-purple-600 to-blue-500"></span>
                                <span className="h-full w-full inset-0 absolute mt-0.5 ml-0.5 bg-gradient-to-br filter group-active:opacity-0 rounded opacity-50 from-purple-600 to-blue-500"></span>
                                <span className="absolute inset-0 w-full h-full transition-all duration-200 ease-out rounded shadow-xl bg-gradient-to-br filter group-active:opacity-0 group-hover:blur-sm from-purple-600 to-blue-500"></span>
                                <span className="absolute inset-0 w-full h-full transition duration-200 ease-out rounded bg-gradient-to-br to-purple-600 from-blue-500"></span>
                                <span className="relative">More Recipes</span>
                            </Link>
                            <button
                                onClick={handleLike}
                                className="hover:bg-blue-800 transition-colors delay-200 duration-300 flex justify-center items-center  text-white  rounded cursor-pointer px-4 text-lg bg-blue-500"
                            ><Lottie
                                style={{ width: 50, height: 50 }}
                                animationData={loveLike}></Lottie>
                                <span className='pr-3 '>{likes}</span>
                            </button>
                        </div>
                    </div>
                    {/* image form */}
                    <div className="flex flex-col mx-auto lg:max-w-md xl:max-w-lg">
                        <img src={image} alt="Coming" className="w-full h-80 md:h-auto md:w-5/6 mx-auto rounded-xl " />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RecipeDetails;