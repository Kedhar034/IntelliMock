import React from 'react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import  PillNav  from '../Reactbits/PillNav';
import logo from '../assets/logo.png';




export const Navbar = () => {
    const [isLoggedIn,setisLoggedIn]= useState(true);


  return (



    <div className="flex items-center justify-between p-4 bg-transperant text-black bg-black text-white ">
      {/* <PillNav
        logo={logo}
        logoAlt="Company Logo"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Main', href: '/interview' },
          { label: 'Chat', href: '/chat' },
          { label: 'Contact', href: '/contact' }
        ]}
        activeHref="/"
        className="custom-nav"
        ease="power2.easeOut"
        baseColor="#000000"
        pillColor="#ffffff"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#000000"
      /> */}
      <div className="flex items-center gap-3">
                <img src={logo} alt="Company Logo" className="h-10 w-10 rounded-full" />
                <Link to='/' className="text-2xl font-bold cursor-pointer">
                    IntelliMock
                </Link>
      </div>

      <Link to='/interview' className="font-md font-medium color-white hover:bg-[#B02121] hover:text-white px hover:rounded-md px-4 py-2">
        Main
      </Link>
      <Link to='/chat' className="font-md font-medium color-white hover:bg-[#B02121] hover:text-white px hover:rounded-md px-4 py-2">
        Chat
      </Link>

      <div className="flex gap-10 mr-6">
        
        {/* <button className="text-md  font-medium hover:underline">
            {isLoggedIn ? "" : "Login" }
        </button>
        <button className="text-md font-medium hover:underline">
            {isLoggedIn ? "" : "Sign Up" }
        </button> */}
       
        { isLoggedIn ? (
            <Menu as="div" className="relative inline-block">
            <MenuButton className="mr-4 inline-flex w-full justify-center gap-x-2.5 rounded-md bg-white px-3 py-2 text-md font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-[#B02121] hover:text-white">
                Profile
                <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
            </MenuButton>

            <MenuItems
                transition
                className="absolute bg-white right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-grey-100 shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
                <div className="py-1">
                <MenuItem>
                    <button
                    href="#"
                    className="block  w-full px-4 py-2 text-md text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden hover:bg-[#B02121] hover:text-white"
                    >
                    Account settings
                    </button>
                </MenuItem>
                <MenuItem>
                    <button
                    href="#"
                    className="block w-full px-4 py-2 text-md text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden hover:bg-[#B02121] hover:text-white"
                    >
                    Support
                    </button>
                </MenuItem>
                <MenuItem>
                    <button
                    href="#"
                    className="block w-full px-4 py-2 text-md text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden hover:bg-[#B02121] hover:text-white"
                    >
                    License
                    </button>
                </MenuItem>
                <form action="#" method="POST">
                    <MenuItem>
                    <button
                        type="submit"
                        className="block w-full px-4 py-2 text-center text-md text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden hover:bg-[#B02121] hover:text-white"
                    >
                        Sign out
                    </button>
                    </MenuItem>
                </form>
                </div>
            </MenuItems>
            </Menu>
        ):(
            <>
            <button className="text-md font-medium hover:underline">Login</button>
            <button className="text-md font-medium hover:underline">Sign Up</button>
            </>
        )}
        
      </div>
    </div>
  );
};
