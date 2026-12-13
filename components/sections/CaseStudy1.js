
import Link from "next/link"

export default function CaseStudy1() {
    const projects = [
        {
            category: "Web Development",
            title: "Modern Business Website",
            image: "/assets/img/case/study-grid1.png",
            link: "/study-details"
        },
        {
            category: "Web Application",
            title: "Custom Web Application",
            image: "/assets/img/case/study-grid2.png",
            link: "/study-details"
        }
    ]

    return (
        <section className="case-study-vsesion01 bg2-clr pb-space">

            <div className="container">

                {/* Section Heading */}
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-4 mb-xxl-10 mb-xl-8 mb-6">

                    <div className="pricing-title">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr mb-5">
                            MY PORTFOLIO
                        </div>

                        <h2 className="stitle">
                            Featured <span className="fw-400">Projects</span>
                        </h2>
                    </div>

                    <Link
                        href="/study-grid"
                        className="radius-btn d-inline-flex radius100 py-2 px-5 theme-border theme-clr style-2"
                    >
                        View All Projects
                        <span className="rot60 d-inline-block ml-10">
                            <i className="fas fa-arrow-up theme-clr" />
                        </span>
                    </Link>

                </div>

                {/* Projects */}
                <div className="row g-xxl-7 g-xl-5 g-4">

                    {projects.map((project, index) => (
                        <div
                            className="col-lg-6 col-md-6"
                            key={index}
                            data-aos="zoom-in-left"
                            data-aos-duration={1400 + (index * 200)}
                        >

                            <div className="blog-widget-item bb-border pb-xxl-7 pb-xl-6 pb-4">

                                {/* Project Image */}
                                <div className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4">
                                    <Link href={project.link}>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-100 overflow-hidden"
                                        />
                                    </Link>
                                </div>

                                {/* Project Information */}
                                <div className="blog-cont">

                                    <div className="d-flex align-items-center gap-xxl-5 gap-xl-4 gap-3 mb-xxl-5 mb-xl-4 mb-3">

                                        <span className="radius-btn cmn-border radius100 py-2 px-4 theme-clr style-2">
                                            {project.category}
                                        </span>

                                    </div>

                                    <h5>
                                        <Link
                                            href={project.link}
                                            className="white-clr d-flex align-items-center justify-content-between gap-3"
                                        >
                                            {project.title}

                                            <span className="rot60">
                                                <i className="fas fa-arrow-up theme-clr" />
                                            </span>
                                        </Link>
                                    </h5>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}
