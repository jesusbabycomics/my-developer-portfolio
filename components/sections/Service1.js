
'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Service1() {
    const [isAccordion, setIsAccordion] = useState(1)

    const services = [
        {
            id: 1,
            number: '01',
            title: 'Web Design',
            description:
                'Creating modern, visually engaging and user-friendly website designs that communicate your brand and provide an excellent user experience.',
            features: [
                'UI/UX Design',
                'Website Layout Design',
                'Responsive Design',
                'Landing Page Design'
            ],
            image: '/assets/img/service/tab1.png'
        },
        {
            id: 2,
            number: '02',
            title: 'Web Development',
            description:
                'Building responsive, fast and functional websites that work smoothly across desktops, tablets and mobile devices.',
            features: [
                'Frontend Development',
                'Responsive Websites',
                'Interactive Interfaces',
                'Website Optimization'
            ],
            image: '/assets/img/service/tab2.png'
        },
        {
            id: 3,
            number: '03',
            title: 'Backend Development',
            description:
                'Developing database-driven web applications with reliable server-side functionality, secure data handling and efficient business logic.',
            features: [
                'PHP Development',
                'MySQL Database',
                'User Authentication',
                'Database Integration'
            ],
            image: '/assets/img/service/tab3.png'
        },
        {
            id: 4,
            number: '04',
            title: 'Website Maintenance',
            description:
                'Helping websites stay secure, updated and reliable through regular maintenance, troubleshooting and continuous improvements.',
            features: [
                'Bug Fixing',
                'Website Updates',
                'Performance Improvements',
                'Technical Support'
            ],
            image: '/assets/img/service/tab4.png'
        }
    ]

    const handleAccordion = (key) => {
        setIsAccordion(prevState => prevState === key ? null : key)
    }

    return (
        <section className="service-section pt-space pb-space">
            <div className="container position-relative">

                {/* Section Heading */}
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-5 mb-xxl-17 mb-xl-12 mb-lg-10 mb-md-10 mb-sm-10 mb-9">

                    <div className="pricing-title">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                            WHAT I DO
                        </div>

                        <h2 className="stitle">
                            Services I <span className="fw-400">Provide</span>
                        </h2>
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

                {/* Services Accordion */}
                <div className="row g-xxl-6 g-4">
                    <div className="service-tabing-wrap Faqs-section">

                        {services.map((service) => (
                            <div
                                key={service.id}
                                className={`accordion-single py-xxl-9 py-xl-7 py-lg-6 py-5 bt-border ${
                                    isAccordion === service.id ? 'active' : ''
                                }`}
                            >

                                <div
                                    className="header-area"
                                    onClick={() => handleAccordion(service.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault()
                                            handleAccordion(service.id)
                                        }
                                    }}
                                    aria-expanded={isAccordion === service.id}
                                >

                                    <div className="accordion-btn justify-content-between d-flex align-items-center text-start position-relative w-100">

                                        {/* Service Information */}
                                        <div className="mtitle-ara">

                                            <span className="d-inline-flex serial-badge align-items-center gap-4 cmn-border radius100 white-clr">
                                                {service.number}

                                                <span className="rot60 d-inline-block theme-clr">
                                                    <i className="fa-solid fa-arrow-right" />
                                                </span>
                                            </span>

                                            <span className="mtitle d-block mt-6">
                                                <span className="white-clr whitehover">
                                                    {service.title}
                                                </span>
                                            </span>

                                            <span className="pras mt-xxl-7 mt-xl-5 mt-4 d-block">
                                                {service.description}
                                            </span>

                                        </div>

                                        {/* Service Features */}
                                        <div className="images-remove-area d-lg-flex d-none align-items-center gap-xxl-8 gap-4">

                                            <ul className="modern-list d-grid gap-2">
                                                {service.features.map((feature, index) => (
                                                    <li
                                                        key={index}
                                                        className="d-flex align-items-center gap-2"
                                                    >
                                                        <i className="fas fa-chevron-right" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="tab-remove-thumb">
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                />
                                            </div>

                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="accordion-single py-xxl-5 py-xl-4 py-4 bb-border" />

                    </div>
                </div>

            </div>
        </section>
    )
}
