import React from 'react'

function Register() {
  return (
    <div  className='max-w-sm mx-auto mt-20 bg-base-200 border-base-300 rounded-box  border p-4 pb-8'>

    <h1 className="sm:text-4xl text-3xl font-bold text-center">Register now</h1> 
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto mt-8">
        <div className="card-body">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" />
            <div><a className="link link-hover">Forgot password?</a></div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </div>
      </div>
       </div>
  )
}

export default Register