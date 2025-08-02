function DiscountFoods(props){
    return(
        <>
          <article className='relative w-89 h-75'>
              <img className='w-89 h-75 rounded-4xl object-cover' src={props.image} alt="" />
              <div className='flex flex-row items-center absolute top-54 left-0 w-35 h-21 px-5 py-3 bg-[#FFB30E] text-white font-bold text-lg rounded-xl'>
                <span className='text-6xl '>{props.discount}</span>
                <div className='flex flex-col items-start text-center leading-none'>
                  <span className='text-3xl font-bold mt-3 '>%</span>
                  <span className='text-lg'>Off</span>
                </div>
              </div>
              <div className='flex flex-col gap-4 mt-8'>
                <h3 className='font-bold text-2xl text-gray-800'>{props.title}</h3>
                <span className='w-51 font-bold text-xl text-[#F17228] px-4 py-2 bg-[#F1722826] rounded-xl'>{props.text}</span>
              </div>
            </article>
        </>
    )
}
export default DiscountFoods;