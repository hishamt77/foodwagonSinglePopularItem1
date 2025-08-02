import { Link } from "react-router";

function Header(){
    return(
        <>
         <header className='h-20'>
        <div className='container mx-auto flex flex-row justify-between items-center gap-55 h-full  px-2 md:px-6 md:gap-10 '>
          <div>
            <Link to="/">
              <img className='w-49' src="/images/logos/foodwagon.png" alt="" />
            </Link>
          </div>
          <div className='flex flex-row items-center gap-1 md:gap-3'> 
            <span className='text-sm font-bold md:text-base'>Deliver to:</span>
            <img className='w-3' src="/images/icons/location.png" alt="" />
            <span className='text-gray-800 text-sm md:text-base'>Current Location</span>
            <span className='text-sm font-bold md:text-base'>Mohammadpur Bus Stand, Dhaka</span>
          </div>
          <div className='flex flex-row items-center gap-8'>
            
              <div className='flex flex-row items-center gap-2'>
                <img className='w-5' src="/images/icons/search.png" alt="" />
                <span className='text-sm font-bold md:text-base'>Search Food</span>
              </div>
              
                <button  className='w-30 h-12 flex flex-row items-center gap-3 px-6 py-4 rounded-lg  font-semibold shadow-md hover:shadow-lg transition'>
                  <img src="/images/icons/user.png" alt="" />
                  <span className='text-yellow-500'>Login</span>
                </button>
              
            
          </div>
        </div>
      </header>
        </>
    )
}
export default Header;