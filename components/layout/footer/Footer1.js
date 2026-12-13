
import Link from "next/link"

export default function Footer1() {
    const quickLinks = [
        { label: "Home", href: "/" },
        { label: "About Me", href: "/about" },
        { label: "Services", href: "/service" },
        { label: "Portfolio", href: "/study-grid" },
        { label: "Blog", href: "/blog-grid" },
        { label: "Contact", href: "/contact" }
    ]

    const services = [
        "Web Design",
        "Frontend Development",
        "Backend Development",
        "Website Maintenance"
    ]

    return (
        <footer className="footer-version-one zindex1 position-relative">
            <div className="container">

                {/* Footer Main Content */}
                <div className="footer-topversion-one pt-20 pb-20">
                    <div className="row gy-5 justify-content-between">

                        {/* About / Brand */}
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="footer-widget">

                                <Link href="/" className="brand-logo d-inline-block mb-5">
                                    <span className="fw-bold white-clr fs-3">
                                        DEV<span style={{ color: "#16a34a" }}>.</span>
                                    </span>
                                </Link>

                                <h5 className="footer-title mb-4">
                                    Web Designer & Developer
                                </h5>

                                <p className="pra-clr mb-5">
                                    I create modern, responsive and user-friendly
                                    websites and web applications, combining
                                    creative design with functional development.
                                </p>

                                <Link
                                    href="/contact"
                                    className="radius-btn d-inline-flex radius100 py-2 px-4 theme-border theme-clr style-2"
                                >
                                    Let's Work Together
                                    <span className="rot60 d-inline-block ml-10">
                                        <i className="fas fa-arrow-up theme-clr" />
                                    </span>
                                </Link>

                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-xl-2 col-lg-2 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    Quick Links
                                    <svg
                                        className="d-block mt-3"
                                        width={83}
                                        height={2}
                                        viewBox="0 0 83 2"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <line
                                            y1={-1}
                                            x2={83}
                                            y2={-1}
                                            transform="matrix(1 0 0 -1 0 0)"
                                            stroke="#16a34a"
                                            strokeWidth={2}
                                        />
                                    </svg>
                                </h5>

                                <ul className="link-footer d-grid gap-4">
                                    {quickLinks.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="d-flex align-items-center gap-2 flink-items pra-clr"
                                            >
                                                <span className="ani-icons">
                                                    <i className="fas fa-angle-double-right pra-clr" />
                                                </span>
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        </div>

                        {/* Services */}
                        <div className="col-xl-3 col-lg-3 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    My Services
                                    <svg
                                        className="d-block mt-3"
                                        width={83}
                                        height={2}
                                        viewBox="0 0 83 2"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <line
                                            y1={-1}
                                            x2={83}
                                            y2={-1}
                                            transform="matrix(1 0 0 -1 0 0)"
                                            stroke="#16a34a"
                                            strokeWidth={2}
                                        />
                                    </svg>
                                </h5>

                                <ul className="link-footer d-grid gap-4">
                                    {services.map((service) => (
                                        <li key={service}>
                                            <Link
                                                href="/service"
                                                className="d-flex align-items-center gap-2 flink-items pra-clr"
                                            >
                                                <span className="ani-icons">
                                                    <i className="fas fa-angle-double-right pra-clr" />
                                                </span>
                                                {service}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        </div>

                        {/* Contact */}
                        <div className="col-xl-3 col-lg-3 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    Get In Touch
                                    <svg
                                        className="d-block mt-3"
                                        width={83}
                                        height={2}
                                        viewBox="0 0 83 2"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <line
                                            y1={-1}
                                            x2={83}
                                            y2={-1}
                                            transform="matrix(1 0 0 -1 0 0)"
                                            stroke="#16a34a"
                                            strokeWidth={2}
                                        />
                                    </svg>
                                </h5>

                                <p className="pra-clr mb-5">
                                    Have a website idea or project in mind?
                                    Let's discuss how we can bring it to life.
                                </p>

                                <Link
                                    href="/contact"
                                    className="d-flex align-items-center gap-2 flink-items pra-clr mb-4"
                                >
                                    <i className="fas fa-envelope theme-clr" />
                                    Contact Me
                                </Link>

                                <Link
                                    href="/contact"
                                    className="d-flex align-items-center gap-2 flink-items pra-clr"
                                >
                                    <i className="fas fa-comments theme-clr" />
                                    Start a Project
                                </Link>

                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom-version-one d-sm-flex gap-sm-0 gap-4 d-grid align-items-center justify-content-sm-between justify-content-center bg2-clr px-xxl-7 px-6 py-xxl-6 py-xl-6 py-7 mb-xxl-10 mb-lg-9 mb-sm-8 mb-5">

                    <Link href="/" className="footer-logov1 m-sm-0 m-auto">
                        <span className="fw-bold white-clr fs-4">
                            DEV<span style={{ color: "#16a34a" }}>.</span>
                        </span>
                    </Link>

                    <Link
                        href="/"
                        className="footer-topscroll d-center themebg"
                        aria-label="Back to top"
                    >
                        <i className="fas fa-arrow-up" />
                    </Link>

                    <p className="pra-clr text-center">
                        © {new Date().getFullYear()} DEV. All Rights Reserved.
                    </p>

                </div>

            </div>
        </footer>
    )
}
