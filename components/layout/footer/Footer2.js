
import Link from "next/link"

export default function Footer2() {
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
        <footer className="footer-version-two bg2-clr">
            <div className="footer-topversion-two pt-20 pb-20">
                <div className="container">
                    <div className="row gy-5 justify-content-between mt-xxl-5 mb-xxl-5">

                        <div className="col-xxl-6 col-xl-6 col-lg-7">
                            <div className="footer-widget">

                                <div className="footer-lets-title mb-xxl-20 mb-xl-15 mb-lg-10 mb-8">
                                    <span className="fdisplay-title d-flex gap-2 align-items-center mb-xxl-10 mb-xl-8 mb-lg-6 mb-6">
                                        Let's <span className="talk">build!</span>
                                    </span>

                                    <p className="pra-clr">
                                        Have an idea for a website or web application?
                                        I design and develop modern digital experiences
                                        that help turn ideas into functional websites.
                                        Let's discuss your next project.
                                    </p>
                                </div>

                                <div className="d-flex footer-widger-inner align-items-center flex-wrap gap-5">

                                    <div className="box">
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

                                    <div className="box2">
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
                            </div>
                        </div>

                        <div className="col-xxl-5 col-xl-6 col-lg-5">
                            <div className="footer-widget">

                                <div className="footer-lets-title mb-xxl-10 mb-xl-8 mb-6">
                                    <h4 className="footer-title mb-5">
                                        Let's Work Together
                                    </h4>

                                    <p className="pra-clr">
                                        Looking for someone to design or develop
                                        your website? Get in touch and tell me
                                        about your project.
                                    </p>
                                </div>

                                <Link
                                    href="/contact"
                                    className="getin-touch d-flex align-items-center justify-content-center gap-3 white-clr p-xxl-4 p-xl-3 p-lg-2 p-3 w-100 text-semibold"
                                >
                                    <span className="icons">
                                        <i className="fas fa-arrow-up theme-clr" />
                                    </span>
                                    Contact Me
                                </Link>

                                <div className="mt-5">
                                    <span className="fw-bold white-clr d-block mb-2">
                                        Brand
                                    </span>
                                    <span className="pra-clr">
                                        DEV. — Web Designer & Developer
                                    </span>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="footer-bottom-version-two bg1-clr px-xxl-6 px-6 py-xxl-6 py-xl-6 py-6">
                <div className="container">
                    <div className="d-md-flex gap-md-0 gap-4 d-grid align-items-center justify-content-md-between justify-content-center">

                        <p className="pra-clr text-center">
                            © {new Date().getFullYear()} DEV. All Rights Reserved.
                        </p>

                        <Link href="/" className="footer-logov1 m-md-0 m-auto">
                            <span className="fw-bold white-clr fs-3">
                                DEV<span style={{ color: "#16a34a" }}>.</span>
                            </span>
                        </Link>

                        <Link href="/contact" className="pra-clr text-center">
                            Let's Work Together
                        </Link>

                    </div>
                </div>
            </div>
        </footer>
    )
}
