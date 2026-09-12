import PortofolioCard from "./PortfolioCard";
import project1Img from "../assets/images/project-1.png";
import project2Img from "../assets/images/project-2.png";
import project3Img from "../assets/images/project-3.png";


function Experience() {
    const skills = {
        skill_1: ["SQL", "Technical Visual Diagram (Flowchart)", "Technical Presentation", "Analytical Thinking"],
        skill_2: ["Javascript", "Bootstrap", "PHP", "HTML", "CSS", "XAAMP"],
        skill_3: ["Canva", "Adobe Illustrator", "Adobe", "Phtoshop"],
    }
    const descriptions = {
        description_1: ["Managed over five end-to-end enhancement lifecycles for sales applications.", "Authored precise Functional Technical Documents (FTD) to eliminate technical ambiguity.", "Leveraged SQL for comprehensive SIT/UAT data validation, ensuring 100% deployment accuracy."],
        description_2: ["Developed a responsive, web-based recruitment portal frontend leveraging Bootstrap and JavaScript.", "Optimized application workflows to significantly enhance user navigation and deliver a seamless experience.", "Coordinated cross-team task distribution, achieving 100% precision between initial system design and final delivery."],
        description_3: ["Translated abstract requirements from cross-functional divisions into concrete, high-quality design products.", "Managed and executed a high volume of project requests efficiently to support organizational initiatives.", "Ensured all visual deliverables consistently met stakeholder expectations and strictly adhered to branding standards."]
    }
  return (
    <section id="portfolio" className="min-h-screen bg-brand-dark bg-radial-[at_50%_100%]  from-[#415499] to-brand-dark  py-20 px-6 md:px-12 flex flex-col justify-center">
            <div className="mb-10 text-center flex flex-col items-center">
                <p className="text-xs uppercase tracking-widest text-white font-semibold mb-1">
                    Featured Experience
                </p>
                <h2 className="text-4xl font-extrabold text-white tracking-tight">
                    Experiences
                </h2>
                <div className="h-2 w-80 bg-brand-accent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-0 md:grid-rows-3 mt-5">
                <div className="px-4">
                    <h2 className="font-semibold text-2xl text-white text-right">2025 - 2026</h2>
                </div>
                <div className="border-l-8 px-4 border-brand-accent relative">
                    <div className="hidden md:block rounded-full bg-brand-accent h-5 w-5 absolute -left-[14px]"></div>
                    <h2 className="font-bold text-2xl text-brand-blue">AIA Financial</h2>
                    <h3 className="font-semibold text-white mb-3" >Business Analyst Intern</h3>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {descriptions.description_1.map((item) => (
                            <div className="flex text-neutral-50">
                                <span>{">"}</span>
                                <tag className="rounded px-2 py-0.5">
                                    {item}
                                </tag>
                            </div>
                        ))

                        }
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {skills.skill_1.map((skill) => (
                            <span
                                key={skill}
                                className="w-fit whitespace-nowrap self-end text-[11px] text-center font-medium px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60"
                                >
                                    {skill}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="p-4">
                    <h2 className="font-semibold text-2xl text-white text-right">2024 - 2025</h2>
                </div>
                <div className="border-l-8 px-4 md:p-4 border-brand-accent relative">
                    <div className="hidden md:block rounded-full bg-brand-accent h-5 w-5 absolute -left-[14px]"></div>
                    <h2 className="font-bold text-2xl text-brand-blue">IS LAB BINUS University</h2>
                    <h3 className="font-semibold text-white mb-3" >Project Member</h3>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {descriptions.description_2.map((item) => (
                            <div className="flex text-neutral-50">
                                <span>{">"}</span>
                                <tag className="rounded px-2 py-0.5">
                                    {item}
                                </tag>
                            </div>
                        ))

                        }
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {skills.skill_2.map((skill) => (
                            <span
                                key={skill}
                                className="w-fit whitespace-nowrap self-end text-[11px] text-center font-medium px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60"
                                >
                                    {skill}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="p-4">
                    <h2 className="font-semibold text-2xl text-white text-right">2024 - 2025</h2>
                </div>
                <div className="border-l-8 px-4 md:p-4 border-brand-accent relative">
                    <div className="hidden md:block rounded-full bg-brand-accent h-5 w-5 absolute -left-[14px]"></div>
                    <h2 className="font-bold text-2xl text-brand-blue">BINUS English Club</h2>
                    <h3 className="font-semibold text-white mb-3" >Brand Management Staff</h3>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {descriptions.description_3.map((item) => (
                            <div className="flex text-neutral-50">
                                <span>{">"}</span>
                                <tag className="rounded px-2 py-0.5">
                                    {item}
                                </tag>
                            </div>
                        ))

                        }
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {skills.skill_3.map((skill) => (
                            <span
                                key={skill}
                                className="w-fit whitespace-nowrap self-end text-[11px] text-center font-medium px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60"
                                >
                                    {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
    </section>
  );
}


export default Experience;
