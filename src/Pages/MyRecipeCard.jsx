import React from 'react';
// import { BiLike, BiSolidLike } from 'react-icons/bi';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyRecipeCard = ({ recipe, recipes, setRecipes }) => {
    console.log(recipe);

    const { _id, image, title, ingredients, instructions, time, cuisineType, categories } = recipe;

    const handleDelete = (_id) => {
        console.log(_id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);

            if (result.isConfirmed) {

                fetch(`http://localhost:3000/recipes/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after delete', data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your recipe has been deleted.",
                                icon: "success"
                            });
                            //remove the recipe state
                            const remainingRecipes = recipes.filter(recipe => recipe._id !== _id);
                            setRecipes(remainingRecipes)
                        }
                    })
            }
        });

    };
    return (
        <div>
            <div key={recipe._id} recipe={recipe} className="card bg-base-100 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)] ">
                <figure>
                    <img
                        className='h-60 w-full'
                        src={image}
                        alt="Coming Soon" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {title}
                        <div className="badge badge-secondary">{cuisineType}</div>
                        <div className="badge badge-outline">{time ? time : 0} min</div>
                    </h2>
                    <div className="text-green-500">Category : <span className='text-fuchsia-600'>{categories} min</span></div>
                    <p>Ingredients: {ingredients}</p>
                    <p>Instructions: {instructions}</p>
                    <div className="card-actions justify-end">
                        <div onClick={() => handleDelete(_id)} className="badge badge-outline">Delete</div>
                        <Link to={`/update-recipe/${_id}`}>
                            <div className="badge badge-outline">Update</div>
                        </Link>
                        <Link to={`/recipe-details/${_id}`}>
                            <div className="badge badge-outline">See Details</div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyRecipeCard;