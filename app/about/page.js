
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const capabilities = [
    {
        number: "01",
        title: "Web Design",
        description:
            "Creating clean, modern and visually engaging website layouts with a focus on user experience.",
        image: "/assets/img/service/tab1.png",
    },
    {
        number: "02",
        title: "Frontend Development",
        description:
            "Building responsive and interactive websites using modern frontend technologies.",
        image: "/assets/img/service/tab2.png",
    },
    {
        number: "03",
        title: "Backend Development",
        description:
            "Developing website functionality, database connections and server-side features.",
        image: "/assets/img/service/tab3.png",
    },
    {
        number: "04",
        title: "Website Maintenance",
        description:
            "Improving, updating and maintaining websites to keep them functional and reliable.",
        image: "/assets/img/service/tab4.png",
    },
]

const workingSteps = [
    {
        number: "01",
        title: "Understanding the Project",
        description:
            "I begin by understanding the project goals, audience and requirements before deciding on the right approach.",
    },
    {
        number: "02",
        title: "Planning and Design",
        description:
            "I organize the structure and visual direction to create a clear and user-friendly experience.",
    },
    {
        number: "03",
        title: "Development",
        description:
            "I turn the design into a functional website, focusing on responsiveness, usability and clean implementation.",
    },
    {
        number: "04",
        title: "Testing and Delivery",
        description:
            "I review the website, check its functionality and make improvements before delivery.",
    },
]

