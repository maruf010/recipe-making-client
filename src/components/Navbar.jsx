import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';
import { IoIosLogOut } from 'react-icons/io';
import { Typewriter } from 'react-simple-typewriter';



const Navbar = () => {
    const { user, logOut } = useContext(AuthContext)

    const navigate = useNavigate()
    const links = (
        <div className='flex flex-col lg:flex-row gap-3  lg:gap-5 pl-2 text-[16px]'>
            <NavLink to='/'
                onClick={() => {
                    ; (prev) => !prev
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                }}

                className={({ isActive }) => (isActive ? 'text-red-500 lg:border-b lg:border-b-red-500  ' : 'hover:text-green-500 transition-colors delay-100 duration-200')}>Home</NavLink>
            <NavLink to='/allRecipe' className={({ isActive }) => (isActive ? 'text-red-500 lg:border-b lg:border-b-red-500 ' : 'hover:text-green-500 transition-colors delay-100 duration-200')}>All Recipe</NavLink>
            <NavLink to='/addRecipe' className={({ isActive }) => (isActive ? 'text-red-500 lg:border-b lg:border-b-red-500 ' : 'hover:text-green-500 transition-colors delay-100 duration-200')}>Add Recipe</NavLink>
            <NavLink to='/myRecipe' className={({ isActive }) => (isActive ? 'text-red-500 lg:border-b lg:border-b-red-500 ' : 'hover:text-green-500 transition-colors delay-100 duration-200')}>My Recipe</NavLink>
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

    //theme
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);
    // Toggle between light and dark
    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <div className="navbar shadow px-5 md:px-7 lg:py-4 lg:px-20 p-0 font-one bg-white/30 backdrop-blur-sm ">
            <div className="navbar-start">
                <div className="dropdown cursor-pointer font-one">
                    <div tabIndex={0} role="button" className=" lg:hidden p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content  rounded-box z-1 mt-3 w-48 p-2 shadow space-y-2 bg-gray-600 dark:text-white ">
                        {links}
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className='ml-2 pb-2 text-[16px] text-start cursor-pointer'
                            >
                                Logout
                            </button>
                        ) : (
                            <div className='space-y-2'>
                                <div>
                                    <Link
                                        to='/signIn'
                                        className='ml-2 pb-2 text-start cursor-pointer text-[16px]'
                                    >
                                        Login
                                    </Link>
                                </div>
                                <div>
                                    <Link
                                        to='/signUp'
                                        className='ml-2 pb-2 text-start cursor-pointer text-[16px]'
                                    >
                                        Register
                                    </Link>
                                </div>
                            </div>
                        )}
                    </ul>
                </div>

                <Link to='/'
                    onClick={() => {
                        ; (prev) => !prev
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="">
                    <span className="text-red-600 bold-font font-bold text-2xl md:text-3xl">
                        {' '}
                        <Typewriter
                            words={['RecipeBook',]}
                            loop={0}
                            cursor
                            cursorStyle="|"
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={800}
                        />
                    </span>

                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 bold-font">
                    {links}
                </ul>
            </div>


            <div className='navbar-end font-three'>
                {/* theme changer */}
                <div className='mr-4'>
                    <label className="swap swap-rotate " >
                        {/* this hidden checkbox controls the state */}
                        <button type="checkbox m-0"
                            onClick={toggleTheme}
                            className="theme-controller text-red-500"
                        />
                        {theme === 'light' ?
                            <svg
                                className="swap-off   h-8 w-8 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24">
                                <path
                                    d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                            </svg>
                            :
                            <svg
                                className="swap-off h-8 w-8 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24">
                                <path
                                    d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                            </svg>
                        }
                    </label>
                </div>

                {/* user rounded animated*/}
                <span className="relative flex">
                    <span
                        className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-fuchsia-400 opacity-100 ml-1 mt-1">
                    </span>
                    {/* user profile */}
                    <div className='dropdown dropdown-end duration-600 relative'>

                        <div
                            tabIndex={0}
                            role='button'
                            className='btn btn-ghost btn-circle avatar relative group'
                        >
                            <div className='w-10 rounded-full border border-fuchsia-500'>

                                <img alt='coming' src={user ? user.photoURL : "https://i.ibb.co.com/84TKBCHZ/user-icon-1024x1024-dtzturco.png"} />

                                {/* hover profile name */}
                                <div className='absolute top-full  transform -translate-x-1/2 mt-5 px-3 bg-fuchsia-700 text-white py-1 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap  right-0  -mr-15'>
                                    {user ? user.displayName : 'Please Login'}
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
                </span>

                <div className='hidden lg:flex font-two font-bold'>
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className='bg-white px-2 font-bold py-2 rounded-lg text-fuchsia-500 ml-4 border-2 hover:bg-fuchsia-500 hover:text-white cursor-pointer transition-colors delay-100 duration-200'
                        >
                            <IoIosLogOut size={20} />
                        </button>
                    ) : (
                        <div className='flex'>
                            <div>
                                <Link
                                    to='/signIn'
                                    className='bg-fuchsia-500 px-4 py-2 rounded-lg hover:text-fuchsia-500 ml-4 
                                    border-2 border-fuchsia-500 transition-colors delay-100 duration-200 hover:border-2 hover:bg-white cursor-pointer   text-white'
                                >
                                    Login
                                </Link>
                            </div>
                            <div>
                                <Link
                                    to='/signUp'
                                    className='bg-white px-4 py-2 rounded-lg text-fuchsia-500 ml-4 border-2 hover:bg-fuchsia-500  cursor-pointer   transition-colors delay-100 duration-200 hover:text-white'
                                >
                                    Register
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;