import PortofolioCard from "./PortfolioCard";
import certificate1Img from "../assets/images/certificate-1.png";
import certificate2Img from "../assets/images/certificate-2.jpg";
import certificate3Img from "../assets/images/certificate-3.jpg";

function Certicate() {
    const certificateList = [
          { 
          id: 1, 
          title: "Student Appreciation Day", 
          type: "Award",
          imageUrl: certificate1Img,
          summary: "Recognized with the Excellent Academic Award by the School of Information Systems for maintaining a 3.82 cumulative GPA.",
          stack: ["Academic Excellence", "Time Management", "IS Laboratory"],
          highlights: [
              "Consistently balanced high academic performance with demanding technical responsibilities.",
              "Actively contributed as a hands-on Information System Laboratory Member."
          ],
          link: "https://binusianorg-my.sharepoint.com/personal/benedictus_vanesa_binus_ac_id/_layouts/15/guestaccess.aspx?share=IQB6azQeBsCITJSvgyAXsnzXAV53UWqqqvp1RYEbcK_Q9p4&e=nu4iSk"
      },
      { 
          id: 2, 
          title: "Microsoft SQL Server Course", 
          type: "Certification",
          imageUrl: certificate2Img,
          summary: "Comprehensive Udemy certification focused on relational database management and advanced data querying.",
          stack: ["SQL Server", "Relational Database", "Data Analysis"],
          highlights: [
              "Mastered complex querying techniques, including nested subqueries and advanced joins.",
              "Optimized data manipulation workflows to efficiently analyze large-scale datasets."
          ],
          link: "https://binusianorg-my.sharepoint.com/personal/benedictus_vanesa_binus_ac_id/_layouts/15/guestaccess.aspx?share=IQB5P7SIfzSfRKC4hpLVHEDUAYIeI_8X99FTLAV7ptT1L-w&e=ULvlxO"
      },
      { 
          id: 3, 
          title: "Programming with Javascript", 
          type: "Certification",
          imageUrl: certificate3Img,
          summary: "Coursera certification covering modern JavaScript foundations and ES6 functional programming.",
          stack: ["JavaScript", "ES6", "Functional Programming"],
          highlights: [
              "Mastered modern ES6 syntax and complex functional programming concepts like array destructuring.",
              "Applied higher-order methods (map, filter, reduce) to write clean, scalable, and efficient code."
          ],
          link: "https://coursera.org/share/ebfdbb8d372772aceb15ed88aa7af952"
      }
    ]

    return (
        <div id="about-me" className="text-black mt-2 flex flex-col justify-center items-center space h-screen w-[90%] m-auto">
            <div className="max-w-6xl mx-auto w-full">
              <div className="mb-10 text-left">
                <p className="text-xs uppercase tracking-widest text-brand-dark font-semibold mb-1">
                  Featured Certification
                </p>
                <h2 className="text-4xl font-extrabold text-brand-dark tracking-tight">
                  Certification & Honor
                </h2>
                <div className="h-2 w-80 bg-brand-accent"></div>
              </div>

              <div className="flex overflow-x-auto snap-x scrol snap-mandatory gap-6 pb-6 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
                {certificateList.map((project) => (
                  <div key={project.id} className="snap-center shrink-0 w-[85vw] sm:w-[340px] md:w-auto">
                    <PortofolioCard title={project.title} project={project} link={project.link} summary={project.summary} img={project.imageUrl} type={project.type} key={project.id} highlights={project.highlights}/>
                  </div>
                ))}
              </div>
          </div>
        </div>
    )
    
}

export default Certicate