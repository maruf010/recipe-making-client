import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const UpdateRecipe = ({ setIsModalOpen, recipe, recipes, setRecipes }) => {
    const { _id, title, image, instructions, ingredients, cuisineType, time, categories } = recipe;
    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedRecipes = Object.fromEntries(formData.entries())
        // console.log(updatedRecipes);

        fetch(`${import.meta.env.VITE_baseurl}/recipes/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedRecipes)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your Recipe has been Updated",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    const updatedList = recipes.map(r =>
                        r._id === _id ? { ...r, ...updatedRecipes } : r
                    );
                    setRecipes(updatedList);

                    setIsModalOpen(false)
                };
            });

    };
    return (
        <dialog className="modal w-full modal-open ">
            <div className="mx-5 lg:mx-auto lg:w-8/12 ">
                <div className=' p-2 shadow-[0px_0px_20px_0px_rgba(156,39,176,0.3),0px_0px_40px_0px_rgba(156,39,176,0.1)]'>
                    <h1 className=" bold-font text-3xl text-center font-bold mb-2 p-2 rounded-sm lg:mb-5 bg-fuchsia-500">Update Recipe Here</h1>
                    <form onSubmit={handleUpdate}>
                        <div className='grid grid-cols-2 gap-1 md:gap-2 lg:gap-4'>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Title</label>
                                <input name='title' defaultValue={title} type="text" className="input w-full" placeholder="Type Title" />
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Photo URL</label>
                                <input name='image' defaultValue={image} type="text" className="input w-full" placeholder="Photo URL" />
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Instructions</label>
                                <input name='instructions' defaultValue={instructions} type="text" className="input w-full" placeholder="Enter Instructions" />
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Ingredients</label>
                                <input name='ingredients' defaultValue={ingredients} type="text" className="input w-full" placeholder="Enter Ingredients" />
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Select Cuisine Type</label>
                                <select name='cuisineType' defaultValue={cuisineType} type="text" className="input w-full" placeholder="Select Cuisine Type">
                                    <option value="Italian">Italian</option>
                                    <option value="Mexican">Mexican</option>
                                    <option value="Indian">Indian</option>
                                    <option value="Chinese">Chinese</option>
                                    <option value="Others">Others</option>
                                </select>
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label">Preparation Time</label>
                                <input name='time' defaultValue={time} type="number" className="input w-full" placeholder="Enter Preparation Time" />
                            </fieldset>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-3 col-span-2">
                                <label className="label">Category</label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    <label>
                                        <input type="radio" name="categories" value="Breakfast" defaultChecked={categories === "Breakfast"} className="mr-2" />
                                        Breakfast
                                    </label>
                                    <label>
                                        <input type="radio" name="categories" value="Lunch" defaultChecked={categories === "Lunch"} className="mr-2" />
                                        Lunch
                                    </label>
                                    <label>
                                        <input type="radio" name="categories" value="Dinner" defaultChecked={categories === "Dinner"} className="mr-2" />
                                        Dinner
                                    </label>
                                    <label>
                                        <input type="radio" name="categories" value="Dessert" defaultChecked={categories === "Dessert"} className="mr-2" />
                                        Dessert
                                    </label>
                                    <label>
                                        <input type="radio" name="categories" value="Vegan" defaultChecked={categories === "Vegan"} className="mr-2" />
                                        Vegan
                                    </label>
                                    <label>
                                        <input type="radio" name="categories" value="Gluten-Free" defaultChecked={categories === "Gluten-Free"} className="mr-2" />
                                        Gluten-Free
                                    </label>
                                </div>
                            </fieldset>

                        </div>
                        <input type="submit" className='btn mt-4 w-full bg-green-500' value="Update Recipe" />
                    </form>
                    <button onClick={() => setIsModalOpen(false)} className="btn bg-red-500 mt-5 w-full">Cancel</button>
                </div>
            </div>
        </dialog>
    );
};

export default UpdateRecipe;