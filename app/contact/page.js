
import Layout from "@/components/layout/Layout"
import ContactForm from "@/components/sections/ContactForm"

export default function Contact({ searchParams }) {
    const selectedService =
        typeof searchParams?.service === "string"
            ? searchParams.service
            : ""

    return (
        <Layout
            headerStyle={2}
            footerStyle={3}
            breadcrumbTitle="Contact Me"
        >
            <section className="contact-section pt-space pb-space">
                <div className="container">
                    <div className="row g-xxl-10 g-xl-8 g-6 align-items-start">

                        <div className="col-lg-5">
                            <div className="contact-content">
                                <span className="radius-btn cmn-border text-capitalize d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-5">
                                    Get In Touch
                                </span>

                                <h2 className="stitle white-clr mb-5">
                                    Have A Project In Mind?
                                    <span className="fw-400 d-block">
                                        Let's Talk About It.
                                    </span>
                                </h2>

                                <p className="pra-clr mb-5">
                                    Whether you need a business website, a
                                    personal portfolio or a custom web
                                    application, tell me about your idea.
                                    I'll review your requirements and we can
                                    discuss the next steps.
                                </p>

                                <div className="contact-info mt-8">
                                    <h5 className="white-clr mb-3">
                                        What Can We Discuss?
                                    </h5>

                                    <ul className="d-grid gap-3 pra-clr">
                                        <li>Website design and development</li>
                                        <li>Frontend and backend development</li>
                                        <li>Custom web applications</li>
                                        <li>Website improvements and maintenance</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="contact-form-wrapper">
                                <div className="mb-6">
                                    <h3 className="white-clr mb-3">
                                        Send Me Your Project Details
                                    </h3>

                                    <p className="pra-clr">
                                        Complete the form below with a few
                                        details about what you need.
                                    </p>
                                </div>

                                <ContactForm initialService={selectedService} />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </Layout>
    )
}
