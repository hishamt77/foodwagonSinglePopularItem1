function OrderingGuide(props){
    return(
        <>
             <article className='flex flex-col  items-center'>
              <img className='w-27 h-28' src={props.image} alt="" />
              <div className='flex flex-col gap-2 items-center'>
                <h3 className='font-bold text-[#434343]'>{props.title}</h3>
                <p className='text-gray-500 text-center'>{props.description}</p>
              </div>
            </article>
        </>
    )
}
export default OrderingGuide;