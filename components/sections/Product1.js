
import Link from "next/link"

export default function Product1() {
    return (
        <section className="about-product pt-space">
            <div className="container">
                <div className="row g-xxl-7 g-5">

                    {/* Left Side - Developer Image */}
                    <div className="col-lg-6 col-md-6 col-sm-8">
                        <div
                            className="about-product-thumb w-100"
                            data-aos="zoom-in"
                            data-aos-duration={2000}
                        >
                            <img
                                src="/assets/img/about/about-v1thumb.png"
                                alt="Web designer and developer workspace"
                                className="w-100"
                            />
                        </div>
                    </div>

                    {/* Right Side - About Developer */}
                    <div className="col-lg-6">
                        <div className="about-product-content ps-xxl-10">

                            <div className="pricing-title">

                                <div
                                    className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-7 mb-xl-6 mb-5"
                                    data-aos="fade-up-right"
                                    data-aos-duration={1500}
                                >
                                    ABOUT MY WORK
                                </div>

                                <h2
                                    className="stitle mb-xxl-8 mb-xl-7 mb-4"
                                    data-aos="fade-up"
                                    data-aos-duration={1600}
                                >
                                    Turning Ideas Into{" "}
                                    <span className="fw-400 theme-clr">
                                        Digital Experiences
                                    </span>
                                </h2>

                                <p
                                    className="white-clr mb-xxl-9 mb-xl-7 mb-6"
                                    data-aos="fade-up"
                                    data-aos-duration={1900}
                                >
                                    I am a web designer and developer passionate
                                    about building beautiful, functional and
                                    responsive websites. I combine creative
                                    design with modern development technologies
                                    to create digital experiences that look
                                    great and work smoothly across devices.
                                </p>

                                {/* Skills and Capabilities */}
                                <div
                                    className="discover-dating"
                                    data-aos="fade-up"
                                    data-aos-duration={2200}
                                >

                                    <div className="allyear d-flex align-items-center justify-content-between mb-xxl-4 mb-xl-3">
                                        <h5 className="fw-medium theme-clr">
                                            01
                                        </h5>
                                        <h5 className="fw-medium theme-clr">
                                            02
                                        </h5>
                                        <h5 className="fw-medium theme-clr">
                                            03
                                        </h5>
                                    </div>

                                    <div className="allyear-content d-flex justify-content-between">

                                        <div className="allyear-item">
                                            <h5 className="white-clr mb-xxl-3 mb-2">
                                                Design
                                            </h5>
                                            <span className="spantext-clr">
                                                UI/UX & Web Design
                                            </span>
                                        </div>

                                        <div className="allyear-item">
                                            <h5 className="white-clr mb-xxl-3 mb-2">
                                                Frontend
                                            </h5>
                                            <span className="spantext-clr">
                                                Responsive Websites
                                            </span>
                                        </div>

                                        <div className="allyear-item">
                                            <h5 className="white-clr mb-xxl-3 mb-2">
                                                Backend
                                            </h5>
                                            <span className="spantext-clr">
                                                PHP & Databases
                                            </span>
                                        </div>

                                    </div>

                                </div>

                                <div className="mt-5">
                                    <Link
                                        href="/about"
                                        className="touch-btn cmn-btn"
                                    >
                                        <span className="rot60">
                                            <i className="fas fa-arrow-up" />
                                        </span>
                                        More About Me
                                    </Link>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
