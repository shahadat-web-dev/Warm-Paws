import React, { useRef, useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { sendPasswordResetEmail } from 'firebase/auth';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const emailRef = useRef(null);
  const { auth, signIn } = useContext(AuthContext);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from || '/';

  const handleLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then(() => {
        toast.success('Login Successfully 🎉');
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1500);
      })
      .catch((error) => {
        setError(error.message);
        toast.error('Invalid email or password!');
      });
  };

  const handleForgotPassword = () => {
    const email = emailRef.current.value;

    if (!email) {
      toast.error('Please enter your email first!');
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success('Password reset email sent!');
        
        setTimeout(() => {
          window.open('https://mail.google.com/', '_blank');
        }, 1000);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#4D9ABB]">
      <div className="card bg-gradient-to-r from-[#077A7D] to-[#6FA4AF] w-full max-w-sm shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center text-white">
          Login your account
        </h2>
        <form onSubmit={handleLogIn} className="card-body">
          <fieldset className="fieldset">
            <label className="label text-white">Email</label>
            <input
              ref={emailRef}
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />

            <label className="label text-white">Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                className="input pr-10"
                placeholder="Password"
                required
              />
              <span
                className="absolute top-1/2 right-10 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>

            <Link navigate='https://mail.google.com/'
              type="button"
              onClick={handleForgotPassword}
              className="hover:underline cursor-pointer text-white text-start mt-2"
            >
              Forgot password?
            </Link>

            {error && <p className="text-red-500">{error}</p>}
            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
            <p className="font-semibold text-white text-center pt-5">
              Don’t Have An Account?{' '}
              <Link className="text-[#F9625D]" to="/auth/register">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
        <ToastContainer position="top-center" autoClose={1500} />
      </div>
    </div>
  );
};

export default Login;
