import React, { use } from 'react'
import { Link } from 'react-router';
const billPromise = fetch("/billsdata.json").then((res)=>res.json())
function MyBills() {
  const bills = use(billPromise);
  return (
    <div className='sm:px-[160px] px-4 py-10 grid grid-cols-1 gap-4 bg-base-200'>
      {
        bills.map((b)=><div key={b.id} 
        className='border border-stone-200 rounded-xl sm:p-10 p-4 bg-white shadow flex lg:flex-row flex-col items-center lg:justify-between justify-center gap-2'>
          
          <img className='w-[150px]' src={b.icon}  alt="" />
          <p className='font-bold text-2xl'>{b.organization}</p>
          <h4 className='italic  text-xl'>{b.bill_type}</h4>
          <p className='text-lg'>Amount: <span className='font-semibold'>{b.amount}</span></p>
          <p className='text-lg text-center'>Due Date: <span className='text-red-500'>{b.date}</span></p>
          <Link to={`/bill/${b.id}`}><button className='btn btn-primary hover:shadow duration-200 '>Pay Bill</button></Link>
        </div>)
      }
    </div>
  )
}

export default MyBills