export default function About() {
    return (
        <Layout
            headerStyle={2}
            footerStyle={3}
            breadcrumbTitle="About Me"
        >
            <div>

                {/* ABOUT INTRODUCTION */}
                <section className="pt-space pb-space section-bg">
                    <div className="container">
                        <div className="row g-6 align-items-center justify-content-between">

                            <div className="col-lg-6 pe-lg-14">
                                <div className="d-flex gap-xxl-7 gap-xl-5 gap-4 position-relative z-index-1">

                                    <div
                                        className="about-small-thumb w-100"
                                        data-aos="zoom-in"
                                        data-aos-duration={1500}
                                    >
                                        <img
                                            src="/assets/img/about/about-s1.png"
                                            alt="Web design and creative development"
                                            className="w-100"
                                        />
                                    </div>

                                    <div
                                        className="about-small-thumb w-100 mt-xxl-10 mt-xl-7 mt-lg-5 mt-3"
                                        data-aos="zoom-in"
                                        data-aos-duration={1800}
                                    >
                                        <img
                                            src="/assets/img/about/about-s2.png"
                                            alt="Website development workspace"
                                            className="w-100"
                                        />
                                    </div>

                                    <img
                                        src="/assets/img/element/arrow-right-storke.png"
                                        alt=""
                                        aria-hidden="true"
                                        className="about-tumb-arrow"
                                    />

                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="about-samll-content">
                                    <div className="pricing-title">

                                        <div
                                            className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5"
                                            data-aos="zoom-in-left"
                                            data-aos-duration={1400}
                                        >
                                            ABOUT ME
                                        </div>

                                        <h2
                                            className="stitle d-flex align-items-center mb-xxl-8 mb-xl-7 mb-lg-6 mb-5 gap-xxl-7 gap-xl-5 gap-3"
                                            data-aos="zoom-in-left"
                                            data-aos-duration={1700}
                                        >
                                            <img
                                                src="/assets/img/element/arrow-right-storke.png"
                                                alt=""
                                                aria-hidden="true"
                                                data-aos="zoom-in-up"
                                                data-aos-duration={2000}
                                            />

                                            Building Digital Experiences Through Design &amp; Code
                                        </h2>

                                        <p
                                            className="white-clr mb-xxl-8 mb-xl-8 mb-5"
                                            data-aos="zoom-in-up"
                                            data-aos-duration={1400}
                                        >
                                            I am a web designer and developer focused on
                                            creating modern, responsive and functional
                                            digital experiences. I combine creative design
                                            with practical development to build websites
                                            that look good, work smoothly and help bring
                                            ideas to life.
                                        </p>

                                        <p
                                            className="white-clr mb-xxl-8 mb-xl-8 mb-5"
                                            data-aos="zoom-in-up"
                                            data-aos-duration={1600}
                                        >
                                            From website layouts and frontend development
                                            to backend functionality and database
                                            integration, my goal is to create digital
                                            solutions that are useful, accessible and
                                            easy to navigate.
                                        </p>

                                        <Link
                                            href="/contact"
                                            className="radius-btn d-inline-flex radius100 py-xxl-2 py-2 px-xxl-5 px-5 theme-border theme-clr gap-xxl-4 gap-3 style-2"
                                        >
                                            Let's Work Together
                                            <span className="rot60 d-inline-block">
                                                <i className="fas fa-arrow-up theme-clr" />
                                            </span>
                                        </Link>

                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>


                {/* MY CAPABILITIES */}
                <section className="team-staft pt-space pb-space">

                    <div className="container">

                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-5 mb-xxl-15 mb-xl-12 mb-lg-10 mb-md-10 mb-sm-10 mb-9">

                            <div className="pricing-title">

                                <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                    WHAT I DO
                                </div>

                                <h2 className="stitle">
                                    My <span className="fw-400">Capabilities</span>
                                </h2>

                            </div>

                            <Link
                                href="/service"
                                className="radius-btn d-inline-flex radius100 py-xxl-2 py-2 px-xxl-5 px-5 theme-border theme-clr gap-xxl-4 gap-3 style-2"
                            >
                                Explore Services
                                <span className="rot60 d-inline-block">
                                    <i className="fas fa-arrow-up theme-clr" />
                                </span>
                            </Link>

                        </div>


                        <div className="row g-xxl-7 g-xl-5 g-4">

                            {capabilities.map((item) => (
                                <div
                                    className="col-xl-3 col-lg-6 col-md-6"
                                    key={item.number}
                                >
                                    <div className="team-staf-item tilt bg2-clr text-center py-xxl-8 py-xl-6 py-5 px-xxl-7 px-xl-5 px-4 h-100">

                                        <div className="thumb mb-4">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />
                                        </div>

                                        <div className="content bb-border pb-xxl-4 pb-3 mb-xxl-6 mb-xl-4 mb-3">

                                            <span className="theme-clr d-block mb-3">
                                                {item.number}
                                            </span>

                                            <h5 className="m-3 white-clr">
                                                {item.title}
                                            </h5>

                                            <p className="pra-clr mb-0">
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>

                </section>


                {/* MY WORKING PROCESS */}
                <section className="pt-space pb-space bg2-clr">

                    <div className="container">

                        <div className="row justify-content-center text-center mb-xxl-15 mb-xl-12 mb-lg-10 mb-9">

                            <div className="col-lg-8">

                                <div className="pricing-title">

                                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                        HOW I WORK
                                    </div>

                                    <h2 className="stitle">
                                        My <span className="fw-400">Working Process</span>
                                    </h2>

                                    <p className="pra-clr mt-4">
                                        Every project deserves a thoughtful approach.
                                        I follow a clear process to turn ideas into
                                        functional digital experiences.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="row g-xxl-7 g-xl-5 g-4">

                            {workingSteps.map((step) => (
                                <div
                                    className="col-xl-3 col-lg-6 col-md-6"
                                    key={step.number}
                                >

                                    <div className="testimonial-item2 bg1-clr p-xxl-8 p-xl-6 p-5 h-100">

                                        <span className="theme-clr d-inline-block mb-xxl-6 mb-4">
                                            STEP {step.number}
                                        </span>

                                        <h5 className="white-clr mb-4">
                                            {step.title}
                                        </h5>

                                        <p className="pra-clr mb-0">
                                            {step.description}
                                        </p>

                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                </section>


                {/* CONTACT CALL TO ACTION */}
                <section className="pt-space pb-space section-bg">

                    <div className="container">

                        <div className="row justify-content-center text-center">

                            <div className="col-lg-9">

                                <div className="pricing-title">

                                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                        HAVE A PROJECT?
                                    </div>

                                    <h2 className="stitle mb-5">
                                        Let's Create Something
                                        <span className="fw-400"> Great Together.</span>
                                    </h2>

                                    <p className="white-clr mb-xxl-8 mb-xl-8 mb-5">
                                        Have an idea, a business website or a web
                                        application in mind? Let's discuss your
                                        project and explore how to bring it to life.
                                    </p>

                                    <Link
                                        href="/contact"
                                        className="radius-btn d-inline-flex radius100 py-xxl-2 py-2 px-xxl-5 px-5 theme-border theme-clr gap-xxl-4 gap-3 style-2"
                                    >
                                        Start a Conversation
                                        <span className="rot60 d-inline-block">
                                            <i className="fas fa-arrow-up theme-clr" />
                                        </span>
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </div>
        </Layout>
    )
}
