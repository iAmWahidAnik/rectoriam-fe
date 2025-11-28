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
                <div>
                    <h6>Funds</h6>
                    <h2>Investment Opportunities That Work for You.</h2>
                </div>
                <div>
                    <h1>Button</h1>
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
                                        {console.log(item.img)}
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