
import Link from "next/link"

export default function Testimonial1() {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description:
                "I learn about your business, goals, target audience and the purpose of your website before starting the project."
        },
        {
            number: "02",
            title: "Planning & Design",
            description:
                "I plan the website structure and create a clean, attractive design that gives visitors a smooth experience."
        },
        {
            number: "03",
            title: "Development",
            description:
                "I turn the design into a responsive website, building the required features and functionality."
        },
        {
            number: "04",
            title: "Testing & Delivery",
            description:
                "I test the website across different screen sizes, fix issues and prepare it for launch."
        }
    ]

    return (
        <section className="testimonial-version01-section pt-20 pb-space position-relative">
            <div className="container">

                <div className="row g-4 align-items-end mb-xxl-10 mb-xl-8 mb-6">
                    <div className="col-lg-8">
                        <div className="pricing-title">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr mb-5">
                                HOW I WORK
                            </div>

                            <h2 className="stitle white-clr">
                                My Working
                                <span className="fw-400"> Process</span>
                            </h2>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <p className="white-clr">
                            Every successful website starts with a clear
                            plan. I follow a structured process to turn
                            ideas into functional digital experiences.
                        </p>
                    </div>
                </div>

                <div className="row g-4">
                    {steps.map((step) => (
                        <div className="col-lg-3 col-md-6" key={step.number}>
                            <div className="h-100 cmn-border radius20 p-4 p-xl-5">

                                <div className="d-flex align-items-center justify-content-between mb-5">
                                    <span className="theme-clr fw_500">
                                        {step.number}
                                    </span>

                                    <i className="fas fa-arrow-up theme-clr fs-4" />
                                </div>

                                <h4 className="white-clr mb-4">
                                    {step.title}
                                </h4>

                                <p className="white-clr mb-0">
                                    {step.description}
                                </p>

                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-xxl-10 mt-xl-8 mt-6">
                    <Link href="/contact" className="touch-btn cmn-btn">
                        <span className="rot60">
                            <i className="fas fa-arrow-up" />
                        </span>
                        Start a Project
                    </Link>
                </div>

            </div>
        </section>
    )
}
