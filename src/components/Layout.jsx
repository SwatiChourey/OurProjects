import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const { pathname } = useLocation(); 
  useEffect(() => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className=" manrope-regular min-h-screen flex flex-col antialiased font-sans">
      <div className="preloader fixed inset-0 z-50 bg-white flex items-center justify-center">
        <div className="loading-container">
          <div id="loading-icon"></div>
        </div>
      </div>

      <div id="magic-cursor">
        <div
          id="ball"
          className="w-6 h-6 rounded-full border border-gray-900 absolute pointer-events-none transition-transform duration-150 ease-out hidden lg:block"
        ></div>
      </div>

      <Header />

      <main id="content" className=" manrope-regular flex-grow w-full pt-20">
        <Outlet />
      </main>
    <div className='bg-gray-50'>
     <Footer />
    </div>
      
    </div>
  );
};

export default Layout;
