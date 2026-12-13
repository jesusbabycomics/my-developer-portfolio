
'use client'

import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

const projects = {
    neh: {
        title: "Noble Equity Holdings",
        category: "Financial Web Application",
        description:
            "A financial platform project focused on providing users with a digital environment for account management, investment information, and financial activities.",
        overview:
            "The project explores how a financial platform can organize account information and investment-related features into a clear and accessible interface. The focus is on usability, structured information, and practical functionality.",
        challenge:
            "Financial platforms need to present important information in a way that users can understand easily. The challenge is to organize account information, balances, investment features, and user interactions into a consistent experience.",
        approach:
            "The development approach focuses on structured pages, organized database interactions, account functionality, and a consistent interface. The implementation uses suitable backend and frontend technologies to support the platform's requirements.",
        solution:
            "The project brings together interface design and application functionality in one platform. Its features and implementation can be expanded as the platform requirements evolve.",
        categoryType: "Web Application",
        technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        image: "/assets/img/case/case-b1.png",
        imageOne: "/assets/img/case/case-m1.png",
        imageTwo: "/assets/img/case/case-m2.png",
        features: [
            "User account interface",
            "Dashboard and balance presentation",
            "Database-driven functionality",
            "Investment-related features",
            "Responsive page layouts",
            "Account management workflows"
        ],
        status: "Development Project"
    },

    jmr: {
        title: "Jaysim Music Records",
        category: "Music & Entertainment Website",
        description:
            "A digital platform concept for a music record label, designed to communicate its identity and provide an online space for music, artists, and entertainment content.",
        overview:
            "The project focuses on presenting a music brand through a modern digital experience. The website structure is intended to make it easier for visitors to explore the label, discover its identity, and engage with its content.",
        challenge:
            "A music label website needs to communicate its identity while making its content easy to explore. The challenge is to combine visual presentation, clear navigation, and an engaging experience for music audiences.",
        approach:
            "The design and development approach emphasizes brand presentation, content organization, responsive layouts, and straightforward navigation.",
        solution:
            "The project provides a foundation for presenting a music and entertainment brand online, with room to expand its artist, music, and media content.",
        categoryType: "Music & Entertainment",
        technologies: ["Web Design", "HTML", "CSS", "JavaScript", "Responsive UI"],
        image: "/assets/img/case/case-b1.png",
        imageOne: "/assets/img/case/case-m1.png",
        imageTwo: "/assets/img/case/case-m2.png",
        features: [
            "Music brand presentation",
            "Artist and entertainment content",
            "Organized website navigation",
            "Responsive page layouts",
            "Visual brand consistency",
            "Content-focused interface"
        ],
        status: "Website Project"
    }
}

