import { useEffect } from "react";
import { Link, useLocation } from "react-router";

function SinglePopularFood(){
    const location = useLocation();
  const { product } = location.state;
   useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  console.log(location.state)

  return (
    <>
     <section className="container mx-auto py-25 mt-20 grid grid-cols-2 gap-12 items-center">
                <img className="w-150 h-120" src={product.image} alt="" />
                <div>
                    <h1 className="text-3xl mb-4 font-semibold">{product.item}</h1>
                    <span className="text-2xl">{product.price}</span>
                    <br />
                     <span className='text-gray-400 text-md'>{product.place}</span>
                    <p className="mt-8 text-xl text-gray-900 ">{product.textDescription}</p>
                    <Link to="/"><button className="bg-orange-500 w-full mt-8 py-2 text-white">Order Now</button></Link>
                </div>
            </section>
    </>
   
  );
};

export default SinglePopularFood;