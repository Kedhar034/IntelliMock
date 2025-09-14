import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import logo from '../assets/logo.png';

export const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Track scroll position for home page scroll effect
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Check login status on mount
    fetch('http://localhost:8000/api/auth/status', { credentials: 'include' })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Not authenticated');
      })
      .then((data) => {
        setIsLoggedIn(data.loggedIn);
        setUser(data.user);
      })
      .catch(() => {
        setIsLoggedIn(false);
        setUser(null);
      });
  }, []);

  useEffect(() => {
    // Only add scroll event listener on home page
    if (location.pathname === '/') {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', handleScroll);
      // Set initial scrollY
      handleScroll();

      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      // On other pages, reset scrollY
      setScrollY(1000); // > 50 so dark background is always applied
    }
  }, [location.pathname]);

  const handleSignOut = () => {
    fetch('http://localhost:8000/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    })
      .then((res) => res.json())
      .then(() => {
        setIsLoggedIn(false);
        setUser(null);
        window.location.href = '/';
      })
      .catch((err) => {
        console.error('Logout error:', err);
      });
  };

  // Determine navbar classes based on page and scroll
  const isHomePage = location.pathname === '/';
  const transparentAtTop = isHomePage && scrollY <= 50;

  return (
    <div
      className={`fixed w-full top-0 left-0 z-50 flex items-center justify-between p-4 text-white transition-colors duration-300 ${
        transparentAtTop
          ? 'bg-transparent'
          : 'bg-black bg-opacity-90 shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <img src={logo} alt="Company Logo" className="h-10 w-10 rounded-full" />
        <Link to="/" className="text-2xl font-bold cursor-pointer">
          IntelliMock
        </Link>
      </div>

      {!isLoggedIn ? (
        <>
          <Link
            to="/login"
            className="font-md font-medium text-white hover:bg-[#B02121] px-4 py-2 rounded-md"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="font-md font-medium text-white hover:bg-[#B02121] px-4 py-2 rounded-md"
          >
            Register
          </Link>
        </>
      ) : (
        <Menu as="div" className="relative inline-block">
          <MenuButton className="mr-4 inline-flex w-full justify-center gap-x-2.5 rounded-md bg-white px-3 py-2 text-md font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-[#B02121] hover:text-white">
            {user?.username || 'Profile'}
            <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
          </MenuButton>

          <MenuItems className="absolute bg-white right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-grey-100 shadow-lg outline-1 outline-black/5">
            <div className="py-1">
              <MenuItem>
                <button className="block w-full px-4 py-2 text-md text-gray-700 hover:bg-[#B02121] hover:text-white">
                  Account settings
                </button>
              </MenuItem>
              <MenuItem>
                <button className="block w-full px-4 py-2 text-md text-gray-700 hover:bg-[#B02121] hover:text-white">
                  Support
                </button>
              </MenuItem>
              <MenuItem>
                <button className="block w-full px-4 py-2 text-md text-gray-700 hover:bg-[#B02121] hover:text-white">
                  License
                </button>
              </MenuItem>
              <MenuItem>
                <button
                  onClick={handleSignOut}
                  className="block w-full px-4 py-2 text-center text-md text-gray-700 hover:bg-[#B02121] hover:text-white"
                >
                  Sign out
                </button>
              </MenuItem>
            </div>
          </MenuItems>
        </Menu>
      )}
    </div>
  );
};
