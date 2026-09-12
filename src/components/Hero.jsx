import HeroImage from '../assets/images/vanes_hero.png';
import linkedinIc from '../assets/icons/linkedin-ic.png';
import emailIc from '../assets/icons/email-ic.png';

function Hero() {
    return (
        <div className="relative bg-brand-dark rounded-b-[10%] pt-28 pb-24 min-h-[85vh]">
            <div className="absolute top-28 py-10 bottom-24 left-1/2 -translate-x-1/2 bg-radial-[at_50%_50%]  from-[#495A9A] to-brand-dark min-h-full w-11/12 px-8 text-white grid md:grid-cols-2 items-center">
                <div className="relative flex-col gap-2 place-content-evenly">
                    <h3 className="text-brand-secondary text-[1rem] lg:text-2xl text-brand-accent">Hello! My Name</h3>
                    <h1 className="text-3xl lg:text-5xl font-bold my-2 text-brand-blue">Benedictus Julius Vanesa</h1>
                    <p className="text-[1rem] lg:text-2xl">
                        Full-Stack Developer with a strong Business Analysis foundation. Leveraging enterprise experience translating complex requirements into precise technical solutions, I bridge business logic and modern engineering to build scalable, end-to-end web applications.
                    </p>
                    <div className="flex w-20 justify-between mt-5">
                        <a className="bg-white rounded-lg p-2 cursor-pointer" href="https://www.linkedin.com/in/benjuliusv">
                            <img className='w-5 h-5' src={linkedinIc} alt="" />
                        </a>
                        <a className="bg-white rounded-lg p-2 cursor-pointer" href="mailto:vanesbenedictus@gmail.com">
                            <img className='w-5 h-5' src={emailIc} alt="" />
                        </a>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img className="w-90 lg:w-full max-w-140" src={HeroImage} alt="" />
                </div>
            </div>
        </div>
    )
}


export default Hero;