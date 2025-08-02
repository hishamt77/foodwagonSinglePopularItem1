function RestaurantItems(props) {
    return (
        <>
            <article className='relative w-89 '>
                <img className='w-89 h-70 rounded-4xl object-cover' src={props.restImage} alt="" />
                <div className='flex flex-row items-center gap-1.5 absolute top-4 left-3 w-29 h-8 px-4 py-2 bg-[#F17228] text-white font-bold text-md rounded-lg'>
                    <img src="./images/icons/discount.png" alt="" />
                    <span>{props.restDisc}</span>
                </div>
                <div className='flex flex-row items-center gap-2 absolute top-4 left-35 w-20 h-8 px-3 py-2 bg-[#FFB30E] text-white font-bold text-md rounded-lg'>
                    <img src="./images/icons/clock.png" alt="" />
                    <span>Fast</span>
                </div>
                <div className='flex flex-col mt-6 gap-8'>
                    <div className='flex flex-row gap-6 '>
                        <img className='w-14 h-13' src={props.restLogoImage} alt="" />

                        <div className='flex flex-col'>
                            <h3 className='font-bold text-lg'>{props.restLogoTitle}</h3>
                            <div className='flex flex-row items-center text-[#FFB30E] gap-1'>
                                <img className='w-6 h-6' src="./images/icons/star.png" alt="" />
                                <span className='text-lg' >{props.rating}</span>
                            </div>
                        </div>
                    </div>
                    <span className={`${props.availColor} text-md font-bold px-4 py-2  rounded-3xl`}>
                        {props.availText}
                    </span>

                </div>
            </article>
        </>
    )
}
export default RestaurantItems;