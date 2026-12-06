"use client"
import React, { useContext, useState } from 'react';
import Link from 'next/link';
import styles from "./page.module.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from 'next/navigation';
import { AppContext } from '../context/AppContext';

export default function Login() {
  const router = useRouter();
  const { login, loading } = useContext(AppContext);
  const [error, setError] = useState('');
  const [loguser, setLoguser] = useState({ 
    phone: "",
    email:""
   });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(loguser);
      toast.success("Check your email for your code.", { position: "top-center" });

      // Save separately
      sessionStorage.setItem("verifyPhone", loguser.phone || "");
      sessionStorage.setItem("verifyEmail", loguser.email || "");

      router.push('/otp');
    } catch (err) {
      if (err.code === 'ECONNABORTED' || err.code === 'ETIMEDOUT' || !err.response || err.response.status >= 500) {
        setError('The sign-in service is temporarily unavailable. Please try again.');
      } else {
        const message = err.response.data?.error || err.response.data?.message;
        setError(typeof message === 'string' ? message : 'Unable to request a code. Please check your email address.');
      }
    }
  };

  return (
    <main className={`flex flex-col w-full items-center justify-center min-h-screen ${styles.main}`}>
      <ToastContainer />
      <div className={`bg-white rounded-[10px] ${styles.log}`}>
        <div className={`flex items-center justify-between ${styles.spc}`}>
          <h2 className="text-black lg:text-[30px] text-[20px] font-semibold">
            Log in to your account
          </h2>
          <img
            src="/img/signup.svg"
            alt="People illustration"
            className="lg:w-[200px] lg:h-[200px] w-[150px] h-[150px] object-contain"
          />
        </div>

        <form className="flex flex-col gap-[40px] items-center" onSubmit={handleSubmit}>
          <input
            className={`border border-black outline-0 px-3 py-2 rounded w-full text-black text-[20px] ${styles.emal}`}
            value={loguser.email}
            onChange={(e) => setLoguser({ ...loguser, email: e.target.value })}
            aria-label="Email address"
            autoComplete="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <div className='flex flex-col gap-[30px]'>
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white font-semibold rounded-full transition ${styles.btn} ${
                loading ? 'bg-blue-500 animate-pulse' : 'bg-[#01A2D9] hover:bg-[#1d4ed8]'
              }`}>
              {loading ? "Sending code..." : "Login"}
            </button>
            {error && <p role="alert" className="text-center text-sm text-red-700">{error}</p>}

            <div className='flex items-center justify-center gap-[10px]'>
              <hr className='w-[5vw]'/>
              <p className="text-black text-sm">
                New user? <Link href="/signup"><span className='text-blue-600'>Register Now</span></Link>
              </p>
              <hr className='w-[5vw]'/>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}