export default function StudyDetails() {
    const searchParams = useSearchParams()

    const projectKey = searchParams.get("project") || "neh"
    const project = projects[projectKey] || projects.neh

    return (
        <>
            <Layout
                headerStyle={2}
                footerStyle={3}
                breadcrumbTitle="Project Details"
            >
                <section className="case-study pt-space pb-space">
                    <div className="container">

                        {/* PROJECT HEADER */}
                        <div className="mb-xxl-10 mb-xl-8 mb-6">

                            <span className="theme-clr fw_500 mb-3 d-inline-block">
                                PROJECT CASE STUDY
                            </span>

                            <h2 className="white-clr mb-4">
                                {project.title}
                            </h2>

                            <p className="pra-clr">
                                {project.description}
                            </p>

                        </div>

                        {/* PROJECT IMAGE AND INFORMATION */}
                        <div className="row g-xxl-7 g-xl-6 g-5 mb-xxl-13 mb-10">

                            <div className="col-lg-8">
                                <div
                                    className="case-thumb1 w-100"
                                    data-aos="zoom-in"
                                    data-aos-duration={1500}
                                >
                                    <img
                                        src={project.image}
                                        alt={`${project.title} project`}
                                        className="w-100"
                                    />
                                </div>
                            </div>

                            <div
                                className="col-lg-4"
                                data-aos="zoom-in-left"
                                data-aos-duration={1600}
                            >
                                <div className="case-content-box bg1-clr py-xxl-10 py-xl-9 py-lg-8 py-6 px-xxl-10 px-xl-8 px-lg-6 px-5">

                                    <h4 className="white-clr mb-xxl-7 mb-5">
                                        Project Information
                                    </h4>

                                    <ul className="case-infobox mb-0">

                                        <li className="d-flex align-items-center justify-content-between gap-2 mb-4">
                                            <span className="white-clr">
                                                Category:
                                            </span>
                                            <span className="white-clr text-end">
                                                {project.category}
                                            </span>
                                        </li>

                                        <li className="d-flex align-items-center justify-content-between gap-2 mb-4">
                                            <span className="white-clr">
                                                Type:
                                            </span>
                                            <span className="white-clr">
                                                {project.categoryType}
                                            </span>
                                        </li>

                                        <li className="d-flex align-items-center justify-content-between gap-2 mb-4">
                                            <span className="white-clr">
                                                Status:
                                            </span>
                                            <span className="white-clr">
                                                {project.status}
                                            </span>
                                        </li>

                                    </ul>

                                    <div className="mt-xxl-7 mt-5">
                                        <h6 className="white-clr mb-3">
                                            Technologies
                                        </h6>

                                        <div className="d-flex flex-wrap gap-2">
                                            {project.technologies.map((technology) => (
                                                <span
                                                    key={technology}
                                                    className="radius-btn cmn-border radius100 py-2 px-3 theme-clr"
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* PROJECT OVERVIEW */}
                        <div className="case-study-detials-inner">

                            <div className="interesting-fact mb-xxl-9 mb-xl-7 mb-6">
                                <h3 className="white-clr">
                                    Behind the Project
                                </h3>
                            </div>

                            <h4 className="mb-xxl-7 mb-4 white-clr">
                                01. Project Overview
                            </h4>

                            <p className="pra-clr mb-xxl-10 mb-7">
                                {project.overview}
                            </p>

                            {/* THE CHALLENGE */}
                            <h4 className="mb-xxl-7 mb-4 white-clr">
                                02. The Challenge
                            </h4>

                            <p className="pra-clr mb-xxl-10 mb-7">
                                {project.challenge}
                            </p>

                            {/* PROJECT IMAGES */}
                            <div className="row g-xxl-7 g-4 py-xxl-10 py-7">

                                <div className="col-sm-6">
                                    <div className="challenge-thumb w-100">
                                        <img
                                            src={project.imageOne}
                                            alt={`${project.title} project detail one`}
                                            className="w-100"
                                        />
                                    </div>
                                </div>

                                <div className="col-sm-6">
                                    <div className="challenge-thumb w-100">
                                        <img
                                            src={project.imageTwo}
                                            alt={`${project.title} project detail two`}
                                            className="w-100"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* DEVELOPMENT APPROACH */}
                            <h4 className="mb-xxl-7 mb-4 white-clr">
                                03. My Approach
                            </h4>

                            <p className="pra-clr mb-xxl-10 mb-7">
                                {project.approach}
                            </p>

                            {/* PROJECT FEATURES */}
                            <div className="finul-result">

                                <h4 className="mb-xxl-7 mb-4 white-clr">
                                    04. Project Features
                                </h4>

                                <div className="row g-4">

                                    {project.features.map((feature, index) => (
                                        <div
                                            className="col-md-6"
                                            key={feature}
                                        >
                                            <div className="d-flex align-items-center gap-3 cmn-border p-3 h-100">

                                                <span className="theme-clr fw-bold">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span className="pra-clr">
                                                    {feature}
                                                </span>

                                            </div>
                                        </div>
                                    ))}

                                </div>

                            </div>

                            {/* PROJECT OUTCOME */}
                            <div className="mt-xxl-10 mt-xl-8 mt-6">

                                <h4 className="mb-xxl-7 mb-4 white-clr">
                                    05. Project Outcome
                                </h4>

                                <p className="pra-clr">
                                    {project.solution}
                                </p>

                            </div>

                        </div>

                        {/* OTHER PROJECTS */}
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-4 mt-xxl-15 mt-xl-10 mt-9 py-xxl-6 py-xl-5 py-4 bb-border">

                            <Link
                                href="/study-grid"
                                className="d-flex align-items-center gap-3 white-clr"
                            >
                                <i className="fas fa-arrow-left theme-clr" />
                                Back to Portfolio
                            </Link>

                            <Link
                                href={`/study-details?project=${projectKey === "neh" ? "jmr" : "neh"}`}
                                className="d-flex align-items-center gap-3 white-clr"
                            >
                                View {projectKey === "neh" ? "Next" : "Previous"} Project
                                <i className="fas fa-arrow-right theme-clr" />
                            </Link>

                        </div>

                        {/* CONTACT CTA */}
                        <div className="text-center mt-xxl-10 mt-xl-8 mt-6">

                            <h3 className="white-clr mb-4">
                                Have a Similar Project?
                            </h3>

                            <p className="pra-clr mb-xxl-7 mb-5">
                                Let's discuss your ideas and work together
                                to create something meaningful.
                            </p>

                            <Link
                                href="/contact"
                                className="radius-btn radius100 py-xxl-3 py-3 px-xxl-7 px-5 theme-bg white-clr"
                            >
                                Start a Project
                            </Link>

                        </div>

                    </div>
                </section>
            </Layout>
        </>
    )
}
