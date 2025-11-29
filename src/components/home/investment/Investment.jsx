import img1 from './1.png'
import img2 from './2.png'
import img3 from './3.jpg'
import img4 from './4.jpg'

const data = [
    {
        id: 1,
        title: 'Real Estate',
        img: img1,
        up: 33.09,
        down: 3.52,
    },
    {
        id: 2,
        title: 'Crypto Tread',
        img: img2,
        up: 33.09,
        down: '',
    },
    {
        id: 3,
        title: 'Tourism and Hospitality',
        img: img3,
        up: 'Button',
        down: 'Button',
    },
    {
        id: 4,
        title: 'Aggriculture',
        img: img4,
        up: 'Button',
        down: 'Button',
    },
    {
        id: 5,
        title: 'Real Estate',
        img: img1,
        up: 33.09,
        down: 3.52,
    },
    {
        id: 6,
        title: 'Crypto Tread',
        img: img2,
        up: 33.09,
        down: '',
    },
    {
        id: 7,
        title: 'Tourism and Hospitality',
        img: img3,
        up: 'Button',
        down: 'Button',
    },
    {
        id: 8,
        title: 'Aggriculture',
        img: img4,
        up: 'Button',
        down: 'Button',
    },
]

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';

const Investment = () => {
    return (
        <div>
            <div>
                <div className='flex justify-between items-baseline-last py-12'>
                    <div className='w-1/2'>
                        <h6>Funds</h6>
                        <h2 className='text-4xl text-[#01081B] font-bold'>Investment Opportunities That Work for You.</h2>
                    </div>
                    <div className='flex gap-3'>
                        <button className='py-4 px-5 rounded-full border-2 border-gray-300 hover:bg-[#FA4C03] hover:border-none text-teal-500 transition-all duration-300'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
                                <path d="M2.82795 6.364L7.77795 1.414L6.36395 0L-4.57764e-05 6.364L6.36395 12.728L7.77795 11.314L2.82795 6.364Z" fill="#4D525F" />
                            </svg>
                        </button>
                        <button className='py-4 px-5 rounded-full border-2 border-gray-300 -scale-100 hover:bg-[#FA4C03] hover:border-none text-yellow-500 transition-all duration-300'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
                                <path d="M2.82795 6.364L7.77795 1.414L6.36395 0L-4.57764e-05 6.364L6.36395 12.728L7.77795 11.314L2.82795 6.364Z" fill="#4D525F" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div>
                    <div>
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination]}
                            className="mySwiper"
                        >
                            {
                                data && data.map((item, index) =>
                                    <SwiperSlide key={index}>
                                        <img src={item.img} alt="" />
                                    </SwiperSlide>
                                )
                            }
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Investment;