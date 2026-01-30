import React from 'react';
import { assets } from '../assets/assets';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Header() {

const {userData, backendUrl}=useContext(AppContext)
const navigate = useNavigate();

const handleVerifyEmail = async () => {
  try {
    axios.defaults.withCredentials = true;
    const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp');
    if (data.success) {
      toast.success('OTP sent to your email');
      navigate('/email-verify');
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};


  return (
    <div className='flex flex-col items-center mt-20 px-4 text-center text-gray-800'>
      <img src={assets.header_img} alt="" className='w-36 h-36 rounded-full mb-6'/>
      <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>
        Hey {userData? userData.name: "Developers"}! <img className='w-8 aspect-square' src={assets.hand_wave} alt=""/>
        </h1>
      <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our app</h2>
      <p className='mb-8 max-w-md'>lets start with a quick product tour and we have you up and running in no time</p>
      {userData && !userData.isAccountVerified && (
        <button onClick={handleVerifyEmail} className='border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all'>Verify Email</button>
      )}
      {userData && userData.isAccountVerified && (
        <button className='border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all'>get started</button>
      )}
    </div>
  );
}

export default Header;
