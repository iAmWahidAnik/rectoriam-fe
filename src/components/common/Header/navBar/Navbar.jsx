import React from 'react';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center py-4 min-h-12'>
            <div>
                <p className='font-bold'>Rectoriam</p>
            </div>
            <div>
                <ul className='flex gap-4 font-semibold'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Opportunities</li>
                    <li>Sectors</li>
                    <li>Updates</li>
                </ul>
            </div>
            <div>
                <button className='py-2 px-4 bg-[#FA4C03] rounded-full text-white'>Make Money</button>
            </div>
        </div>
    );
};

export default Navbar;