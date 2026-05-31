import PortofolioCard from "./PortfolioCard";
import certificate1Img from "../assets/images/certificate-1.png";
import certificate2Img from "../assets/images/certificate-2.jpg";
import certificate3Img from "../assets/images/certificate-3.jpg";


const projectList = [
    { 
        id: 1, 
        title: "Student Appreciation Day Awardee", 
        imageUrl: certificate1Img,
        description: "Get recognized with the Excellent Academic Award during the School of Information Systems Appreciation Day for maintaining a 3.82 cumulative GPA. This achievement highlights my ability to consistently balance academic performance in class with demanding, hands-on technical responsibilities as an active Information System Laboratory Member",
        link: "https://binusianorg-my.sharepoint.com/personal/benedictus_vanesa_binus_ac_id/_layouts/15/guestaccess.aspx?share=IQB6azQeBsCITJSvgyAXsnzXAV53UWqqqvp1RYEbcK_Q9p4&e=nu4iSk"
    },
    { 
        id: 2, 
        title: "Microsoft SQL Server Course", 
        imageUrl: certificate2Img,
        description: "Completed a comprehensive SQL course on Udemy to build a robust foundation in relational database management. Proactively tackled high learning curves by mastering complex data querying techniques, particularly hands on nested subqueries and advanced joins to efficiently manipulate and analyze large datasets.",
        link: "https://binusianorg-my.sharepoint.com/personal/benedictus_vanesa_binus_ac_id/_layouts/15/guestaccess.aspx?share=IQB5P7SIfzSfRKC4hpLVHEDUAYIeI_8X99FTLAV7ptT1L-w&e=ULvlxO"
    },
    { 
        id: 3, 
        title: "Programming with Javascript", 
        imageUrl: certificate3Img,
        description: "Completed a comprehensive JavaScript course on Coursera to build a robust programming foundation. I persistent facing many modern ES6 syntax, successfully mastering complex functional programming concepts like array destructuring and higher-order methods (map, filter, reduce) to write cleaner, scalable, and highly efficient code.",
        link: "https://coursera.org/share/ebfdbb8d372772aceb15ed88aa7af952"
    }
]

function Certification() {
    return (
        <section id="certification" className="min-h-screen bg-brand-dark flex flex-col justify-start py-5">
            <h1 className="mr-10 mb-10 pt-5 text-right text-[3rem] text-white font-bold">Certification & Award</h1>
            <div className="
            snap-x scrollbar-thumb-brand-accent overflow-x-auto snap-mandatory min-h-[40rem] mt-10 flex px-7 gap-28 pb-10 overflow-y-hidden 
            lg:justify-center"
            >
            {projectList.map((project) => (
                    <PortofolioCard
                        key={project.id}
                        title={project.title}
                        img={project.imageUrl}
                        description={project.description}
                        link={project.link}
                    />
            ))}
            </div>
        </section>
    )
}


export default Certification