
import "/public/assets/css/bootstrap.min.css"
import "/public/assets/css/all.min.css"
import "/public/assets/css/magnific-popup.css"
import "/public/assets/css/nice-select.css"
import "/public/assets/css/swiper.min.css"
import "/public/assets/css/aos.css"
import "/public/assets/css/main.css"

import { Manrope, Plus_Jakarta_Sans } from "next/font/google"

const manrope = Manrope({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--manrope",
    display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--jakarta",
    display: "swap",
})

export const metadata = {
    title: {
        default: "DEV. | Web Designer & Developer",
        template: "%s | DEV.",
    },
    description:
        "DEV. — Web Designer and Developer creating modern, responsive websites and custom web applications for businesses and individuals.",
    applicationName: "DEV.",
    keywords: [
        "Web Designer",
        "Web Developer",
        "Frontend Developer",
        "Backend Developer",
        "Website Design",
        "Next.js Developer",
        "PHP Developer",
        "React Developer",
    ],
    openGraph: {
        title: "DEV. | Web Designer & Developer",
        description:
            "Modern website design, frontend development, and custom web applications.",
        type: "website",
        siteName: "DEV.",
        url: "https://my-developer-portfolio-five-woad.vercel.app",
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${manrope.variable} ${jakarta.variable} position-relative bg2-clr`}>
                {children}
            </body>
        </html>
    )
}
