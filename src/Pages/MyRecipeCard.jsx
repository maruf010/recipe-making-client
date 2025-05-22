import React, { useState } from 'react';
import Swal from 'sweetalert2';
import UpdateRecipe from '../components/UpdateRecipe';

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
                        <div className="badge badge-outline">{recipe.time} min</div>
                    </h2>
                    <div className="text-green-500">Category: <span className='text-fuchsia-600'>{recipe.categories}</span></div>
                    <p>Ingredients: {recipe.ingredients}</p>
                    <p>Instructions: {recipe.instructions}</p>

                    <div className="card-actions justify-end items-center space-x-2">
                        <div className='text-lg'>❤️ {recipe.likeCount}</div>
                        <div onClick={() => handleDelete(recipe._id)} className="badge badge-outline cursor-pointer">Delete</div>
                        <div onClick={() => setIsModalOpen(true)} className="badge badge-outline cursor-pointer">Update</div>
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
