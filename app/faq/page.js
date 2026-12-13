
'use client'

import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from "react"

const faqItems = [
    {
        question: "What services do you offer?",
        answer: "I offer web design and development services, including responsive website design, frontend development, backend development, web application development and website maintenance. The exact services available depend on the requirements of each project."
    },
    {
        question: "How do I start a project with you?",
        answer: "You can start by visiting the Contact page and sending a message describing your project. Include what you want to build, the main features you need and any examples or references you have. We can then discuss the next steps."
    },
    {
        question: "How long does it take to build a website?",
        answer: "The timeline depends on the size and complexity of the project. A simple website generally requires less time than a custom web application with user accounts, database integration and other advanced features. A realistic timeline can be discussed after reviewing your requirements."
    },
    {
        question: "Will my website work on mobile devices?",
        answer: "Yes. Responsive design is an important part of modern website development. The aim is to make your website adapt to different screen sizes, including smartphones, tablets, laptops and desktop computers."
    },
    {
        question: "Can you build a custom web application?",
        answer: "Custom web applications can include features such as user registration, login systems, dashboards, database integration, forms and other dynamic functionality. The required features and technical approach will depend on the project."
    },
    {
        question: "Which technologies do you work with?",
        answer: "My development interests and working technologies include HTML, CSS, JavaScript, React, Next.js, PHP and MySQL. The technology selected for a project depends on its requirements and intended functionality."
    },
    {
        question: "Will I be able to update my website later?",
        answer: "Yes. Websites can be structured to support future content changes, improvements and additional features. The available editing options depend on how the website is built. A content management system or custom administration dashboard can also be considered when needed."
    },
    {
        question: "Do you provide website maintenance?",
        answer: "Website maintenance can include content updates, bug fixes, performance improvements, security updates and general technical support. The maintenance requirements and ongoing arrangements should be agreed upon for each project."
    },
    {
        question: "How much does a website cost?",
        answer: "The cost depends on the type of website, the number of pages, the design requirements and the functionality involved. A simple business website and a custom web application have different development requirements. Contact me with your project details to discuss pricing."
    },
    {
        question: "What information should I provide before starting?",
        answer: "It helps to provide a description of your business or idea, the purpose of the website, the features you need, your preferred design style and any examples you like. If you already have branding, text or images, those can also help with planning."
    }
]

export default function Faq() {
    const [isAccordion, setIsAccordion] = useState(1)

    const handleAccordion = (key) => {
        setIsAccordion((previous) =>
            previous === key ? null : key
        )
    }

    const leftFaqs = faqItems.slice(0, 5)
    const rightFaqs = faqItems.slice(5, 10)

    const renderFaq = (items, startIndex) => (
        <div className="accordion-section">
            {items.map((item, index) => {
                const key = startIndex + index + 1
                const isOpen = isAccordion === key
                const answerId = `faq-answer-${key}`

                return (
                    <div
                        className={`accordion-single mb-xxl-4 mb-4 py-xxl-7 py-xl-6 py-lg-4 py-3 px-xxl-8 px-xl-7 px-lg-6 px-4 ${
                            isOpen ? "active" : ""
                        }`}
                        key={key}
                    >
                        <h5 className="header-area mb-0">
                            <button
                                className="accordion-btn d-flex align-items-center text-start position-relative w-100"
                                type="button"
                                onClick={() => handleAccordion(key)}
                                aria-expanded={isOpen}
                                aria-controls={answerId}
                            >
                                {item.question}
                            </button>
                        </h5>

                        <div
                            id={answerId}
                            className="content-area"
                            hidden={!isOpen}
                        >
                            <div className="content-body pt-4">
                                <p className="pra-clr">
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )

    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Frequently Asked Questions"
            >
                <section className="Faqs-section pt-space pb-space">
                    <div className="container">

                        {/* FAQ Heading */}
                        <div className="faqs-title text-center mb-xxl-15 mb-xl-12 mb-lg-10 mb-md-9 mb-sm-8 mb-7">

                            <span className="radius-btn cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                FAQ'S
                            </span>

                            <h2 className="stitle">
                                Frequently Asked <span className="fw-400">Questions</span>
                            </h2>

                            <p className="pra-clr mt-4 mx-auto">
                                Find answers to common questions about my web
                                design and development services, project
                                planning, technologies and working process.
                            </p>
                        </div>

                        {/* FAQ Accordion */}
                        <div className="row g-xxl-7 g-lg-6 g-0 justify-content-center">

                            <div className="col-lg-6">
                                <div className="faq">
                                    {renderFaq(leftFaqs, 0)}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="faq">
                                    {renderFaq(rightFaqs, 5)}
                                </div>
                            </div>

                        </div>

                        {/* Contact CTA */}
                        <div className="text-center mt-xxl-12 mt-xl-10 mt-8">

                            <h3 className="white mb-3">
                                Still Have Questions?
                            </h3>

                            <p className="pra-clr mb-5">
                                Have a project in mind or need more information?
                                Feel free to get in touch.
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

                    </div>
                </section>
            </Layout>
        </>
    )
}
