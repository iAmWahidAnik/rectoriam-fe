import React from 'react';

const Footer = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <div>
                <div className='grid grid-cols-4 gap-20'>
                    <div>
                        <div className='pb-20'>
                            <p className='font-bold uppercase text-3xl'>Logo</p>
                            <ul className='grid grid-cols-3 gap-5 pt-7'>
                                <li>Facebook</li>
                                <li>Instagram</li>
                                <li>Linkedin</li>
                                <li>Pinterest</li>
                            </ul>
                        </div>
                        <p className='font-semibold'>Install Our Mobile Apps & Get Reword</p>
                        <div className='flex gap-2 pt-6'>
                            <img className='h-12' src="https://static.vecteezy.com/system/resources/thumbnails/012/871/374/small/app-store-download-button-in-white-colors-download-on-the-apple-app-store-free-png.png" alt="" />
                            <img className='h-12' src="https://static.vecteezy.com/system/resources/previews/012/871/364/non_2x/google-play-store-download-button-in-white-colors-download-on-the-google-play-store-free-png.png" alt="" />
                        </div>
                        <div></div>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <h5 className='font-semibold'>Quick links</h5>
                        <h6>So gehts</h6>
                        <h6>Erfahrung</h6>
                        <h6>Aligner</h6>
                        <h6>Preise</h6>
                        <h6>Standorte</h6>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <h5 className='font-semibold'>Newz</h5>
                        <h6>Blog</h6>
                        <h6>FAQ</h6>
                        <h6>Lift Media</h6>
                        <h6>Offene Stellen</h6>
                        <h6>Presse kit</h6>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <h5 className='font-semibold'>Behandlung</h5>
                        <h6>Gratis Termin</h6>
                        <h6>Freunde einladen</h6>
                        <h6>Patienteninformationen</h6>
                    </div>
                </div>
                <div>
                    <ul className='flex gap-5 justify-between pt-20'>
                        <li>© 2025 Rectoriam. All rights reserved.</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Condition</li>
                        <li>Cookie Notice</li>
                        <li>Copyright Policy</li>
                        <li>Data Policy</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footer;