
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


const MainLayout = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className='bg-[#FFFDF0]'>
        <div className='container mx-auto min-h-screen px-3'>
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;