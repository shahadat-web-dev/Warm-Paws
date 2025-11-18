import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from "../Firebase/Firebase.config";
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
  const { createUser, setUser, updateUser } = useContext(AuthContext);
  const [nameError, setNameError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleGoogleSignin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => {
        const user = result.user;
        setUser(user);
        toast.success("Login Successful with Google");
        setTimeout(() => navigate('/'), 1500);
      })
      .catch(error => {
        console.error(error);
        toast.error(error.message);
      });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    } else {
      setNameError('');
    }

    createUser(email, password)
      .then(result => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            toast.success("Register Successfully");
            setTimeout(() => navigate('/'), 1500);
          })
          .catch(error => {
            console.log(error);
            setUser(user);
          });
      })
      .catch(error => {
        toast.error(error.message);
      });
  };

  return (
    <div className='flex justify-center items-center min-h-screen bg-[#4D9ABB]'>
      <div className="card bg-gradient-to-r from-[#077A7D] to-[#6FA4AF] w-full max-w-sm shadow-2xl py-5">
        <h2 className='font-semibold text-2xl text-center text-white'>Register your account</h2>

        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">

            <label className="label text-white">Name</label>
            <input name='name' type="text" className="input" placeholder="Name" required />
            {nameError && <p className='text-red-500'>{nameError}</p>}

            <label className="label text-white">Photo URL</label>
            <input name='photo' type="text" className="input" placeholder="Photo URL" required />

            <label className="label text-white">Email</label>
            <input name='email' type="email" className="input" placeholder="Email" required />

            <label className="label text-white">Password</label>
            <div className="relative">
              <input
                name='password'
                type={showPassword ? 'text' : 'password'}
                className="input pr-10"
                placeholder="Password"
                required
              />
              <span
                className="absolute top-1/2 right-10 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> :  <FaEyeSlash />}
              </span>
            </div>

            <button type='submit' className="btn btn-neutral mt-4">Register</button>

            {/* Google Sign */}
            <button 
              onClick={handleGoogleSignin}
              type="button"
              className="btn mt-2 bg-white text-black border-[#e5e5e5] flex items-center justify-center"
            >
              <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
              <span className="ml-2">Login with Google</span>
            </button>

            <p className='font-semibold text-white text-center pt-5'>
              Already Have An Account? <Link className='text-[#F9625D]' to='/auth/login'>Login</Link>
            </p>
          </fieldset>
        </form>
      </div>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default Register;
