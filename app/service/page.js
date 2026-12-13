'use client'

import { useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout/Layout'

const services = [
    {
        number: '01',
        title: 'Web Design',
        description:
            'I create clean, modern and visually appealing website designs that communicate your brand and provide a great experience for visitors.',
        features: [
            'Website layout and structure',
            'Modern UI design',
            'User-friendly interfaces',
            'Mobile-first design',
        ],
        image: '/assets/img/service/tab1.png',
    },
    {
        number: '02',
        title: 'Frontend Development',
        description:
            'I turn designs and ideas into responsive websites using modern frontend technologies, with attention to performance and usability.',
        features: [
            'HTML, CSS and JavaScript',
            'Responsive web development',
            'React and Next.js',
            'Interactive website components',
        ],
        image: '/assets/img/service/tab2.png',
    },
    {
        number: '03',
        title: 'Backend Development',
        description:
            'I build the functionality behind websites and web applications, connecting user interfaces to databases and server-side systems.',
        features: [
            'PHP development',
            'MySQL database integration',
            'User authentication',
            'Forms and dynamic functionality',
        ],
        image: '/assets/img/service/tab3.png',
    },
    {
        number: '04',
        title: 'Website Maintenance',
        description:
            'I help keep websites updated, functional and reliable through improvements, troubleshooting and ongoing maintenance.',
        features: [
            'Website updates',
            'Bug fixing and troubleshooting',
            'Performance improvements',
            'Content and layout updates',
        ],
        image: '/assets/img/service/tab4.png',
    },
]

export default function Service() {
    const [activeService, setActiveService] = useState(1)

    const toggleService = (number) => {
        setActiveService((current) =>
            current === number ? null : number
        )
    }

    return (
        <Layout
            headerStyle={2}
            footerStyle={3}
            breadcrumbTitle="My Services"
        >
            {/* Services Section */}
            <section className="service-section pt-space pb-space">
                <div className="container">

                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-5 mb-xxl-17 mb-xl-12 mb-lg-10 mb-md-10 mb-sm-10 mb-9">

                        <div className="pricing-title">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                WHAT I OFFER
                            </div>

                            <h2 className="stitle">
                                Services I <span className="fw-400">Provide</span>
                            </h2>

                            <p className="mt-4">
                                Practical digital solutions to help bring your ideas
                                and business online.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className="radius-btn d-inline-flex radius100 py-xxl-2 py-2 px-xxl-5 px-5 theme-border theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5 style-2"
                        >
                            Start a Project
                            <span className="rot60 d-inline-block">
                                <i className="fas fa-arrow-up theme-clr" />
                            </span>
                        </Link>

                    </div>

                    {/* Service Accordion */}
                    <div className="row g-xxl-6 g-4">
                        <div className="service-tabing-wrap Faqs-section position-relative">

                            {services.map((service) => {
                                const isActive =
                                    activeService === Number(service.number)

                                return (
                                    <div
                                        className={`accordion-single py-xxl-9 py-xl-7 py-lg-6 py-5 bt-border ${isActive ? 'active' : ''
                                            }`}
                                        key={service.number}
                                    >

                                        <div className="header-area">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleService(
                                                        Number(service.number)
                                                    )
                                                }
                                                className="accordion-btn justify-content-between d-flex align-items-center text-start position-relative w-100"
                                                aria-expanded={isActive}
                                                aria-controls={`service-panel-${service.number}`}
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    padding: 0,
                                                    color: 'inherit',
                                                    cursor: 'pointer',
                                                    textAlign: 'left',
                                                }}
                                            >

                                                <div className="mtitle-ara">

                                                    <span className="d-inline-flex serial-badge align-items-center gap-4 cmn-border radius100 white-clr">
                                                        {service.number}

                                                        <span className="rot60 d-inline-block theme-clr">
                                                            <i className="fa-solid fa-arrow-right" />
                                                        </span>
                                                    </span>

                                                    <span className="mtitle d-block mt-6 white-clr">
                                                        {service.title}
                                                    </span>

                                                    <span className="pras mt-xxl-7 mt-xl-5 mt-4 d-block">
                                                        {service.description}
                                                    </span>

                                                </div>

                                                <div className="images-remove-area d-lg-flex d-none align-items-center gap-xxl-8 gap-4">

                                                    <ul className="modern-list d-grid gap-2">
                                                        {service.features.map(
                                                            (feature) => (
                                                                <li
                                                                    className="d-flex align-items-center gap-2"
                                                                    key={feature}
                                                                >
                                                                    <i className="fas fa-chevron-right" />
                                                                    {feature}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>

                                                    <div className="tab-remove-thumb">
                                                        <img
                                                            src={service.image}
                                                            alt={service.title}
                                                        />
                                                    </div>

                                                </div>

                                            </button>

                                        </div>

                                        {/* Mobile / expanded content */}
                                        <div
                                            id={`service-panel-${service.number}`}
                                            hidden={!isActive}
                                            className="mt-5 d-lg-none"
                                        >
                                            <ul className="modern-list d-grid gap-2">
                                                {service.features.map(
                                                    (feature) => (
                                                        <li
                                                            className="d-flex align-items-center gap-2"
                                                            key={feature}
                                                        >
                                                            <i className="fas fa-chevron-right" />
                                                            {feature}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>

                                    </div>
                                )
                            })}

                        </div>
                    </div>

                </div>
            </section>

            {/* Moving Text */}
            <div className="digital-solution mb-xxl-4 pb-lg-0 pb-15">
                <div className="mycustom-marque">
                    <div className="scrolling-wrap">

                        {[1, 2].map((item) => (
                            <div className="comm" key={item}>
                                <div className="cmn-textslide">
                                    WEB DESIGN
                                </div>

                                <div className="cmn-textslide text-custom-storke">
                                    WEB DEVELOPMENT
                                </div>

                                <div>
                                    <img
                                        src="/assets/img/client/text-slide.png"
                                        alt=""
                                    />
                                </div>

                                <div className="cmn-textslide">
                                    DIGITAL EXPERIENCES
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>

            {/* Call To Action */}
            <section className="service-section pt-space pb-space">
                <div className="container">

                    <div className="text-center">

                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr mb-5">
                            HAVE A PROJECT IN MIND?
                        </div>

                        <h2 className="stitle">
                            Let's Build Something <span className="fw-400">Great Together</span>
                        </h2>

                        <p className="mt-4">
                            Have an idea, a business website or a web application
                            in mind? Let's discuss how we can bring it to life.
                        </p>

                        <div className="mt-8">
                            <Link
                                href="/contact"
                                className="radius-btn d-inline-flex radius100 py-xxl-3 py-3 px-xxl-7 px-6 theme-border theme-clr gap-3 style-2"
                            >
                                Let's Talk
                                <span className="rot60 d-inline-block">
                                    <i className="fas fa-arrow-up theme-clr" />
                                </span>
                            </Link>
                        </div>

                    </div>

                </div>
            </section>

        </Layout>
    )
}