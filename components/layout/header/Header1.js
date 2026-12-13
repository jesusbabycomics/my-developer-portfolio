
import Link from "next/link"
import Menu from "../Menu"

export default function Header1({
    scroll,
    isMobileMenu,
    handleMobileMenu
}) {
    return (
        <header
            className={`header-section cmn-fixed py-lg-0 py-6 ${
                scroll ? "animated fadeInDown header-fixed" : ""
            }`}
        >
            <div className="container">
                <div className="main-navbar">
                    <nav className="navbar-custom">
                        <div className="d-lg-flex flex-xl-nowrap flex-wrap align-items-center justify-content-lg-between">

                            {/* Brand Logo */}
                            <div className="d-flex align-items-center justify-content-between">

                                <Link
                                    href="/"
                                    className="brand-logo"
                                    aria-label="Home"
                                >
                                    <span className="fw-bold white-clr">
                                        DEV<span style={{ color: "#16a34a" }}>.</span>
                                    </span>
                                </Link>

                                {/* Mobile Navigation Toggle */}
                                <button
                                    className={`navbar-toggle-btn d-block d-lg-none ${
                                        isMobileMenu ? "open" : ""
                                    }`}
                                    type="button"
                                    onClick={handleMobileMenu}
                                    aria-label={
                                        isMobileMenu
                                            ? "Close navigation menu"
                                            : "Open navigation menu"
                                    }
                                    aria-expanded={isMobileMenu}
                                >
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                </button>

                            </div>

                            {/* Main Navigation */}
                            <div
                                className="navbar-toggle-item"
                                style={{
                                    display: isMobileMenu ? "block" : "none"
                                }}
                            >
                                <Menu />
                            </div>

                            {/* Contact Button */}
                            <div className="d-lg-flex d-none align-items-center">

                                <Link
                                    href="/contact"
                                    className="d-flex align-items-center gap-sm-3 gap-2 touch-btn cmn-btn"
                                >
                                    <span className="rot60">
                                        <i className="fas fa-arrow-up" />
                                    </span>

                                    Let's Talk
                                </Link>

                            </div>

                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
}
