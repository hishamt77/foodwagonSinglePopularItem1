
import './App.css'
import DiscountFoods from './Components/discountFoods'
import FoodItems from './Components/foodItems'
import Footer from './Components/footer'
import Header from './Components/header'
import OrderingGuide from './Components/orderingGuide'
import PopularItems from './Components/popularItems'
import RestaurantItems from './Components/restaurantItems'
import Coreservices from './Components/services'
// Only the single product page for popular items has been added
function App() {
  {/*-------------------- discount items component---------------------------------- */ }
  const discountFoodItems = [
    {
      id: 1,
      img: "https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/discount-item-4.png",
      discount: 15,
      title: "Greys Vage",
      text: "6 Days Remaining"
    },
    {
      id: 2,
      img: "https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/discount-item-2.png",
      discount: 10,
      title: "Greys Vage",
      text: "6 Days Remaining"
    },
    {
      id: 3,
      img: "https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/discount-item-1.png",
      discount: 25,
      title: "Greys Vage",
      text: "7 Days Remaining"
    },
    {
      id: 4,
      img: "https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/discount-item-3.png",
      discount: 20,
      title: "Greys Vage",
      text: "8 Days Remaining"
    }]
  {/*-------------------How it works section-----------------------------*/ }
  const orderSteps = [
    {
      id: 1,
      iconImage: "./images/icons/map.png",
      step: "Select location",
      note: [
        "Choose the location where your ",
        "food will be delivered"
      ]
    },
    {
      id: 2,
      iconImage: "./images/icons/order.png",
      step: "Choose order",
      note: [
        "Check over hundreds of menus to ",
        "pick your favorite food"
      ]
    },
    {
      id: 3,
      iconImage: "./images/icons/Invoice.png",
      step: "Pay advanced",
      note: [
        "It's quick, safe, and simple. Select ",
        "several methods of payment"
      ]
    },
    {
      id: 4,
      iconImage: "./images/icons/Donut.png",
      step: "Enjoy meals",
      note: [
        "Food is made and delivered directly ",
        "to your home.."
      ]
    }
  ]
  {/*----------------popular items--------- */ }
  const topItems = [
    {
      id: 1,
      itemImage: "/images/Thumbnails/cheeseBurger.png",
      title: "Cheese Burger",
      location: "Burger Arena",
      itemPrice: "$3.88",
      buttonText: "Order Now",
      descriptions:"A classic cheeseburger made with a juicy grilled beef patty, topped with melted cheddar cheese, crisp lettuce, fresh tomatoes, onions, pickles, and a touch of our signature burger sauce — all served on a toasted sesame seed bun.Perfectly satisfying and full of flavor, this burger is a timeless favorite!",
    },
    {
      id: 2,
      itemImage: "/images/Thumbnails/toffeCake.png",
      title: "Toffe’s Cake",
      location: "Top Sticks",
      itemPrice: "$4.00",
      buttonText: "Order Now",
   descriptions: "Indulge in the rich, buttery goodness of Toffee’s Cake — a soft and moist vanilla sponge layered with creamy toffee frosting and drizzled with luscious caramel sauce.Each bite melts in your mouth, combining the sweetness of toffee with a hint of crunch from caramelized sugar bits. A perfect treat for dessert lovers!",
    },
    {
      id: 3,
      itemImage: "/images/Thumbnails/dancake.png",
      title: "Dancake",
      location: "Cake World",
      itemPrice: "$1.99",
      buttonText: "Order Now",
       descriptions:"Dancake is a delightful, soft, and spongy cake known for its classic taste and smooth texture. Baked to perfection, it features a light buttery flavor with just the right touch of sweetness — making it a perfect snack for any time of the day.Whether enjoyed with tea or served as a dessert, Dancake brings a comforting homemade feel in every bite.",
    },
    {
      id: 4,
      itemImage: "/images/Thumbnails/crispySandwitch.png",
      title: "Crispy Sandwitch",
      location: "Fastfood Dine",
      itemPrice: "$3.00",
      buttonText: "Order Now",
    descriptions:"Crispy Sandwich is a deliciously golden, toasted sandwich loaded with flavorful fillings and a satisfying crunch in every bite. Packed with fresh veggies, melted cheese, and your choice of protein, it's the perfect balance of crispy on the outside and juicy on the inside.Ideal for a quick lunch or evening snack, this sandwich is sure to satisfy your cravings!",
    },
    {
      id: 5,
      itemImage: "/images/Thumbnails/thaiSoup.png",
      title: "Thai  Soup",
      location: "Foody man",
      itemPrice: "$2.79",
      buttonText: "Order Now",
     descriptions:"Thai Soup is a fragrant and flavorful dish made with a blend of lemongrass, galangal, kaffir lime leaves, and chili. This aromatic broth is often combined with fresh vegetables, tender chicken or prawns, and a splash of coconut milk to create a perfect harmony of spicy, sour, sweet, and savory tastes.Warm, comforting, and rich in Thai tradition, this soup is a perfect appetizer or light meal.",
    },
  ]
  //--------------- featured reataurants----------
  const restItems = [{
    id: 1,
    disRestItems: "20% off",
    imgRestItem: "./images/Thumbnails/foodWorld.png",
    logoRestItem: "./images/logos/foodWorld.png",
    logoTitle: "Foodworld",
    starRating: "46",
    availabilityColor: "text-[#F17228] bg-[#fdeadf] w-41",
    availablilityText: "Opens tomorrow"
  },
  {
    id: 2,
    disRestItems: "15% off",
    imgRestItem: "./images/Thumbnails/pizzaHub.png",
    logoRestItem: "./images/logos/pizzaHub.png",
    logoTitle: "PizzaHub",
    starRating: "40",
    availabilityColor: "text-[#F17228] bg-[#fdeadf] w-41",
    availablilityText: "Opens tomorrow"
  },
  {
    id: 3,
    disRestItems: "10% off",
    imgRestItem: "./images/Thumbnails/donutsHut-1.png",
    logoRestItem: "./images/logos/donutsHut-1.png",
    logoTitle: "Donuts hut",
    starRating: "20",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"
  },
  {
    id: 4,
    disRestItems: "15% off",
    imgRestItem: "./images/Thumbnails/donutsHut-2.png",
    logoRestItem: "./images/logos/donutsHut-2.png",
    logoTitle: "Donuts hut",
    starRating: "50",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"

  },
  {
    id: 5,
    disRestItems: "10% off",
    imgRestItem: "./images/Thumbnails/rubyTuesday.png",
    logoRestItem: "./images/logos/rubyTuesday.png",
    logoTitle: "Ruby Tuesday",
    starRating: "26",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"
  },
  {
    id: 6,
    disRestItems: "25% off",
    imgRestItem: "./images/Thumbnails/friedChicken.png",
    logoRestItem: "./images/logos/kfc.png",
    logoTitle: "Ruby Tuesday",
    starRating: "53",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"
  },
  {
    id: 7,
    disRestItems: "10% off",
    imgRestItem: "./images/Thumbnails/redSquare.png",
    logoRestItem: "./images/logos/redSquare.png",
    logoTitle: "Red Square",
    starRating: "45",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"
  },
  {
    id: 8,
    disRestItems: "10% off",
    imgRestItem: "./images/Thumbnails/tacoBell.png",
    logoRestItem: "./images/logos/tacoBell.png",
    logoTitle: "Taco Bell",
    starRating: "35",
    availabilityColor: "text-[#79B93C] bg-[#ebf5e2] w-30",
    availablilityText: "Open now"
  }





  ]
  // search by food
  const food = [{
    id: 1,
    foodImg: "./images/Thumbnails/pizza.png",
    text: "pizza"
  },
  {
    id: 2,
    foodImg: "./images/Thumbnails/burger.png",
    text: "Burger"
  },
  {
    id: 3,
    foodImg: "./images/Thumbnails/noodles.png",
    text: "Noodles"
  },
  {
    id: 4,
    foodImg: "./images/Thumbnails/sub-sandiwch.png",
    text: "Sub-sandiwch"
  },
  {
    id: 5,
    foodImg: "./images/Thumbnails/chowmein.png",
    text: "Chowmein"
  },
  {
    id: 6,
    foodImg: "./images/Thumbnails/steak.png",
    text: "Steak"
  }
  ]
  // services
  const service = [{
    id: 1,
    serviceImg: "./images/icons/dailyDiscount.png",
    titleLine1: "Daily",
    titleLine2: "Discounts"

  },
  {
    id: 2,
    serviceImg: "./images/icons/liveTracing.png",
    titleLine1: "Live",
    titleLine2: "Tracing"

  },
  {
    id: 3,
    serviceImg: "./images/icons/quickDelivery.png",
    titleLine1: "Quick",
    titleLine2: "Delivery"

  }]


  return (
    <>
      {/* <Header /> */}
      <main>
        {/* ----------------------main section-------------------------------------------------- */}
        <section className='bg-yellow-500 h-155 flex flex-row items-center '>

          <div className='px-50 py-33'>
            <h1 className='font-bold text-6xl text-white'>Are you starving?</h1>
            <p className='text-md py-4 text-[#504F4F]'>Within a few clicks, find meals that are accessible near you</p>
            <div className='bg-white h-49 w-214 rounded-xl mt-8'>
              <div className='flex flex-row items-center gap-8 px-6 py-3'>
                <button className='hover:shadow-lg transition w-37 h-10 flex flex-row items-center gap-3 px-6 py-3 bg-[#F1722826] rounded-xl'>
                  <img className='w-6' src="./images/icons/delivery.png" alt="" />
                  <span className='text-[#F17228] text-sm font-bold'>Delivery</span>
                </button>
                <button className='w-4 flex flex-row items-center gap-3 hover:shadow-lg transition'>
                  <img src="./images/icons/pickup.png" alt="" />
                  <span className='text-gray-600 text-sm font-bold'>Pickup</span>
                </button>
              </div>
              <hr className="border-t border-gray-100 mx-6 mt-6" />
              <div className='p-6 flex flex-row items-center gap-4'>
                <div className='flex flex-row items-center bg-gray-100 gap-1 rounded-sm'>
                  <img className='w-5 h-5 px-1' src="./images/icons/address.png" alt="" />
                  <input className='w-148 h-12 ' type="text" placeholder='Enter Your Address' />
                </div>
                <button className='hover:shadow-lg transition w-50 h-15 bg-[#F17228] flex flex-row items-center gap-1 py-5 px-10 rounded-lg'>
                  <img className='w-4 h-4' src="./images/icons/smsearch.png" alt="" />
                  <span className='text-white font-bold'>Find Food</span>
                </button>
              </div>
            </div>
          </div>

          <div className="w-[600px] h-[620px] relative overflow-hidden">
            <img
              className="absolute bottom-[-200px]  w-full h-100% "
              src="https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/hero-header.png"
              alt=""
            />
          </div>

        </section>
        {/*-------------------- discount items component---------------------------------- */}
        <section className='container mx-auto'>
          <div className='grid grid-cols-4 gap-4 mt-20 '>
            {
              discountFoodItems.map(disFood => (
                <DiscountFoods
                  key={disFood.id}
                  image={disFood.img}
                  discount={disFood.discount}
                  title={disFood.title}
                  text={disFood.text}
                />
              ))
            }
          </div>
        </section>
        {/*-------------------How it works section-----------------------------*/}
        <section className="bg-[#fff7f0] mt-50 h-130">
          <h2 className=' text-[#F17228] py-20 text-center font-bold text-4xl'>How does it work</h2>
          <div className='grid grid-cols-4 gap-8 ml-79 mr-70'>

            {
              orderSteps.map(process => (
                <OrderingGuide
                  key={process.id}
                  image={process.iconImage}
                  title={process.step}
                  description={process.note}
                />
              ))

            }

          </div>
        </section>

        {/*----------------popular items--------- */}
        <section>
          <div >
            <h2 className='text-center text-3xl font-bold mt-20'> Popular items</h2>
            <div className='flex flex-row gap-31  items-center'>
              <button><img className='w-25 h-25 ml-4 ' src="./images/icons/leftArrow.png" alt="" /></button>
              <div className='grid grid-cols-5 gap-4 py-22 container mx-auto'>
                {
                  topItems ?(
                  topItems.map(BestSellers => (
                    <PopularItems
                      key={BestSellers.id}
                       id={BestSellers.id} 
                      image={BestSellers.itemImage}
                      item={BestSellers.title}
                      place={BestSellers.location}
                      price={BestSellers.itemPrice}
                      orderButton={BestSellers.buttonText}
                      textDescription={BestSellers.descriptions}
                    />
                  ))): (
                    <span>No Product to display</span>
                  )
                }
              </div>
              <button><img className='w-25 h-25 mr-5' src="./images/icons/rightArrow.png" alt="" /></button>
            </div>

          </div>
        </section>
        {/*----------------- featured restaurants  ------------------- */}
        <section className='container mx-auto'>
          <h2 className='text-center text-3xl font-bold mt-20'>Featured Restaurants</h2>
          {/* space-y-16 : distance between 2 set of grids */}
          <div className='grid grid-cols-4 gap-1 mt-22 space-y-16'>
            {


              restItems.map(items => (
                <RestaurantItems
                  key={items.id}
                  restDisc={items.disRestItems}
                  restImage={items.imgRestItem}
                  restLogoImage={items.logoRestItem}
                  restLogoTitle={items.logoTitle}
                  rating={items.starRating}
                  availColor={items.availabilityColor}
                  availText={items.availablilityText}

                />
              ))
            }

          </div>
          <button className='mx-auto block'>
            <div className='px-12 py-3 flex flex-row bg-[#ffb30e] rounded-xl items-center text-white gap-2 font-bold'>
              <span>View All</span>
              <img className='w-2 h-3' src="./images/icons/rightArrow-xsm.png" alt="" />
            </div>
          </button>
        </section>
        {/* -------------------------search by food--------------------- */}
        <section className='container mx-auto mt-40'>
          <div className=' flex flex-row justify-between items-center '>
            <h2 className='font-bold text-4xl text-gray-900'>Search by Food</h2>
            <div className='flex flex-row gap-7 justify-center items-center '>

              <a href="#" className='flex flex-row justify-center items-center gap-3'>

                <span className='text-[#FFB30E] font-bold '>View All</span>
                <img className=' h-4' src="./images/icons/rightArrow-sm-yellow.png" alt="" />
              </a>
              <button>
                <div className='flex flex-row items-center justify-center'>
                  <img className='w-19 h-19' src="./images/icons/rightArrow.png" alt="" />
                  <img className='w-19 h-19' src="./images/icons/leftArrow.png" alt="" />
                </div>
              </button>
            </div>
          </div>
          <div className='grid grid-cols-6 mt-22 gap-9 space-y-13'>

            {
              food.map(searchByFood => (
                <FoodItems
                  key={searchByFood.id}
                  image={searchByFood.foodImg}
                  title={searchByFood.text}
                />
              ))
            }
          </div>
        </section>
        {/*------------------------------ services------------------------- */}
        <section className="bg-[#FEEFD0] py-20 h-200 ">
          <div className="max-w-6xl mx-auto grid grid-cols-3 gap-12 bg-white rounded-4xl shadow-lg px-12 py-10 text-center">
            {
              service.map((highlights, index) => (
                <Coreservices
                  key={highlights.id}
                  image={highlights.serviceImg}
                  line1={highlights.titleLine1}
                  line2={highlights.titleLine2}
                  isLast={index === service.length - 1}
                />
              ))
            }
          </div>
          <div className="relative w-full  mt-35">
            {/* Yellow background image */}
            <img src="https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/cta-one-bg.png" alt="" className="w-full object-cover " />

            {/* Phone image on top */}
            <div className='absolute top-0 left-0 w-full h-full flex items-center justify-center gap-35 px-10'>
              <img
                src="./images/Thumbnails/phone.png"
                alt="Phone"
                className=" w-150 h-130 md:w-auto mt-16"
              />
              <div className=" text-left flex flex-col gap-4  ">
                <h1 className='text-[#FFB30E] font-bold text-5xl'>Install the app</h1>
                <p className='text-[#827E7E] text-sm'>It's never been easier to order food. Look for the <br /> finest  discounts and you'll be lost in a world of <br /> delectable food.</p>
                <div className='flex flex-row gap-2'>
                  {/* google plauy */}
                  <a
                    href="#"
                    className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition duration-200 w-fit"
                  >
                    <img
                      className="w-6 h-6"
                      src="./images/logos/playStore.png"
                      alt="Google Play"
                    />
                    <div className="text-left leading-tight">
                      <span className="text-[10px] text-gray-500 font-medium tracking-wider">
                        GET IT ON
                      </span>
                      <h3 className="text-base font-semibold text-gray-900 leading-tight">
                        Google Play
                      </h3>
                    </div>
                  </a>
                  {/* apple */}
                  <a
                    href="#"
                    className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition duration-200 w-fit"
                  >
                    <img
                      className="w-6 h-6"
                      src="./images/logos/appleStore.png"
                      alt="Apple Store"
                    />
                    <div className="text-left leading-tight">
                      <span className="text-[10px] text-gray-500 font-medium tracking-wider">
                        Download on the
                      </span>
                      <h3 className="text-base font-semibold text-gray-900 leading-tight">
                        App Store
                      </h3>
                    </div>
                  </a>
                </div>

              </div>
            </div>

          </div>

        </section>

        {/* ------------------------------menu showcase--------------------- */}
        <section className='mt-90 container mx-auto'>
          {/* ///////////////////////////////////////////////////////////////// */}
          {/* crispy sandwitch */}
          <article className="flex justify-center mt-4">
            <div className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-[1500px] w-full mt-4 mb-3 min-h-[400px] ">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Text Section */}
                <div className="p-6 flex flex-col justify-center items-center">
                  <div className="mt-5">
                    <h2 className="leading-tight text-4xl font-bold text-[#353535] w-100 ">
                      Best deals <span className="text-[#FFB30E]">Crispy Sandwiches</span>
                    </h2>
                    <p className="text-gray-600 mt-3 w-100">
                      Enjoy the large size of sandwiches. Complete
                      perfect slice of sandwiches.
                    </p>
                  </div>
                  <div className="mr-40 mt-6 lg:mt-20 sm:mt-4">
                    <button className=" px-12 py-3 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
                      <div className='flex flex-row items-center justify-center gap-2'>
                        <span>PROCEED TO ORDER </span>
                        <img src="./images/icons/rightArrow-sm.png" alt="" />
                      </div>
                    </button>
                  </div>
                </div>
                {/* Image Section */}
                <div className="h-full">
                  <img
                    src="./images/Thumbnails/rightSandwitch.png"
                    alt="card"
                    className="w-240 h-100 rounded-r-lg"
                  />
                </div>
              </div>
            </div>
          </article>


          {/* fried chicken */}
          <article className="flex justify-center mt-20">
            <div className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-[1500px] w-full mt-4 mb-3 min-h-[400px] ">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Image Section */}
                <div className="h-full">
                  <img
                    src="./images/Thumbnails/leftChicken.png"
                    alt="card"
                    className="w-240 h-100 rounded-r-lg"
                  />
                </div>
                {/* Text Section */}
                <div className="p-6 flex flex-col justify-center items-center">
                  <div className="mt-5">
                    <h2 className="leading-tight text-4xl font-bold text-[#353535] w-100 ">
                      Celebrate  parties
                      with  <span className="text-[#FFB30E]">Fried Chicken</span>
                    </h2>
                    <p className="text-gray-600 mt-3 w-100">
                      Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out
                      best deals for fried chicken.
                    </p>
                  </div>
                  <div className="mr-40 mt-6 lg:mt-20 sm:mt-4">
                    <button className=" px-12 py-3 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
                      <div className='flex flex-row items-center justify-center gap-2'>
                        <span>PROCEED TO ORDER </span>
                        <img src="./images/icons/rightArrow-sm.png" alt="" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PIZZA */}
          <article className="flex justify-center mt-20">
            <div className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-[1500px] w-full mt-4 mb-3 min-h-[400px] ">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Text Section */}
                <div className="p-6 flex flex-col justify-center items-center">
                  <div className="mt-5">
                    <h2 className="leading-tight text-4xl font-bold text-[#353535] w-100 ">
                      Best deals <span className="text-[#FFB30E]">Crispy Sandwiches</span>
                    </h2>
                    <p className="text-gray-600 mt-3 w-100">
                      Pair up with a friend and enjoy the
                      hot and crispy pizza pops. Try it
                      with the best deals.
                    </p>
                  </div>
                  <div className="mr-40 mt-6 lg:mt-20 sm:mt-4">
                    <button className=" px-12 py-3 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
                      <div className='flex flex-row items-center justify-center gap-2'>
                        <span>PROCEED TO ORDER </span>
                        <img src="./images/icons/rightArrow-sm.png" alt="" />
                      </div>
                    </button>
                  </div>
                </div>
                {/* Image Section */}
                <div className="h-full">
                  <img
                    src="./images/Thumbnails/rightPizza.png"
                    alt="card"
                    className="w-240 h-100 rounded-r-lg"
                  />
                </div>
              </div>
            </div>
          </article>
          {/* ///////////////////////////////////////////////////////////////////////// */}
        </section>
        {/* footer section */}
        <section className="relative mt-34">
          {/* Image */}
          <img src="./images/Thumbnails/footer.png" alt="" className="w-full h-auto" />
           <div className="absolute inset-0 flex flex-col justify-center items-center gap-16">
          {/* Text on Top of Image */}
          <h1 className=" flex items-center justify-center text-white text-4xl font-bold  ">
            Are you ready to order with the best deals?
          </h1>         
            <button className=" px-12 py-3  text-white rounded-md hover:bg-yellow-600 transition bg-[#f17228]">
              <div className='flex flex-row items-center justify-center gap-2 '>
                <span className='text-white font-bold'>PROCEED TO ORDER </span>
                <img src="./images/icons/rightArrow-sm.png" alt="" />
              </div>
            </button>
          </div>
        </section>

      </main>
{/* <Footer/> */}
    </>
  )
}
export default App
