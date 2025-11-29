import invBanner from ".././../../assets/B1.png"

const InvestBanner = () => {
    return (
        <div className="relative my-24">
            <img className="w-full" src={invBanner} alt="" />
            <div className="absolute bottom-20 left-[150px] text-white">
                <div className="">
                    <p className="uppercase">Lets Invest Now</p>
                    <h3 className='text-[42px] font-semibold w-2/3 leading-12'>Invest Smart Today, Secure Your Tomorrow’s Financial Freedom</h3>
                    <div className='flex gap-5 my-8'>
                        <button className="py-3 px-7 bg-[#FA4C03] rounded-md text-white">Invest Now</button>
                        <div className='flex gap-2 my-3'>
                            <button>Become an Agent</button>
                            <svg className='h-6 text-white'
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 25 25"
                            >
                                <path
                                    style={{ fill: "#FFFFFF" }}
                                    d="m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvestBanner;
