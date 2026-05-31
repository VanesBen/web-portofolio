function PortofolioCard({title, img, description, link}) {
    return(
        <>
        <a href="">
            <figure className="snap-center shrink-0 w-100 md:snap-start cursor-pointer hover:scale-[110%]">                
                <h2 className="text-white font-semibold text-center text-2xl">{title}</h2>
                <a href={link} className="">
                    <div className="relative bg-white min-w-20 aspect-square rounded-3xl mt-2">
                        <img className="w-full h-full object-cover rounded-3xl" src={img} alt="" />
                        <figcaption className="absolute -bottom-38 left-1/2 translate-x-[-50%] w-[90%] h-60 bg-brand-blueDark p-3 rounded-xl">
                            <p className="text-center text-white text-[1rem]">{description}</p>
                        </figcaption>
                    </div>
                </a>
                
            </figure>
        </a>
        
        </>
        
    )
}

export default PortofolioCard;