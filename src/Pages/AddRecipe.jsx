import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../Context/AuthContext';

const AddRecipe = () => {
    const { user } = useContext(AuthContext)
    const email = user.email
    // console.log(email);

    const navigate = useNavigate();
    const handleAddRecipe = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newRecipe = Object.fromEntries(formData.entries())
        // console.log(newRecipe);
        // Add user email from context to newRecipe object
        newRecipe.email = email;
        newRecipe.likeCount = 0;
        //send to server
        fetch(`${import.meta.env.VITE_baseurl}/recipes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newRecipe)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.insertedId) {
                    Swal.fire({
                        title: "Recipe Added Successfully",
                        icon: "success"
                    });
                    // navigate to home page
                    navigate('/allRecipe');

                    // reset the form
                    // form.reset();
                }

            })
    };

    return (
        <div className="mx-3 lg:w-11/12 lg:mx-auto mb-5">
            <h1 className="text-3xl text-center mt-3 font-bold mb-10">Add Recipe now!</h1>
            <form onSubmit={handleAddRecipe}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Title</label>
                        <input name='title' type="text" className="input w-full" placeholder="Type Title" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Photo URL</label>
                        <input name='image' type="text" className="input w-full" placeholder="Photo URL" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Instructions</label>
                        <input name='instructions' type="text" className="input w-full" placeholder="Enter Instructions" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Ingredients</label>
                        <input name='ingredients' type="text" className="input w-full" placeholder="Enter Ingredients" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Select Cuisine Type</label>
                        <select name='cuisineType' type="text" className="input w-full" placeholder="Select Cuisine Type">
                            <option value="Italian">Italian</option>
                            <option value="Mexican">Mexican</option>
                            <option value="Indian">Indian</option>
                            <option value="Chinese">Chinese</option>
                            <option value="Others">Others</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label

                            className="label">Preparation Time</label>
                        <input name='time' type="number" className="input w-full" placeholder="Enter Preparation Time" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 md:col-span-2">
                        <label className="label">Categories</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            <label><input type="checkbox" name="categories" value="Breakfast" className="mr-2" />Breakfast</label>
                            <label><input type="checkbox" name="categories" value="Lunch" className="mr-2" />Lunch</label>
                            <label><input type="checkbox" name="categories" value="Dinner" className="mr-2" />Dinner</label>
                            <label><input type="checkbox" name="categories" value="Dessert" className="mr-2" />Dessert</label>
                            <label><input type="checkbox" name="categories" value="Vegan" className="mr-2" />Vegan</label>
                            <label><input type="checkbox" name="categories" value="Gluten-Free" className="mr-2" />Gluten-Free</label>
                        </div>
                    </fieldset>
                </div>
                <input type="submit" className='bg-green-500 text-white btn mt-4 w-full' value="Add Recipe" />
            </form>
            <Link to='/'>
                <button className="btn btn-primary mt-5 w-full">Back to Home</button>
            </Link>
        </div>
    );
};

export default AddRecipe;