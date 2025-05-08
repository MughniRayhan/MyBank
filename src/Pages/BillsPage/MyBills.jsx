import React, { use, useEffect, useState } from 'react'
import { IoMdCheckbox } from "react-icons/io";
import { Link } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';
const billPromise = fetch("/billsdata.json").then((res)=>res.json())
function MyBills() {
  const bills = use(billPromise);
const {paidBills, filteredType, setFilteredType} = use(AuthContext);
const {type} = filteredType;
console.log(type)
  const [disabled,setDisabled] = useState(false);
 
  const filteredTypeData = bills.filter(f=>f.bill_type === type)
  console.log(filteredTypeData)
  return (
    <div className='sm:px-[160px] px-4 py-10 grid grid-cols-1 gap-4 bg-base-200'>
      {filteredTypeData.length>0 ? 
      <>
      {
        filteredTypeData.map((b)=>
       {const isPaid = paidBills.includes(b.id);
        return <div key={b.id} 
        className='border border-stone-200 rounded-xl sm:p-10 p-4 bg-white shadow flex lg:flex-row flex-col items-center lg:justify-between justify-center gap-2'>
          
          <img className='w-[150px]' src={b.icon}  alt="" />
          <p className='font-bold text-2xl'>{b.organization}</p>
          <h4 className='italic  text-xl'>{b.bill_type}</h4>
          <p className='text-lg'>Amount: <span className='font-semibold'>{b.amount}</span></p>
          <p className='text-lg text-center'>Due Date: <span className='text-red-500'>{b.date}</span></p>
          <Link to={`/bill/${b.id}`}>
          <button 
          onClick={()=>setDisabled(true)}
          className='btn btn-primary hover:shadow duration-200 '
          
          >
           Pay Bill
          </button>
          </Link>
          {isPaid ?
            <IoMdCheckbox className='text-green-600 text-2xl'/>
            :
            ""
          }
        </div>})
      }  
      </>
    :
    <div>
      {
      bills.map((b)=>
     {const isPaid = paidBills.includes(b.id);
      return <div key={b.id} 
      className='border border-stone-200 rounded-xl sm:p-10 p-4 bg-white shadow flex lg:flex-row flex-col items-center lg:justify-between justify-center gap-2'>
        
        <img className='w-[150px]' src={b.icon}  alt="" />
        <p className='font-bold text-2xl'>{b.organization}</p>
        <h4 className='italic  text-xl'>{b.bill_type}</h4>
        <p className='text-lg'>Amount: <span className='font-semibold'>{b.amount}</span></p>
        <p className='text-lg text-center'>Due Date: <span className='text-red-500'>{b.date}</span></p>
        <Link to={`/bill/${b.id}`}>
        <button 
        onClick={()=>setDisabled(true)}
        className='btn btn-primary hover:shadow duration-200 '
        
        >
         Pay Bill
        </button>
        </Link>
        {isPaid ?
          <IoMdCheckbox className='text-green-600 text-2xl'/>
          :
          ""
        }
      </div>})
    }  
    </div>
    }
    </div>
  )
}

export default MyBills          