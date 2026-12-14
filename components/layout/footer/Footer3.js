
import Link from "next/link"

export default function Footer3() {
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

    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer-version-three bg1-clr">
            <div className="container">

                <div className="footer-topversion-one pb-20">

                    <div className="footer-v3-titlewrap d-flex align-items-center justify-content-between flex-wrap gap-4 pb-xxl-15 pb-xl-10 pb-8">
                        <span className="footer-v3-title">
                            Let's build!
                        </span>

                        <Link
                            href="/contact"
                            className="getin-touch d-flex align-items-center gap-3 white-clr p-4"
                        >
                            <span className="icons">
                                <i className="fas fa-arrow-up theme-clr" />
                            </span>
                            Start a Project
                        </Link>
                    </div>

                    <div className="row gy-5 mt-xxl-5 mb-xxl-5 justify-content-between">

                        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6">
                            <div className="footer-widget">

                                <Link href="/" className="d-inline-block mb-5">
                                    <span className="fw-bold white-clr fs-2">
                                        DEV<span style={{ color: "#16a34a" }}>.</span>
                                    </span>
                                </Link>

                                <h5 className="footer-title mb-4">
                                    Web Designer & Developer
                                </h5>

                                <p className="pra-clr mb-5">
                                    I design and develop modern, responsive and
                                    user-friendly websites and web applications.
                                    My goal is to turn ideas into meaningful
                                    digital experiences through creative design
                                    and functional development.
                                </p>

                                <Link
                                    href="/contact"
                                    className="theme-clr"
                                >
                                    Let's work together
                                    <i className="fas fa-arrow-up ms-2" />
                                </Link>

                            </div>
                        </div>

                        <div className="col-xxl-2 col-xl-2 col-lg-2 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    Quick Links
                                    <span
                                        className="d-block mt-3"
                                        style={{
                                            width: "83px",
                                            height: "2px",
                                            backgroundColor: "#16a34a"
                                        }}
                                    />
                                </h5>

                                <ul className="link-footer d-grid gap-xxl-5 gap-4">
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

                        <div className="col-xxl-2 col-xl-2 col-lg-2 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    My Services
                                    <span
                                        className="d-block mt-3"
                                        style={{
                                            width: "83px",
                                            height: "2px",
                                            backgroundColor: "#16a34a"
                                        }}
                                    />
                                </h5>

                                <ul className="link-footer d-grid gap-xxl-5 gap-4">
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

                        <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6">
                            <div className="footer-widget">

                                <h5 className="footer-title mb-xxl-7 mb-xl-6 mb-5">
                                    Get In Touch
                                    <span
                                        className="d-block mt-3"
                                        style={{
                                            width: "83px",
                                            height: "2px",
                                            backgroundColor: "#16a34a"
                                        }}
                                    />
                                </h5>

                                <p className="pra-clr mb-5">
                                    Have a website idea or project in mind?
                                    Get in touch and tell me what you would
                                    like to create.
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
                                    Discuss a Project
                                </Link>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="footer-bottom-version-two bg2-clr py-xxl-10 py-xl-8 py-lg-7 py-6">
                <div className="container">

                    <div className="text-sm-start text-center d-sm-flex gap-sm-0 gap-3 d-grid align-items-center justify-content-sm-between justify-content-center">

                        <p className="pra-clr">
                            © {currentYear} DEV. All Rights Reserved.
                        </p>

                        <Link href="/" className="pra-clr">
                            Designed & Developed with care.
                        </Link>

                        <Link href="/contact" className="theme-clr">
                            Let's Talk
                        </Link>

                    </div>

                </div>
            </div>
        </footer>
    )
}
