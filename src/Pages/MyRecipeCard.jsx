import React, { useState } from 'react';
import Swal from 'sweetalert2';
import UpdateRecipe from '../components/UpdateRecipe';
import { MdDelete } from 'react-icons/md';
import { FaEdit } from 'react-icons/fa';

const MyRecipeCard = ({ recipe, recipes, setRecipes }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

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
                fetch(`http://localhost:3000/recipes/${_id}`, {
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

    return (
        <div>
            <div className="card bg-base-100 shadow-lg">
                <figure>
                    <img className='h-60 w-full' src={recipe.image} alt="Coming Soon" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {recipe.title}
                        <div className="badge badge-secondary">{recipe.cuisineType}</div>
                    </h2>
                    <div className="badge badge-outline">{recipe.time} min</div>
                    <div className="text-green-500">Category: <span className='text-fuchsia-600'>{recipe.categories}</span></div>
                    <p className="text-green-500">Ingredients: <span className='text-gray-500'>{recipe.ingredients}</span></p>
                    <p className="text-green-500">Instructions: <span className='text-gray-500'>{recipe.instructions}</span></p>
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
