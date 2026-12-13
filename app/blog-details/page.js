
import Layout from "@/components/layout/Layout"
import Link from "next/link"

const articles = {
    "professional-website": {
        category: "Web Design",
        title: "Why Every Business Needs a Professional Website",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "A professional website is one of the most important tools a business can have in today's digital world. It gives potential customers a place to learn about your services, understand your brand and find out how to contact you.",
        sections: [
            {
                heading: "Your Website Builds Your Online Presence",
                paragraphs: [
                    "When people hear about a business, one of the first things they often do is search for it online. A well-presented website gives visitors a central place to discover what the business offers.",
                    "Your website also gives you more control over how your brand is presented. You can communicate your values, showcase your work and explain your services in your own words."
                ]
            },
            {
                heading: "First Impressions Matter",
                paragraphs: [
                    "Good website design is about more than attractive colours and images. A professional layout, readable typography, clear navigation and consistent visual elements help visitors understand your business.",
                    "A confusing or outdated website can make it difficult for visitors to find information. A thoughtful design makes the experience easier and more enjoyable."
                ]
            },
            {
                heading: "What Makes a Good Business Website?",
                paragraphs: [
                    "A useful business website should make important information easy to find and work properly across different devices."
                ],
                bullets: [
                    "A clear introduction to the business and its services.",
                    "Responsive layouts for mobile phones, tablets and desktops.",
                    "Simple navigation and readable content.",
                    "Clear contact information and calls to action.",
                    "Fast loading pages and a consistent visual identity."
                ]
            }
        ],
        conclusion:
            "A professional website is not simply an online decoration. It is a digital platform that helps people understand your business and take the next step. Investing in good design and development can create a stronger experience for your visitors."
    },

    "responsive-web-design": {
        category: "Frontend",
        title: "What Makes a Website Responsive and User-Friendly?",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "People access websites from many different devices, including mobile phones, tablets, laptops and desktop computers. Responsive web design helps a website adapt to these different screen sizes without making the experience difficult for visitors.",
        sections: [
            {
                heading: "Understanding Responsive Design",
                paragraphs: [
                    "Responsive design is an approach to building websites that allows layouts and content to adjust to the screen being used.",
                    "Instead of creating completely separate websites for mobile and desktop users, developers use flexible layouts, responsive images and CSS media queries to create a consistent experience."
                ]
            },
            {
                heading: "The Role of User Experience",
                paragraphs: [
                    "A responsive website should not only fit the screen. It should also be comfortable to use. Text must be readable, buttons should be easy to tap and navigation should remain clear.",
                    "Visitors should not need to constantly zoom in, scroll sideways or struggle to find important information."
                ]
            },
            {
                heading: "Important Responsive Design Practices",
                bullets: [
                    "Use flexible layouts and CSS Grid or Flexbox.",
                    "Apply media queries for different screen sizes.",
                    "Make images scale within their containers.",
                    "Use readable font sizes and comfortable spacing.",
                    "Make navigation and buttons touch-friendly.",
                    "Test pages on different screen sizes."
                ]
            }
        ],
        conclusion:
            "Responsive design is an essential part of modern website development. When a website adapts to its visitors, it becomes easier to navigate and more accessible across devices."
    },

    "building-web-applications": {
        category: "Development",
        title: "From an Idea to a Functional Web Application",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "Every useful web application begins with an idea. Turning that idea into a working product requires more than writing code. It involves understanding the problem, planning the experience, designing the interface and building the functionality.",
        sections: [
            {
                heading: "Start by Understanding the Problem",
                paragraphs: [
                    "Before development begins, it is important to understand what the application is supposed to accomplish and who will use it.",
                    "Defining the main features and expected user actions helps prevent unnecessary complexity and gives the project a clear direction."
                ]
            },
            {
                heading: "Plan the Interface and Structure",
                paragraphs: [
                    "The interface determines how users interact with an application. Planning page layouts, navigation and important user journeys makes development more organized.",
                    "The technical structure also matters. Developers need to consider how information will be stored, how different pages communicate and how the application will handle user input."
                ]
            },
            {
                heading: "Build, Test and Improve",
                paragraphs: [
                    "Development turns the plan into a functional application. Frontend technologies create the interface, while backend technologies handle application logic and data.",
                    "Testing helps identify errors, usability problems and unexpected behaviour before the application is released."
                ],
                bullets: [
                    "Define the project requirements.",
                    "Plan the pages and user experience.",
                    "Build the frontend interface.",
                    "Develop backend functionality where needed.",
                    "Connect and organize the database.",
                    "Test the application and fix issues."
                ]
            }
        ],
        conclusion:
            "A successful web application is the result of thoughtful planning, structured development and continuous improvement. The goal is not just to make something that works, but to build something people can use confidently."
    },

    "good-interface-design": {
        category: "UI/UX Design",
        title: "The Importance of Good User Interface Design",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "A user interface is the part of a digital product that people see and interact with. Good interface design makes it easier for visitors to understand a website, find information and complete tasks.",
        sections: [
            {
                heading: "Design Should Make Things Clear",
                paragraphs: [
                    "A good interface communicates information in a clear and organized way. Headings, spacing, colours and typography help users understand which elements are important.",
                    "When a page is overcrowded or inconsistent, visitors may struggle to understand where to look or what to do next."
                ]
            },
            {
                heading: "Consistency Creates a Better Experience",
                paragraphs: [
                    "Using consistent buttons, colours, spacing and navigation patterns makes a website feel more organized.",
                    "Consistency also helps visitors learn how the website works. Once users understand a particular interaction, they can recognize similar elements on other pages."
                ]
            },
            {
                heading: "Elements of an Effective Interface",
                bullets: [
                    "Clear visual hierarchy.",
                    "Readable typography and appropriate contrast.",
                    "Consistent colours and spacing.",
                    "Easy-to-understand navigation.",
                    "Visible and meaningful buttons.",
                    "Layouts that work across different devices."
                ]
            }
        ],
        conclusion:
            "Good interface design is not about adding as many visual effects as possible. It is about making digital experiences clear, consistent and comfortable to use."
    },

    "frontend-and-backend": {
        category: "Technology",
        title: "Understanding Frontend and Backend Development",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "Web development is commonly divided into two major areas: frontend and backend development. Both work together to make websites and web applications functional.",
        sections: [
            {
                heading: "What Is Frontend Development?",
                paragraphs: [
                    "Frontend development focuses on the parts of a website that visitors see and interact with.",
                    "HTML provides the page structure, CSS controls its appearance and JavaScript adds interactive behaviour. Frameworks and libraries such as React and Next.js can help developers organize and build more complex interfaces."
                ]
            },
            {
                heading: "What Is Backend Development?",
                paragraphs: [
                    "Backend development handles the functionality that operates behind the interface. This can include user accounts, authentication, data processing and communication with databases.",
                    "Technologies such as PHP and database systems such as MySQL can be used to build the server-side features of a web application."
                ]
            },
            {
                heading: "How They Work Together",
                paragraphs: [
                    "Imagine a user signing into an online platform. The frontend displays the login form and collects the information. The backend receives the request, checks the submitted details and communicates with the database before returning a response.",
                    "Both sides are necessary for a complete application. A good interface needs reliable functionality behind it, and backend features need an interface through which users can interact."
                ],
                bullets: [
                    "Frontend: page structure, layout and interaction.",
                    "Backend: application logic and server-side processing.",
                    "Database: storing and retrieving information.",
                    "Integration: connecting the interface to application functionality."
                ]
            }
        ],
        conclusion:
            "Understanding frontend and backend development helps explain how modern websites work. Combining both areas allows developers to create complete digital experiences, from the visible interface to the functionality behind it."
    },

    "maintainable-websites": {
        category: "Web Development",
        title: "Building Websites That Are Easy to Maintain",
        image: "/assets/img/blog/blog-details-b1.png",
        intro:
            "Building a website is only one part of the development process. As a website grows, its code and structure need to remain understandable so that updates, improvements and fixes can be made without unnecessary difficulty.",
        sections: [
            {
                heading: "Why Code Organization Matters",
                paragraphs: [
                    "Organized code makes it easier to understand how a website works. Separating components, page content, styles and application logic helps developers locate the parts they need to update.",
                    "Reusable components also reduce duplication. When a shared component needs an improvement, developers can update it in one place rather than making the same change across multiple pages."
                ]
            },
            {
                heading: "Build With Future Changes in Mind",
                paragraphs: [
                    "Websites often need new features, content updates and design improvements. A maintainable structure makes these changes easier to introduce.",
                    "Clear naming, consistent formatting and sensible project organization can make a significant difference as a project becomes larger."
                ]
            },
            {
                heading: "Good Maintenance Practices",
                bullets: [
                    "Use clear file and folder structures.",
                    "Create reusable components where appropriate.",
                    "Keep dependencies and packages maintained.",
                    "Test important functionality after changes.",
                    "Keep backups and use version control.",
                    "Review security and performance regularly."
                ]
            }
        ],
        conclusion:
            "A well-built website should be considered an ongoing digital product, not a one-time task. Good development practices make it easier to maintain, improve and grow over time."
    }
}

