function Footer(){
    return(
        <>
        <section className="bg-gray-900 text-white py-10 ">
  <div className="max-w-screen-xl mx-auto px-6">
    {/* Top Cities Section */}
    <h3 className="text-lg font-semibold mb-6">Our top cities</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      
        <ul className="space-y-2">
          <li>San Francisco</li>
          <li>Miami</li>
          <li>San Diego</li>
          <li>East Bay</li>
          <li>Long Beach</li>
        </ul>
        <ul className="space-y-2">
          <li>Los Angeles</li>
          <li>Washington DC</li>
          <li>Seattle</li>
          <li>Portland</li>
          <li>Nashville</li>
        </ul>
        <ul className="space-y-2">
          <li>New York City</li>
          <li>Orange County</li>
          <li>Atlanta</li>
          <li>Charlotte</li>
          <li>Denver</li>
        </ul>
        <ul className="space-y-2">
          <li>Chicago</li>
          <li>Phoenix</li>
          <li>Las Vegas</li>
          <li>Sacramento</li>
          <li>Oklahoma City</li>
        </ul>
        <ul className="space-y-2">
          <li>Columbus</li>
          <li>New Mexico</li>
          <li>Albuquerque</li>
          <li>Sacramento</li>
          <li>New Orleans</li>
        </ul>
      
    </div>

    <hr className="my-10 border-gray-600" />

    {/* Company, Contact, Legal, Follow Us */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Company */}
      <div>
        <h4 className="font-bold mb-4">Company</h4>
        <ul className="space-y-2">
          <li>About Us</li>
          <li>Team</li>
          <li>Career</li>
          <li>Blog</li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="font-bold mb-4">Contact</h4>
        <ul className="space-y-2">
          <li>Help & Support</li>
          <li>Partner with us</li>
          <li>Ride with us</li>
        </ul>
      </div>

      {/* Legal */}
      <div>
        <h4 className="font-bold mb-4">Legal</h4>
        <ul className="space-y-2">
          <li>Ride with us</li>
          <li>Refund & Cancellation</li>
          <li>Privacy Policy</li>
          <li>Cookie Policy</li>
        </ul>
      </div>

      {/* Follow Us & Email Subscription */}
      <div>
        <h6 className="text-lg mb-4">Follow Us</h6>
        <div className="flex items-center gap-4 text-xl mb-5">
         <img className="h-full" src="./images/icons/insta.png" alt="" />
         <img className="h-full" src="./images/icons/fb.png" alt="" />
         <img className="h-full" src="./images/icons/x.png" alt="" />
        </div>
        <p className="mb-4">Receive exclusive offers in your mailbox</p>

        <div className="flex flex-row items-center gap-2">
          <div className="flex items-center bg-gray-800 rounded overflow-hidden">
            <span className="px-3 text-gray-500">
             <img  className="h-full" src="./images/icons/mail.png" alt="" />
            </span>
            <input
              type="text"
              placeholder="Enter Your Email"
              className="text-sm px-3 py-2 outline-none text-[#ADADAD]"
            />
          </div>
         
          <button className="bg-[#f17228] text-white px-4 py-2 rounded hover:opacity-90">
            Subscribe
          </button>
         </div>
      </div>
    </div>

    <hr className="my-10 border-gray-600" />

    {/* Footer Bottom */}
    <div className="flex flex-col md:flex-row justify-between items-center text-sm">
      <p className="mb-2 md:mb-0">
        All Right Reserved <strong>© asm, 2025</strong>
      </p>
      <p>
        Made with  by <strong>Anusree S M</strong>
      </p>
    </div>
  </div>
</section>

        </>
    )
}
export default Footer