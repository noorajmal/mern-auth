import React, { useContext } from 'react';
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';



function Navbar() {
  const navigate = useNavigate()
  const { userData, backendUrl, setUserData, setIsLoggedin } = useContext(AppContext)

  const sendVerificationEmail = async () => {
    try {
      axios.defaults.withCredentials = true
      const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if (data.success) {
        navigate('/email-verify')
        toast.success(data.message)
      }
      else {
        toast.error(data.message)
      }
    }
    catch (error) {
      toast.error(error.message)

    }
  }

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true
      const { data } = await axios.post
        (backendUrl + '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(null)
      navigate('/')

    } catch (error) {
      toast.error(error.message)
    }
  }
  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6
    sm:px-24 absolute top-0'>

      <img src={assets.logo} alt="" className='w-28 sm:w-32' />
      {userData ? <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group'>
        {userData.name[0].toUpperCase()}
        <div className='absolute hidden group-hover:block right-0 mt-2 z-10 text-black rounded shadow-md'>
          <ul  className='list-none bg-gray-100 text-sm min-w-[150px] rounded-md overflow-hidden'>
            {!userData.isAccountVerified && <li onClick={sendVerificationEmail} className='py-2 px-3 hover:bg-gray-200 cursor-pointer text-red-600'>verify email</li>}

            <li onClick={logout} className='py-2 px-3 hover:bg-gray-200 cursor-pointer text-gray-700'>
              logout
            </li>
          </ul>



        </div>
      </div> :
        <button onClick={() => navigate('/login')}
          className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100'>login</button>}
    </div>
  );
}

export default Navbar;
