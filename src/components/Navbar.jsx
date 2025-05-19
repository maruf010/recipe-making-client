import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const links = (
        <>
            <NavLink to='/' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>Home</NavLink>
            <NavLink to='/allRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>All Recipe</NavLink>
            <NavLink to='/addRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>Add Recipe</NavLink>
            <NavLink to='/myRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>My Recipe</NavLink>
        </>
    )
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <Link to='/'
                    onClick={() => {
                        ; (prev) => !prev
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="btn btn-ghost text-xl">RecipeBook</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-6">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn">Button</a>
            </div>
        </div>
    );
};

export default Navbar;