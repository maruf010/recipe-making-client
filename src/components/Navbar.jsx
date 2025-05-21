import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';
import { IoIosLogOut } from 'react-icons/io';

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext)
    // console.log(user);


    const navigate = useNavigate()
    const links = (
        <div className='flex flex-col lg:flex-row gap-3 pl-2'>
            <NavLink to='/' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>Home</NavLink>
            <NavLink to='/allRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>All Recipe</NavLink>
            <NavLink to='/addRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>Add Recipe</NavLink>
            <NavLink to='/myRecipe' className={({ isActive }) => (isActive ? 'text-red-500' : '')}>My Recipe</NavLink>
        </div>
    )
    const handleLogout = () => {
        logOut()
            .then(() => {
                toast.success('Logout successfully !', {
                    duration: 3000,
                    position: 'top-center',
                    style: {
                        background: '#fff',
                        color: '#333',
                    },
                    icon: '👏',
                })
                navigate('/signIn')
            })
            .catch((error) => {
                console.log(error)
            })
    }
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className=" lg:hidden p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul 
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-2">
                        {links}
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className='text-start cursor-pointer'
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                to='/signIn'
                                className='text-start cursor-pointer'
                            >
                                Login
                            </Link>
                        )}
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

            <div className='navbar-end font-three'>
                <div className='dropdown dropdown-end'>
                    <div
                        tabIndex={0}
                        role='button'
                        className='btn btn-ghost btn-circle avatar relative group'
                    >
                        <div className='w-10 rounded-full '>
                            {/* <img
                                    alt="uploading"
                                    src={`${user ? user.photoURL : "https://i.ibb.co.com/84TKBCHZ/user-icon-1024x1024-dtzturco.png"}`}
                                /> */}
                            <img alt='Login' src={user ? user.photoURL : "https://i.ibb.co.com/84TKBCHZ/user-icon-1024x1024-dtzturco.png"} />

                            {/* hover profile name */}
                            <div className='absolute top-full  transform -translate-x-1/2 mt-4 px-3 bg-fuchsia-700 text-white py-1 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap'>
                                <p>{user ? user.displayName : 'Please Login'}</p>
                            </div>
                        </div>
                    </div>
                    <ul
                        tabIndex={0}
                        className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'
                    >
                        <li>
                            {user ? (
                                <Link to='/profile' className='text-lg'>
                                    Profile
                                </Link>
                            ) : (
                                <Link to='/signIn' className='px-4 py-2 text-lg'>
                                    Login
                                </Link>
                            )}
                        </li>
                    </ul>
                </div>

                <div className='hidden md:flex font-three font-bold'>
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className='bg-white px-3 font-bold py-2 rounded-lg text-fuchsia-500 ml-4 border-2 hover:bg-fuchsia-500 hover:text-white cursor-pointer'
                        >
                            <IoIosLogOut />
                        </button>
                    ) : (
                        <Link
                            to='/signIn'
                            className='bg-white px-4 py-2 rounded-lg text-fuchsia-500 ml-4 border-2 hover:bg-fuchsia-500  cursor-pointer   hover:text-white'
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;