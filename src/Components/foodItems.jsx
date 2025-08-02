function FoodItems(props){
    return(
        <>
          <article className='flex flex-col items-center gap-7'>
              <img className='rounded-full w-55' src={props.image} alt="" />
              <h5 className='text-gray-800 font-bold text-lg'>{props.title}</h5>
            </article>
        </>
    )
}
export default FoodItems