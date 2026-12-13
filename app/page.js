
import Layout from "@/components/layout/Layout"

import Hero1 from "@/components/sections/Hero1"
import Product1 from "@/components/sections/Product1"
import Service1 from "@/components/sections/Service1"
import TextSLider1 from "@/components/sections/TextSLider1"
import CaseStudy1 from "@/components/sections/CaseStudy1"
import Watch1 from "@/components/sections/Watch1"
import Team1 from "@/components/sections/Team1"
import TextSLider2 from "@/components/sections/TextSLider2"
import Testimonial1 from "@/components/sections/Testimonial1"
import Blog1 from "@/components/sections/Blog1"
import TextSLider3 from "@/components/sections/TextSLider3"

export default function Home() {
    return (
        <Layout headerStyle={1} footerStyle={1}>
            <div className="position-relative overflow-hidden">

                {/* Background decorative lines */}
                <div className="line-shape cus-z-1 first w-100 h-100 d-flex flex-wrap" />

                {/* 01 - Introduction */}
                <Hero1 />

                {/* 02 - About Me */}
                <Product1 />

                {/* 03 - Services */}
                <Service1 />

                {/* 04 - Professional identity banner */}
                <TextSLider1 />

                {/* 05 - Featured projects */}
                <CaseStudy1 />

                {/* 06 - My approach */}
                <Watch1 />

                {/* 07 - Skills and technologies */}
                <Team1 />

                {/* 08 - Services and creative identity banner */}
                <TextSLider2 />

                {/* 09 - My working process */}
                <Testimonial1 />

                {/* 10 - Developer insights */}
                <Blog1 />

                {/* 11 - Closing decorative banner */}
                <TextSLider3 />

            </div>
        </Layout>
    )
}
