
import Link from "next/link"

export default function Hero1() {
    return (
        <section className="hero-section-version1 position-relative">
            <div className="container">
                <div className="row g-5">
                    <div className="hero-v1-content position-relative">

                        {/* Main Introduction */}
                        <div className="d-flex align-items-sm-center align-items-end justify-content-between">
                            <h1 className="white-clr text-uppercase">

                                <span
                                    className="d-block"
                                    data-aos="zoom-in-left"
                                    data-aos-duration={1800}
                                >
                                    Creative
                                </span>

                                <span>
                                    <span
                                        className="text-italic me-3"
                                        data-aos="zoom-in-right"
                                        data-aos-duration={2100}
                                    >
                                        Web
                                    </span>

                                    <span
                                        className="designers"
                                        data-text="Developer"
                                        data-aos="zoom-in"
                                        data-aos-duration={2000}
                                    >
                                        Developer
                                    </span>
                                </span>

                            </h1>
                        </div>

                        {/* Introduction and Buttons */}
                        <div className="hero-sponsor">

                            <div className="sponsor-inner mb-xxl-10 mb-xl-7 mb-lg-6 mb-6">
                                <p className="white-clr mb-4">
                                    I design and develop modern, responsive
                                    and user-friendly websites that help
                                    businesses build their online presence
                                    and turn ideas into digital experiences.
                                </p>

                                <div className="d-flex flex-wrap align-items-center gap-3">

                                    <Link
                                        href="/study-grid"
                                        className="touch-btn cmn-btn"
                                    >
                                        <span className="rot60">
                                            <i className="fas fa-arrow-up" />
                                        </span>
                                        View My Work
                                    </Link>

                                    <Link
                                        href="/contact"
                                        className="touch-btn cmn-btn"
                                    >
                                        <span className="rot60">
                                            <i className="fas fa-arrow-up" />
                                        </span>
                                        Let's Talk
                                    </Link>

                                </div>
                            </div>

                            <div className="brandin-wrap d-block">
                                <h4 className="white-clr brading-text">
                                    Web Design • Web Development • Creative Solutions
                                </h4>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

            {/* Experience and Projects */}
            <div className="hero-expriencebox d-flex align-items-center">

                <div className="expri-thumb">
                    <img
                        src="/assets/img/banner/bn-expri.png"
                        alt="Web developer workspace"
                    />
                </div>

                <div className="expri-content d-flex align-items-center gap-xxl-11 gap-xl-9 gap-lg-7 gap-6">

                    <div className="expri-cont-item">
                        <h6 className="white-clr mb-2">
                            Web
                        </h6>
                        <span className="yer spantext-clr">
                            Design
                        </span>
                    </div>

                    <div className="expri-cont-item">
                        <h6 className="white-clr mb-2">
                            Web
                        </h6>
                        <span className="yer spantext-clr">
                            Development
                        </span>
                    </div>

                </div>
            </div>

            {/* Decorative Element */}
            <img
                src="/assets/img/element/arrow-right-storke.png"
                alt=""
                className="hero-arrow"
            />

        </section>
    )
}
