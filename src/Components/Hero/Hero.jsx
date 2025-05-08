import React from 'react'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Link } from 'react-router';

var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    cssEase: "ease-in-out",
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    pauseOnFocus: true,
};

const  SlideList = [
    {
        id: 1,
        img: "/images/slide-1.jpg",
        title:"Bank Anytime, Anywhere",
        description:" Manage your accounts, transfer funds, and pay bills from the comfort of your home or on the go with our secure mobile and online banking services."
    },
    {
        id: 2,
        img: "/images/slide-2.png",
        title:"Smart Financial Solutions",
        description:" From savings and investments to personal and home loans, MyBank offers tailored solutions to help you achieve your financial goals faster."
    },
    {
        id: 3,
        img: "/images/slide-3.jpg",
        title:"Your Security, Our Priority",
        description:" We use advanced encryption and fraud detection technology to ensure your personal and financial information stays safe and protected at all times."
    },
];


function Hero() {
  return (
    <div className='  bg-base-200 w-full mx-auto pb-10'>
                  <Slider {...settings}>
                 {SlideList.map((data)=>(
                    <div key={data.id}>
                        <div className=' grid grid-cols-1 sm:grid-cols-2 pt-12 px-8 place-items-center w-full'>
                     <div className=' flex flex-col justify-center gap-4 ml-8 sm:pt-8   text-center sm:text-left order-2 sm:order-1   '>
                  <h1 className='text-2xl sm:text-6xl lg:text-7xl font-bold'>{data.title}</h1>
                  <p className='text-sm text-secondary py-4'>{data.description}</p>
                <Link to='/bill'> <button className='btn btn-primary'>Pay Bill</button></Link>
                     </div>
                     <div className='order-1 sm:order-2'>
                         <img src={data.img}  alt="" className='w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] object-contain '/>
                     </div>
                     </div>
                    </div>

                   ))}
                 </Slider>
          </div>
  )
}

export default Hero