import React, { useState } from 'react';
import Swal from 'sweetalert2';
import UpdateRecipe from '../components/UpdateRecipe';
import { MdDelete } from 'react-icons/md';
import { FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router';

const MyRecipeCard = ({ recipe, recipes, setRecipes }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    const handleDelete = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${import.meta.env.VITE_baseurl}/recipes/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
                            const remaining = recipes.filter(r => r._id !== _id);
                            setRecipes(remaining);
                        }
                    });
            }
        });
    };
    const truncateText = (text, wordLimit = 13) => {
        const words = text.split(' ');
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const handleShowMore = () => {
        navigate(`/recipe-details/${recipe._id}`);
    };

    return (
        <div>
            <div className="card bg-base-100 shadow-lg bold-font">
                <figure>
                    <img className='h-60 w-full' src={recipe.image} alt="Coming Soon" />
                </figure>
                <div className=" space-y-2 p-5">
                    <h2 className="card-title text-2xl">
                        {recipe.title}
                        <div className="badge font-one badge-secondary">{recipe.cuisineType}</div>
                    </h2>
                    <div className="badge badge-outline">{recipe.time} min</div>
                    <div className="text-green-500">Category: <span className='text-fuchsia-600'>{recipe.categories}</span></div>

                    <p className="text-green-500">
                        Ingredients:{' '}
                        <span className='text-gray-500'>
                            {truncateText(recipe.ingredients)}
                            {recipe.ingredients.split(' ').length > 12 && (
                                <button onClick={handleShowMore} className="text-blue-500 text-[12px]  cursor-pointer  ml-1">Show more</button>
                            )}
                        </span>
                    </p>

                    <p className="text-green-500">
                        Instructions:{' '}
                        <span className='text-gray-500'>
                            {truncateText(recipe.instructions)}
                            {recipe.instructions.split(' ').length > 12 && (
                                <button onClick={handleShowMore} className="text-blue-500 text-[12px]  cursor-pointer ml-1">Show more</button>
                            )}
                        </span>
                    </p>

                    <p className='border border-dashed text-gray-400'></p>
                    <div className="card-actions justify-end items-center space-x-4">
                        <div className='text-xl'>❤️ {recipe.likeCount}</div>
                        <div onClick={() => handleDelete(recipe._id)} className=" cursor-pointer text-red-500"><MdDelete size={25} /></div>
                        <div onClick={() => setIsModalOpen(true)} className=" cursor-pointer"><FaEdit size={25} />
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <UpdateRecipe
                    recipe={recipe}
                    setIsModalOpen={setIsModalOpen}
                    setRecipes={setRecipes}
                    recipes={recipes}>
                </UpdateRecipe>
            )}
        </div>
    );
};

export default MyRecipeCard;
