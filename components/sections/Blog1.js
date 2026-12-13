
import Link from "next/link"

export default function Blog1() {
    const articles = [
        {
            image: "/assets/img/blog/mblog1.png",
            category: "Web Design",
            title: "Why Every Business Needs a Professional Website",
            link: "/blog-details"
        },
        {
            image: "/assets/img/blog/mblog2.png",
            category: "Development",
            title: "What Makes a Website Responsive and User-Friendly?",
            link: "/blog-details"
        },
        {
            image: "/assets/img/blog/mblog3.png",
            category: "Technology",
            title: "From an Idea to a Functional Web Application",
            link: "/blog-details"
        }
    ]

    return (
        <section className="home-blog-version1 pb-space pt-space">
            <div className="container zindex position-relative">

                {/* Section heading */}
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-5 mb-xxl-15 mb-xl-12 mb-lg-10 mb-md-10 mb-sm-10 mb-9">
                    <div className="pricing-title">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                            DEVELOPER INSIGHTS
                        </div>

                        <h2 className="stitle">
                            Ideas, Tips &
                            <span className="fw-400"> Insights</span>
                            <span className="d-block fw-semibold">
                                From My Workspace
                            </span>
                        </h2>
                    </div>

                    <Link
                        href="/blog-grid"
                        className="radius-btn d-inline-flex radius100 py-xxl-2 py-2 px-xxl-5 px-5 theme-border theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5 style-2"
                    >
                        View All Articles

                        <span className="rot60 d-inline-block">
                            <i className="fas fa-arrow-up theme-clr" />
                        </span>
                    </Link>
                </div>

                {/* Blog articles */}
                <div className="row g-xxl-7 g-xl-6 g-4">
                    {articles.map((article, index) => (
                        <div
                            className="col-lg-4 col-md-6 col-sm-6"
                            key={index}
                        >
                            <div className="blog-widget-item">

                                <div className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4">
                                    <Link href={article.link}>
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="w-100 overflow-hidden"
                                        />
                                    </Link>
                                </div>

                                <div className="blog-cont">
                                    <div className="d-flex align-items-center gap-xxl-5 gap-xl-4 gap-3 mb-xxl-5 mb-xl-4 mb-3">
                                        <span className="radius-btn cmn-border radius100 py-xxl-1 py-1 px-xxl-4 px-3 theme-clr style-2">
                                            {article.category}
                                        </span>
                                    </div>

                                    <h5>
                                        <Link
                                            href={article.link}
                                            className="white-clr"
                                        >
                                            {article.title}
                                        </Link>
                                    </h5>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}
