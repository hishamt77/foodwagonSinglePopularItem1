import { Link } from "react-router";

function PopularItems(props) {
  console.log(props.id)
  return (
    <>
      <article className='flex flex-col gap-4'>
       
        <Link   state={{ product: props }} to={"/popularItems/"+ props.id}><img src={props.image} alt="" /></Link>
        <div className='flex flex-col gap-1'>
          <h3 className='text-gray-800 font-bold'>{props.item}</h3>
          <div className='flex flex-row gap-1 items-center'>
            <img className='w-3' src="./images/icons/location.png" alt="" />
            <span className='text-[#FFB30E] text-md'>{props.place}</span>
          </div>
          <span className='text-gray-900 font-bold'>{props.price}</span>
        </div>
        <a className='text-sm font-bold inline-block py-2 bg-[#F17228] text-white rounded-lg w-60 text-center' href="#">{props.orderButton}</a>
      </article>

    </>
  )
}
export default PopularItems;