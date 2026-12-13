
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const articles = [
    {
        id: 1,
        category: "Web Design",
        title: "Why Every Business Needs a Professional Website",
        description:
            "Explore how a well-designed website helps businesses establish credibility and build a stronger online presence.",
        image: "/assets/img/blog/mblog1.png",
        slug: "professional-website",
    },
    {
        id: 2,
        category: "Frontend",
        title: "What Makes a Website Responsive and User-Friendly?",
        description:
            "Learn why responsive layouts, accessible interfaces and simple navigation matter in modern web development.",
        image: "/assets/img/blog/mblog2.png",
        slug: "responsive-web-design",
    },
    {
        id: 3,
        category: "Development",
        title: "From an Idea to a Functional Web Application",
        description:
            "A look at the process of turning an idea into a working digital product through planning, design and development.",
        image: "/assets/img/blog/mblog3.png",
        slug: "building-web-applications",
    },
    {
        id: 4,
        category: "UI/UX Design",
        title: "The Importance of Good User Interface Design",
        description:
            "Discover how thoughtful layouts, typography and visual consistency improve the user experience.",
        image: "/assets/img/blog/mblog4.png",
        slug: "good-interface-design",
    },
    {
        id: 5,
        category: "Technology",
        title: "Understanding Frontend and Backend Development",
        description:
            "Understand how the visual side of a website connects with the server, database and application logic.",
        image: "/assets/img/blog/mblog5.png",
        slug: "frontend-and-backend",
    },
    {
        id: 6,
        category: "Web Development",
        title: "Building Websites That Are Easy to Maintain",
        description:
            "Why clean code, organized project structure and reliable development practices matter.",
        image: "/assets/img/blog/mblog6.png",
        slug: "maintainable-websites",
    },
]

export default function BlogGrid() {
    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Developer Insights"
            >
                <section className="blog-grid pt-space pb-space">
                    <div className="container">

                        {/* Blog Introduction */}
                        <div className="row justify-content-center mb-xxl-10 mb-xl-8 mb-6">
                            <div className="col-lg-8 text-center">
                                <span className="sub-title theme-clr">
                                    MY BLOG
                                </span>

                                <h2 className="white-clr mt-3">
                                    Ideas, Insights & Digital Experiences
                                </h2>

                                <p className="bspan-clr mt-4">
                                    Thoughts and insights about web design,
                                    frontend development, backend technologies
                                    and building better digital experiences.
                                </p>
                            </div>
                        </div>

                        {/* Blog Articles */}
                        <div className="row g-xxl-7 g-xl-6 g-6">
                            {articles.map((article) => (
                                <div
                                    className="col-lg-4 col-md-6 col-sm-6"
                                    key={article.id}
                                >
                                    <article className="blog-widget-item">

                                        <div className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4">
                                            <Link
                                                href={`/blog-details?post=${article.slug}`}
                                            >
                                                <img
                                                    src={article.image}
                                                    alt={article.title}
                                                    className="w-100 overflow-hidden"
                                                />
                                            </Link>
                                        </div>

                                        <div className="blog-cont">

                                            <div className="d-flex align-items-center gap-xxl-5 gap-xl-4 gap-3 mb-xxl-5 mb-xl-4 mb-3">

                                                <span className="radius-btn cmn-border radius100 py-xxl-1 py-1 px-xxl-4 px-3 theme-clr">
                                                    {article.category}
                                                </span>

                                            </div>

                                            <h5>
                                                <Link
                                                    href={`/blog-details?post=${article.slug}`}
                                                    className="white-clr"
                                                >
                                                    {article.title}
                                                </Link>
                                            </h5>

                                            <p className="bspan-clr mt-3">
                                                {article.description}
                                            </p>

                                            <Link
                                                href={`/blog-details?post=${article.slug}`}
                                                className="d-inline-flex align-items-center gap-2 mt-3 theme-clr"
                                            >
                                                Read Article
                                                <i className="fas fa-arrow-up rot60" />
                                            </Link>

                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>

                        {/* Contact CTA */}
                        <div className="text-center mt-xxl-12 mt-xl-10 mt-8">
                            <h3 className="white-clr mb-4">
                                Have a project in mind?
                            </h3>

                            <Link
                                href="/contact"
                                className="radius-btn cmn-btn"
                            >
                                Let's Work Together
                            </Link>
                        </div>

                    </div>
                </section>
            </Layout>
        </>
    )
}
