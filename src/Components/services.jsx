function Coreservices(props) {
    return (
        <>
            <article className='flex flex-row items-center'>
                <img src={props.image} alt="Daily Discounts" className="mx-auto mb-4 w-34 h-34" />
                <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fb3c00] to-[#ffb800] text-3xl text-left leading-snug ">
                    <span className="block">{props.line1}</span>
                    <span className="block">{props.line2}</span>
                </h2>
                {!props.isLast && (
                    <div className="border-l-2 border-[#CFCFCF] h-24 ml-13"></div>
                )}
            </article>

        </>
    )
}

export default Coreservices;