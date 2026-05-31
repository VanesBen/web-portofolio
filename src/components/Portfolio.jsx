import PortofolioCard from "./PortfolioCard";
import project1Img from "../assets/images/project-1.png";
import project2Img from "../assets/images/project-2.png";
import project3Img from "../assets/images/project-3.png";

const projectList = [
    { 
        id: 1, 
        title: "Dot Quiz App", 
        imageUrl: project1Img,
        description: "A dynamic quiz application that delivers interactive, real-time questions. To move beyond static data, I solve the technical challenge of RESTful API integration from scratch. By navigating the complexities of asynchronous data fetching, I successfully connected the application to a third-party Open API, ensuring seamless and on-the-fly content rendering for users.",
        link: "https://github.com/VanesBen/dot-quiz-app"
    },
    { 
        id: 2, 
        title: "New Recruitment App", 
        imageUrl: project2Img,
        description: "A recruitment web portal to streamline the onboarding process for new laboratory assistants. Assigned on the frontend side, I overcame the learning curve of Laravel's Blade templating engine. By researching and applying technical documentation, I successfully integrated a responsive UI with server-side rendering, delivering a seamless administrative experience.",
        link: "https://github.com/VanesBen/ispm_new-recruitment-islab"
    },
    { 
        id: 3, 
        title: "cangKir App", 
        imageUrl: project3Img,
        description: "A sales application to manage inventory and checkout workflows. The primary technical challenge was implementing complete data fetching utilizing the Java Database Connectivity (JDBC) API. By sequentially debugging issues and verifying complex SQL queries directly within the DBMS, I successfully established a seamless integration between the database and Java classes.",
        link: "https://github.com/VanesBen/ProjectCangkirJavaFX"
    }
]

function Portofolio() {
    return (
        <section id="portfolio" className="min-h-screen bg-brand-dark flex flex-col justify-start py-5 md:px-8">
            <h1 className="mr-10 mb-10 pt-5 text-right text-[3rem] text-white font-bold ">My Project</h1>
            <div className="
            snap-x scrollbar-thumb-brand-accent overflow-x-auto snap-mandatory min-h-140 mt-10 flex px-7 pb-50 gap-28 overflow-y-hidden 
            lg:justify-center md:pb-80 items-center"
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


export default Portofolio;
