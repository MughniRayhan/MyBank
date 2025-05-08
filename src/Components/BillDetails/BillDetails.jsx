import React, { use, useEffect, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import { AuthContext } from '../../Provider/AuthProvider';

function BillDetails() {
    const {id} = useParams();
    const data = useLoaderData();
    const {balance,setBalance} = use(AuthContext);
    const [billData, setBillData] = useState([]);
 console.log(data)
    useEffect(()=>{
        const filterData = data.filter(d=>d.id == id);
        console.log("f",filterData)
        setBillData(filterData);
    },[data,id]);

  

  return (
    <div className='w-full flex justify-center bg-base-200 min-h-screen sm:px-[120px] py-10 px-5 '>
        {
            billData.map((bill)=><div key={bill.id} 
            className='flex flex-col md:flex-row sm:gap-8 gap-4 py-4 sm:py-0
             bg-white mt-10 shadow- items-center sm:px-10 px-4 rounded-2xl '>
              <div className='md:w-[40%] '>
              <div className='rounded border border-gray-400 p-8 relative'>
               <img className=' w-[200px]  ' src={bill.icon} alt="" />
               </div>
               <img className='relative -top-12 left-40 w-[100px]' src={bill.bill_icon} alt="" />
              </div>
                <div className=' sm:ml-5 md:w-[50%] w-full flex flex-col sm:gap-1 gap-2 sm:justify-start  justify-center'>
                <p className='font-bold sm:text-2xl text-xl'>{bill.organization}</p>
                <h4 className='italic  text-lg'>{bill.bill_type}</h4>
                <p className='text-base text-center sm:text-start'>Amount: <span className='font-semibold'>{bill.amount} BDT</span></p>
                <p className='text-sm mt-3'>Due Date: <span className='text-red-500'>{bill.date}</span></p>
                <button onClick={()=>setBalance(balance-`${bill.amount}`)} className='btn btn-primary hover:shadow duration-200 mt-2 w-full'>Pay Bill</button>
                </div>
            </div>)
        }
    </div>
  )
}

export default BillDetails