
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const serviceFeatures = [
    {
        number: "01",
        title: "Modern and Clean Design",
        description:
            "Create attractive website layouts with clear navigation, consistent styling, and a professional appearance."
    },
    {
        number: "02",
        title: "Responsive Development",
        description:
            "Build websites that adapt to desktop computers, tablets, and mobile devices."
    },
    {
        number: "03",
        title: "Functional Features",
        description:
            "Add interactive elements, forms, dynamic content, and other features that support your website's purpose."
    },
    {
        number: "04",
        title: "Performance and Usability",
        description:
            "Focus on organized code, practical navigation, and a smooth experience for website visitors."
    }
]

const developmentSteps = [
    {
        number: "01",
        title: "Understanding Your Project",
        description:
            "I begin by understanding your goals, audience, requirements, and the purpose of your website."
    },
    {
        number: "02",
        title: "Planning and Design",
        description:
            "I organize the website structure and develop a visual direction that supports your brand."
    },
    {
        number: "03",
        title: "Development",
        description:
            "I turn the approved design into a working website using suitable web technologies."
    },
    {
        number: "04",
        title: "Testing and Delivery",
        description:
            "I review the website, check its responsiveness, and prepare it for delivery."
    }
]

export default function ServiceDetails() {
    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Service Details"
            >
                <section className="Service-details pt-space pb-space">
                    <div className="container">

                        {/* SERVICE INTRODUCTION */}
                        <div className="service-details-header bb-border pb-xxl-9 pb-xl-7 pb-6">

                            <div
                                className="thumb w-100 mb-xxl-12 mb-xl-9 mb-sm-6 mb-5"
                                data-aos="zoom-in"
                                data-aos-duration={1500}
                            >
                                <img
                                    src="/assets/img/blog/project-slide2.jpg"
                                    alt="Web design and development workspace"
                                    className="w-100"
                                />
                            </div>

                            <h3
                                className="white-clr mb-xxl-9 mb-xl-7 mb-lg-6 mb-4"
                                data-aos="zoom-in-left"
                                data-aos-duration={1600}
                            >
                                Web Design and Development
                            </h3>

                            <div
                                className="d-flex flex-wrap align-items-center gap-xxl-5 gap-xl-3 gap-2"
                                data-aos="zoom-in-left"
                                data-aos-duration={1800}
                            >
                                <span className="radius-btn cmn-border radius100 py-xxl-2 py-2 px-xxl-4 px-3 theme-clr">
                                    Web Design
                                </span>

                                <span className="radius-btn cmn-border radius100 py-xxl-2 py-2 px-xxl-4 px-3 theme-clr">
                                    Frontend
                                </span>

                                <span className="radius-btn cmn-border radius100 py-xxl-2 py-2 px-xxl-4 px-3 theme-clr">
                                    Backend
                                </span>

                                <span className="radius-btn cmn-border radius100 py-xxl-2 py-2 px-xxl-4 px-3 theme-clr">
                                    Responsive Design
                                </span>
                            </div>
                        </div>

                        {/* SERVICE OVERVIEW */}
                        <div className="case-study-detials-inner mt-xxl-10 mt-xl-7 mt-6">

                            <h4 className="mb-xxl-7 mb-4 white-clr">
                                Service Overview
                            </h4>

                            <div className="d-flex flex-md-nowrap flex-wrap justify-content-between gap-xxl-15 gap-xl-10 gap-lg-7 gap-sm-5 gap-3 mb-xxl-9 mb-xl-8 mb-lg-7 mb-4">

                                <p className="pra-clr challenge-pra1">
                                    I design and develop modern websites that combine
                                    visual appeal with practical functionality. Every
                                    project starts with understanding what you want to
                                    achieve and how your website should serve your
                                    visitors.
                                </p>

                                <p className="pra-clr">
                                    From the initial layout to the development of
                                    interactive features, my focus is on creating
                                    responsive, organized, and user-friendly digital
                                    experiences that work across different screen sizes.
                                </p>

                            </div>

                            {/* SERVICE BENEFITS */}
                            <div className="finul-result">

                                <h4 className="mb-xxl-3 mb-2 white-clr">
                                    What You Get
                                </h4>

                                <div className="row g-4">

                                    {serviceFeatures.map((feature) => (
                                        <div
                                            className="col-md-6"
                                            key={feature.number}
                                        >
                                            <div className="p-xxl-5 p-xl-4 p-3 cmn-border h-100">

                                                <span className="theme-clr fw-bold d-block mb-3">
                                                    {feature.number}
                                                </span>

                                                <h5 className="white-clr mb-3">
                                                    {feature.title}
                                                </h5>

                                                <p className="pra-clr mb-0">
                                                    {feature.description}
                                                </p>

                                            </div>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>

                        {/* DEVELOPMENT PROCESS */}
                        <div className="mt-xxl-15 mt-xl-10 mt-9">

                            <div className="text-center mb-xxl-10 mb-xl-7 mb-5">

                                <span className="theme-clr fw_500 mb-3 d-inline-block">
                                    HOW I WORK
                                </span>

                                <h3 className="white-clr">
                                    My Development Process
                                </h3>

                                <p className="pra-clr mt-3">
                                    A clear process helps turn an idea into a
                                    functional digital experience.
                                </p>

                            </div>

                            <div className="row g-4">

                                {developmentSteps.map((step) => (
                                    <div
                                        className="col-lg-3 col-sm-6"
                                        key={step.number}
                                    >
                                        <div className="p-xxl-5 p-xl-4 p-3 cmn-border h-100">

                                            <span className="theme-clr fw-bold d-block mb-3">
                                                {step.number}
                                            </span>

                                            <h5 className="white-clr mb-3">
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

                        {/* CALL TO ACTION */}
                        <div className="mt-xxl-15 mt-xl-10 mt-9 p-xxl-10 p-xl-7 p-5 cmn-border text-center">

                            <span className="theme-clr fw_500 mb-3 d-inline-block">
                                HAVE A PROJECT IN MIND?
                            </span>

                            <h3 className="white-clr mb-4">
                                Let's Build Something Great Together
                            </h3>

                            <p className="pra-clr mb-xxl-7 mb-5">
                                Have an idea for a website or web application?
                                Let's discuss your project and explore how I
                                can help bring it to life.
                            </p>

                            <Link
                                href="/contact"
                                className="radius-btn radius100 py-xxl-3 py-3 px-xxl-7 px-5 theme-bg white-clr"
                            >
                                Start a Project
                            </Link>

                        </div>

                    </div>
                </section>
            </Layout>
        </>
    )
}