export default function BlogDetails({ searchParams }) {
    const requestedSlug = searchParams?.post
    const article = articles[requestedSlug] || articles["professional-website"]

    const relatedArticles = Object.entries(articles)
        .filter(([slug]) => slug !== (requestedSlug || "professional-website"))
        .slice(0, 3)

    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Article Details"
            >
                <section className="blog-details pt-space pb-space">
                    <div className="container">
                        <div className="row g-5">

                            {/* Main Article */}
                            <div className="col-12 col-lg-8">
                                <article className="blog-post-details mb-xxl-10 mb-xl-8 mb-lg-7 mb-6">

                                    <div className="single-blog-post">

                                        <div className="post-featured-thumb w-100 mb-xxl-30 mb-xl-6 mb-5">
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="w-100"
                                            />
                                        </div>

                                        <div className="post-content">

                                            <div className="post-marry d-flex align-items-center gap-xxl-8 gap-xl-6 gap-4 gap-3 mb-xxl-5 mb-xl-4 mb-lg-3 mb-3">
                                                <span>
                                                    Developer Insights
                                                </span>

                                                <i className="fas fa-circle white" />

                                                <span>
                                                    {article.category}
                                                </span>
                                            </div>

                                            <div className="mb-xxl-10 mb-xl-8 mb-6">
                                                <span className="theme-clr mb-3 d-inline-block">
                                                    {article.category}
                                                </span>

                                                <h2 className="white mb-xxl-5 mb-3">
                                                    {article.title}
                                                </h2>

                                                <p className="pra-clr">
                                                    {article.intro}
                                                </p>
                                            </div>

                                            {article.sections.map((section, index) => (
                                                <div
                                                    key={section.heading}
                                                    className="mb-xxl-9 mb-xl-7 mb-5"
                                                >
                                                    <h4 className="white mb-xxl-4 mb-3">
                                                        {section.heading}
                                                    </h4>

                                                    {section.paragraphs?.map((paragraph, paragraphIndex) => (
                                                        <p
                                                            key={paragraphIndex}
                                                            className="pra-clr mb-3"
                                                        >
                                                            {paragraph}
                                                        </p>
                                                    ))}

                                                    {section.bullets && (
                                                        <ul className="blod-dlist d-grid gap-xl-2 gap-2 mt-4">
                                                            {section.bullets.map((bullet, bulletIndex) => (
                                                                <li key={bulletIndex}>
                                                                    {bullet}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}

                                            <div className="hilight-text py-xxl-8 py-xl-6 py-lg-5 py-4 px-xxl-10 px-xl-8 px-lg-6 px-4 mb-xxl-8 mb-xl-6 mb-lg-5 mb-4">
                                                <p>
                                                    Good digital experiences begin with
                                                    thoughtful ideas, clear design and
                                                    purposeful development.
                                                </p>
                                            </div>

                                            <div className="mb-xxl-8 mb-xl-6 mb-4">
                                                <h4 className="white mb-3">
                                                    Final Thoughts
                                                </h4>

                                                <p className="pra-clr">
                                                    {article.conclusion}
                                                </p>
                                            </div>

                                        </div>
                                    </div>
                                </article>

                                {/* Article Tags */}
                                <div className="tag-share d-flex align-items-center justify-content-between flex-wrap mb-xxl-8 mb-xl-7 mb-5 gap-3">
                                    <div className="tag d-flex align-items-center gap-3">
                                        <span>Category:</span>

                                        <span className="tag-clr">
                                            {article.category}
                                        </span>
                                    </div>

                                    <Link
                                        href="/blog-grid"
                                        className="theme-clr"
                                    >
                                        All Articles
                                        <i className="fas fa-arrow-right ms-2" />
                                    </Link>
                                </div>

                                {/* Related Articles */}
                                <div className="related-articles mt-xxl-10 mt-xl-8 mt-6">
                                    <h3 className="white mb-xxl-7 mb-5">
                                        More Developer Insights
                                    </h3>

                                    <div className="row g-4">
                                        {relatedArticles.map(([slug, related]) => (
                                            <div
                                                className="col-md-6"
                                                key={slug}
                                            >
                                                <div className="recent-items bg1-clr d-flex align-items-center gap-3 py-4 px-3 h-100">
                                                    <div className="recent-thumb">
                                                        <img
                                                            src="/assets/img/blog/details-small1.png"
                                                            alt={related.title}
                                                        />
                                                    </div>

                                                    <div className="recent-content">
                                                        <span className="pra-clr d-block mb-2 fs14">
                                                            {related.category}
                                                        </span>

                                                        <Link
                                                            href={`/blog-details?post=${slug}`}
                                                            className="htheme"
                                                        >
                                                            {related.title}
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Contact CTA */}
                                <div className="mt-xxl-10 mt-xl-8 mt-6">
                                    <div className="hilight-text py-xxl-8 py-xl-6 py-5 px-xxl-10 px-xl-8 px-5">
                                        <h4 className="white mb-3">
                                            Have a project in mind?
                                        </h4>

                                        <p className="pra-clr mb-4">
                                            Let's discuss how we can turn your
                                            ideas into a digital experience.
                                        </p>

                                        <Link
                                            href="/contact"
                                            className="base-btn"
                                        >
                                            Let's Talk
                                            <span className="rotcu">
                                                <i className="fa-solid fa-arrow-right-long" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>

                            </div>

                            {/* Sidebar */}
                            <div className="col-12 col-lg-4">
                                <aside className="blog-right-bar mt-lg-0 mt-4">

                                    {/* About */}
                                    <div className="box mb-xxl-10 mb-xl-8 mb-7">
                                        <div className="wid-title">
                                            <h6>About This Blog</h6>
                                        </div>

                                        <p className="pra-clr">
                                            Developer Insights is where I share
                                            ideas and knowledge about web design,
                                            frontend development, backend
                                            technologies and digital experiences.
                                        </p>
                                    </div>

                                    {/* Categories */}
                                    <div className="box mb-xxl-10 mb-xl-8 mb-7">
                                        <div className="wid-title">
                                            <h6>Topics</h6>
                                        </div>

                                        <div className="category">
                                            <ul className="d-grid gap-xxl-3 gap-3">
                                                {[
                                                    "Web Design",
                                                    "Frontend",
                                                    "Development",
                                                    "UI/UX Design",
                                                    "Technology",
                                                    "Web Development"
                                                ].map((category) => (
                                                    <li key={category}>
                                                        <Link href="/blog-grid">
                                                            {category}
                                                            <i className="fas fa-arrow-right" />
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Recent Articles */}
                                    <div className="box mb-xxl-10 mb-xl-8 mb-7">
                                        <div className="wid-title">
                                            <h6>More Articles</h6>
                                        </div>

                                        <div className="recent-postwrap">
                                            {relatedArticles.map(([slug, related]) => (
                                                <div
                                                    className="recent-items d-flex align-items-center gap-3 mb-4"
                                                    key={slug}
                                                >
                                                    <div className="recent-thumb">
                                                        <img
                                                            src="/assets/img/blog/details-small2.png"
                                                            alt={related.title}
                                                        />
                                                    </div>

                                                    <div className="recent-content">
                                                        <span className="pra-clr d-block mb-1">
                                                            {related.category}
                                                        </span>

                                                        <Link href={`/blog-details?post=${slug}`}>
                                                            {related.title}
                                                        </Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Contact */}
                                    <div className="box">
                                        <div className="wid-title">
                                            <h6>Let's Connect</h6>
                                        </div>

                                        <p className="pra-clr mb-4">
                                            Interested in working together
                                            or discussing a project?
                                        </p>

                                        <Link
                                            href="/contact"
                                            className="base-btn"
                                        >
                                            Contact Me
                                            <span className="rotcu">
                                                <i className="fa-solid fa-arrow-right-long" />
                                            </span>
                                        </Link>
                                    </div>

                                </aside>
                            </div>

                        </div>
                    </div>
                </section>
            </Layout>
        </>
    )
}
