import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <div>
      <Navbar/>
      <div className='min-h-screen'>
        <Outlet/>
      </div>
      <Footer/>
    </div>
  );
};

export default AuthLayout;