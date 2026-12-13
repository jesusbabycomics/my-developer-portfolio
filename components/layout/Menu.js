
import Link from "next/link"

export default function Menu() {
    const menuItems = [
        {
            label: "Home",
            href: "/"
        },
        {
            label: "About Me",
            href: "/about"
        },
        {
            label: "Services",
            href: "/service"
        },
        {
            label: "Portfolio",
            href: "/study-grid"
        },
        {
            label: "Blog",
            href: "/blog-grid"
        },
        {
            label: "Contact",
            href: "/contact"
        }
    ]

    return (
        <ul
            className="custom-nav d-lg-flex d-grid gap-xxl-10 gap-xl-8 gap-lg-5 gap-md-2 gap-2 pt-lg-0 pt-5"
            aria-label="Main navigation"
        >
            {menuItems.map((item) => (
                <li className="menu-item position-relative" key={item.href}>
                    <Link
                        href={item.href}
                        className="fw_500 white-clr"
                    >
                        {item.label}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
