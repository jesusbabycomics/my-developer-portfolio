
import Link from "next/link"

export default function Team1() {
    const skills = [
        {
            number: "01",
            title: "Frontend Development",
            description:
                "Building responsive website layouts and user interfaces with modern frontend technologies.",
            technologies: "HTML • CSS • JavaScript"
        },
        {
            number: "02",
            title: "React & Next.js",
            description:
                "Creating component-based interfaces and modern web experiences using React and Next.js.",
            technologies: "React • Next.js"
        },
        {
            number: "03",
            title: "Backend Development",
            description:
                "Developing server-side functionality, handling application logic and processing user data.",
            technologies: "PHP"
        },
        {
            number: "04",
            title: "Database Management",
            description:
                "Working with databases to store, organize and retrieve information for web applications.",
            technologies: "MySQL"
        }
    ]

    return (
        <section className="team-version01 pt-space pb-space">
            <div className="container position-relative">

                <div className="d-flex align-items-center justify-content-between flex-wrap gap-5 mb-xxl-15 mb-xl-12 mb-lg-10 mb-9">
                    <div className="pricing-title">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-5">
                            MY SKILLS
                        </div>

                        <h2 className="stitle">
                            Technologies I <span className="fw-400">Work With</span>
                        </h2>
                    </div>

                    <Link
                        href="/contact"
                        className="radius-btn d-inline-flex text-capitalize radius100 py-2 px-5 theme-border theme-clr gap-3 style-2"
                    >
                        Let's Work Together
                        <span className="rot60 d-inline-block">
                            <i className="fas fa-arrow-up theme-clr" />
                        </span>
                    </Link>
                </div>

                <div className="row g-4">
                    {skills.map((skill) => (
                        <div
                            className="col-xl-3 col-lg-6 col-md-6"
                            key={skill.number}
                        >
                            <div className="h-100 cmn-border radius20 p-4 p-xl-5">
                                <div className="d-flex align-items-center justify-content-between mb-5">
                                    <span className="theme-clr fw_500">
                                        {skill.number}
                                    </span>

                                    <i className="fas fa-code theme-clr fs-4" />
                                </div>

                                <h4 className="white-clr mb-4">
                                    {skill.title}
                                </h4>

                                <p className="white-clr mb-4">
                                    {skill.description}
                                </p>

                                <div className="pt-3">
                                    <span className="bspan-clr">
                                        {skill.technologies}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}
