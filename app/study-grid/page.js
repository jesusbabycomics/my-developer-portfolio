
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const projects = [
    {
        number: "01",
        title: "Noble Equity Holdings",
        category: "Web Application",
        description:
            "A financial platform concept focused on user accounts, investment management, dashboard interfaces, and transaction features.",
        image: "/assets/img/case/study-grid1.png",
        href: "/study-details",
        technologies: ["PHP", "MySQL", "JavaScript"],
        status: "Project Showcase"
    },
    {
        number: "02",
        title: "Jaysim Music Records",
        category: "Music & Entertainment",
        description:
            "A digital presence for a music record label, designed to showcase its identity, artists, music, and entertainment content.",
        image: "/assets/img/case/study-grid2.png",
        href: "/study-details",
        technologies: ["Web Design", "Frontend", "Responsive UI"],
        status: "Project Showcase"
    },
    {
        number: "03",
        title: "Business Website Design",
        category: "Web Design",
        description:
            "A proposed business website concept focused on a professional layout, clear navigation, and responsive presentation.",
        image: "/assets/img/case/study-grid3.png",
        href: "/study-details",
        technologies: ["HTML", "CSS", "JavaScript"],
        status: "Concept"
    },
    {
        number: "04",
        title: "Custom Web Application",
        category: "Web Development",
        description:
            "A web application concept with an emphasis on useful functionality, organized interfaces, and maintainable code.",
        image: "/assets/img/case/study-grid4.png",
        href: "/study-details",
        technologies: ["React", "Next.js", "PHP"],
        status: "Concept"
    },
    {
        number: "05",
        title: "Modern Landing Page",
        category: "Frontend Development",
        description:
            "A landing page concept designed to communicate a brand's message and guide visitors towards a clear action.",
        image: "/assets/img/case/study-grid5.png",
        href: "/study-details",
        technologies: ["HTML", "CSS", "JavaScript"],
        status: "Concept"
    },
    {
        number: "06",
        title: "Responsive Dashboard UI",
        category: "Interface Development",
        description:
            "A dashboard interface concept focused on presenting information clearly across desktop and mobile screens.",
        image: "/assets/img/case/study-grid6.png",
        href: "/study-details",
        technologies: ["React", "JavaScript", "CSS"],
        status: "Concept"
    }
]

export default function StudyGrid() {
    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="My Portfolio"
            >
                <section className="case-study pt-space pb-space">
                    <div className="container">

                        {/* PORTFOLIO INTRODUCTION */}
                        <div className="row mb-xxl-10 mb-xl-8 mb-6">
                            <div className="col-lg-8">

                                <span className="theme-clr fw_500 mb-3 d-inline-block">
                                    MY SELECTED WORK
                                </span>

                                <h2 className="white-clr mb-4">
                                    Projects That Bring Ideas to Life
                                </h2>

                                <p className="pra-clr">
                                    Explore selected web design and development
                                    projects, concepts, and digital experiences.
                                    Each project represents a different approach
                                    to solving problems through design and code.
                                </p>

                            </div>
                        </div>

                        {/* PROJECT GRID */}
                        <div className="row g-xxl-7 g-xl-6 g-6">

                            {projects.map((project) => (
                                <div
                                    className="col-lg-6 col-md-6"
                                    key={project.number}
                                    data-aos="zoom-in-up"
                                    data-aos-duration={1200}
                                >
                                    <div className="blog-widget-item bb-border pb-xxl-7 pb-xl-6 pb-4 h-100">

                                        {/* PROJECT IMAGE */}
                                        <Link
                                            href={project.href}
                                            className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4 d-block"
                                        >
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-100 overflow-hidden"
                                            />
                                        </Link>

                                        {/* PROJECT INFORMATION */}
                                        <div className="blog-cont">

                                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-xxl-5 mb-xl-4 mb-3">

                                                <span className="radius-btn cmn-border radius100 py-xxl-2 py-2 px-xxl-4 px-3 theme-clr style-2">
                                                    {project.category}
                                                </span>

                                                <span className="pra-clr">
                                                    {project.number}
                                                </span>

                                            </div>

                                            <h4 className="mb-3">
                                                <Link
                                                    href={project.href}
                                                    className="white-clr d-flex align-items-center justify-content-between gap-3"
                                                >
                                                    {project.title}

                                                    <span className="rot60">
                                                        <i className="fas fa-arrow-up theme-clr" />
                                                    </span>
                                                </Link>
                                            </h4>

                                            <p className="pra-clr mb-4">
                                                {project.description}
                                            </p>

                                            {/* TECHNOLOGIES */}
                                            <div className="d-flex flex-wrap gap-2 mb-4">
                                                {project.technologies.map((technology) => (
                                                    <span
                                                        key={technology}
                                                        className="pra-clr"
                                                    >
                                                        {technology}
                                                    </span>
                                                ))}
                                            </div>

                                            <span className="theme-clr fw_500">
                                                {project.status}
                                            </span>

                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* CONTACT CTA */}
                        <div className="text-center mt-xxl-15 mt-xl-10 mt-9">

                            <h3 className="white-clr mb-4">
                                Have a Project in Mind?
                            </h3>

                            <p className="pra-clr mb-xxl-7 mb-5">
                                Let's work together to turn your next idea
                                into a digital experience.
                            </p>

                            <Link
                                href="/contact"
                                className="radius-btn radius100 py-xxl-3 py-3 px-xxl-7 px-5 theme-bg white-clr"
                            >
                                Let's Talk
                            </Link>

                        </div>

                    </div>
                </section>
            </Layout>
        </>
    )
}
