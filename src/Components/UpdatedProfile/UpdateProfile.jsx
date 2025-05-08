import React, { use, useState } from 'react'
import { AuthContext } from '../../Provider/AuthProvider'

function UpdateProfile() {
    const {user,updateUser,setUser} = use(AuthContext);
    const [errorMsg,setErrorMsg] = useState('');
const handleUpdate = (e) =>{
    e.preventDefault();
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;

    setErrorMsg('');

    updateUser({displayName:name,  photoURL: photoUrl })
    .then(()=>{
      setUser({...user,displayName:name,  photoURL: photoUrl});
    })
    .catch((error)=>{
      setErrorMsg(error.message);
      setUser(user);
    })
}

  return (
   
      <div className='flex justify-center items-center flex-col py-20 gap-3'>
      <img className='w-[200px] rounded-full' src={`${user ? user.photoURL : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}`} alt="" />
      <h3 className='font-semibold text-xl'>Name: {`${user? user.displayName : ''}`}</h3>
      <div className='card mt-5 bg-base-200'>
      <form onSubmit={handleUpdate} className='card-body '>
      <fieldset className="fieldset">
        <label className="label">Name</label>
        <input type="text" name='name' className="input" placeholder="Name" required/>

        <label className="label">Photo-URL</label>
        <input type="text" name='photoUrl' className="input" placeholder="Photo-URL" required/>

        <button type='submit' className='btn btn-secondary mt-5'>Update</button>
        </fieldset>
      </form>
      </div>
    </div>
  )
}

export default UpdateProfile