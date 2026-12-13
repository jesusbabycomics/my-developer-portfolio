
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const pricingPlans = [
    {
        number: "01",
        name: "Starter Website",
        description:
            "A suitable option for individuals, startups and small businesses that need a professional online presence.",
        features: [
            "Responsive website design",
            "Modern and clean layout",
            "Essential website pages",
            "Contact form interface",
            "Mobile and tablet optimization",
            "Basic SEO-friendly structure",
        ],
        idealFor: "Personal websites and small business websites",
    },
    {
        number: "02",
        name: "Business Website",
        description:
            "A more complete website for businesses that need additional pages, features and a stronger digital presence.",
        features: [
            "Custom website design",
            "Multiple website pages",
            "Responsive frontend development",
            "Interactive website elements",
            "Contact form integration",
            "Performance optimization",
        ],
        idealFor: "Growing businesses and professional brands",
        featured: true,
    },
    {
        number: "03",
        name: "Custom Web Application",
        description:
            "A tailored development solution for projects that require dynamic functionality and database integration.",
        features: [
            "Custom application development",
            "Frontend and backend development",
            "Database integration",
            "User registration and login",
            "Custom dashboards and features",
            "Testing and bug fixing",
        ],
        idealFor: "Custom platforms and web applications",
    },
]

export default function Pricing() {
    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Project Pricing"
            >
                <section className="pricing-section pt-space pb-space position-relative">
                    <div className="container">

                        {/* Section Heading */}
                        <div className="pricing-title mb-xxl-15 mb-xl-12 mb-lg-10 mb-md-9 mb-sm-8 mb-7">
                            <div className="radius-btn cmn-border text-capitalize d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                Project Pricing
                            </div>

                            <h2 className="stitle">
                                Let's Find The Right
                                <span className="fw-400 d-block">
                                    Solution For Your Project
                                </span>
                            </h2>

                            <p className="pra-clr mt-4">
                                Every project is different. Choose a project
                                category to get an idea of the services
                                available. Final pricing depends on your
                                requirements, features and project scope.
                            </p>
                        </div>

                        {/* Pricing Plans */}
                        <div className="row g-xxl-7 g-lg-6 g-4 justify-content-center">
                            {pricingPlans.map((plan) => (
                                <div
                                    className="col-lg-12"
                                    key={plan.number}
                                >
                                    <div
                                        className={`mpricing-item other-pricing-item d-flex align-items-center ${
                                            plan.featured ? "featured-plan" : ""
                                        }`}
                                    >

                                        {/* Plan Information */}
                                        <div className="pricinge-head d-flex align-items-center ps-xxl-10 ps-xl-7 ps-lg-5 ps-5">
                                            <div className="box">
                                                <span className="theme-clr d-block mb-3">
                                                    {plan.number}
                                                </span>

                                                <h4 className="white-clr mb-xxl-8 mb-xl-6 mb-4">
                                                    {plan.name}
                                                </h4>

                                                <p className="pra-clr">
                                                    {plan.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Plan Features */}
                                        <div className="pricing-list-right d-lg-flex d-grid align-items-center justify-content-between gap-lg-4 gap-7 w-100 ps-xxl-20 ps-lg-10 ps-5 pe-xxl-10 pe-8 pb-lg-0 pb-6">

                                            <div>
                                                <ul className="pricing-list d-grid gap-xxl-2 gap-1">
                                                    {plan.features.map((feature) => (
                                                        <li
                                                            key={feature}
                                                            className="d-flex align-items-center gap-xxl-5 gap-xl-4 gap-lg-3 gap-2"
                                                        >
                                                            <span className="theme-clr">
                                                                <i className="fas fa-check-circle" />
                                                            </span>

                                                            <span className="pra-clr">
                                                                {feature}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <p className="pra-clr mt-4">
                                                    <strong>Ideal for:</strong>{" "}
                                                    {plan.idealFor}
                                                </p>
                                            </div>

                                            {/* Contact Button */}
                                            <div className="price-choose d-flex align-items-center gap-xxl-15 gap-xl-10 gap-lg-7 gap-md-6 gap-sm-4 gap-3">
                                                <h4 className="white">
                                                    Custom
                                                    <span className="month d-block">
                                                        Quote
                                                    </span>
                                                </h4>

                                                <Link
                                                    href={`/contact?service=${encodeURIComponent(plan.name)}`}
                                                    className="price-under d-flex align-items-center gap-2"
                                                >
                                                    Request Quote

                                                    <span className="rot60 d-block">
                                                        <i className="fas fa-arrow-up" />
                                                    </span>
                                                </Link>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Custom Project CTA */}
                        <div className="text-center mt-xxl-15 mt-xl-12 mt-10">
                            <h3 className="white-clr mb-4">
                                Have Something Different In Mind?
                            </h3>

                            <p className="pra-clr mb-6">
                                If your project doesn't fit into these
                                categories, let's discuss your ideas and
                                requirements.
                            </p>

                            <Link
                                href="/contact"
                                className="cmn-btn d-inline-flex align-items-center gap-2"
                            >
                                Discuss Your Project
                                <i className="fas fa-arrow-up" />
                            </Link>
                        </div>

                    </div>

                    {/* Decorative Element */}
                    <img
                        src="/assets/img/pricing/pricing-shape.png"
                        alt=""
                        aria-hidden="true"
                        className="prcing-shape"
                    />
                </section>
            </Layout>
        </>
    )
}
