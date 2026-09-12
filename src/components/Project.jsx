import PortofolioCard from "./PortfolioCard";
import project1Img from "../assets/images/project-1.png";
import project2Img from "../assets/images/project-2.png";
import project3Img from "../assets/images/project-3.png";


function Project () {
    const projectList = [
      {
        id: 1,
        title: "Dibitech",
        type: "Full-Stack Web",
        imageUrl: project1Img,
        summary: "Digital marketplace platform connecting buyers and sellers of digital products.",
        stack: ["React", "PHP Laravel", "REST API", "Auth / Security", "Tailwind CSS"],
        highlights: [
          "Bridged React frontend with Laravel backend via structured RESTful API contracts.",
          "Ensured FE-BE data consistency and seamless state synchronization.",
          "Implemented secure user authentication for protected transactions."
        ],
        githubUrl: "https://github.com/VanesBen/Assignment_React",
        demoUrl: "" // Isi jika ada live demo URL
      },
      {
        id: 2,
        title: "Lapangan-Main",
        type: "Full-Stack Web",
        imageUrl: project2Img,
        summary: "Court booking platform with dynamic pricing to streamline the booking process for users and simplify court management for owners.",
        stack: ["React", "PHP Laravel", "REST API", "Auth / Security", "Tailwind CSS"],
        highlights: [
          "Built a dynamic pricing engine that adjusts court rates based on time slot, day, and demand.",
          "Designed a real-time booking system to prevent double-bookings and reflect court availability instantly.",
          "Developed a REST API with Laravel to handle booking, pricing, and authentication logic securely."
        ],
        githubUrl: "https://github.com/VanesBen/lapangan-main-frontend",
        demoUrl: "https://lapangan-main-frontend-4uvxepoxr-julius19.vercel.app/"
      },
      {
        id: 3,
        title: "cangKir App",
        type: "Desktop System",
        imageUrl: project3Img,
        summary: "Desktop sales management system for inventory control and checkout workflows.",
        stack: ["Java", "JavaFX", "JDBC", "SQL / DBMS"],
        highlights: [
          "Built complete database integration using Java Database Connectivity (JDBC).",
          "Designed and optimized complex SQL queries directly within DBMS for transaction integrity.",
          "Mapped relational data records directly to Java domain classes without ORM overhead."
        ],
        githubUrl: "https://github.com/VanesBen/ProjectCangkirJavaFX",
        demoUrl: "" // Aplikasi desktop umumnya cukup GitHub repo
      }
    ];

    return(
        <div id="about-me" className="text-black mt-2 flex flex-col justify-center items-center space h-screen w-[90%] m-auto">
            <div className="max-w-6xl mx-auto w-full">
              <div className="mb-10 text-left">
                <p className="text-xs uppercase tracking-widest text-brand-dark font-semibold mb-1">
                  Featured Works
                </p>
                <h2 className="text-4xl font-extrabold text-brand-dark tracking-tight">
                  Selected Projects
                </h2>
                <div className="h-2 w-80 bg-brand-accent"></div>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
                {projectList.map((project) => (
                  <div key={project.id} className="snap-center shrink-0 w-[85vw] sm:w-[340px] md:w-auto">
                    <PortofolioCard title={project.title} project={project} link={project.githubUrl} summary={project.summary} img={project.imageUrl} stack={project.stack} type={project.type} highlights={project.highlights}/>
                  </div>
                ))}
              </div>
          </div>
        </div>
        )
    }


export default Project;