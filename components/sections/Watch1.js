
import Link from "next/link"

export default function Watch1() {
    return (
        <section className="watch-version01 zindex1 position-relative">
            <div className="container">
                <div className="watch-content d-center flex-column text-center">

                    <span className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr mb-4">
                        MY APPROACH
                    </span>

                    <h2 className="white-clr mb-4">
                        Building Digital Experiences
                        <br />
                        That Make an Impact.
                    </h2>

                    <p className="white-clr mb-5">
                        I combine creative design, clean code and modern
                        development techniques to build websites that
                        look great, work smoothly and deliver real value.
                    </p>

                    <Link
                        href="/about"
                        className="touch-btn cmn-btn"
                    >
                        <span className="rot60">
                            <i className="fas fa-arrow-up" />
                        </span>
                        More About Me
                    </Link>

                </div>
            </div>
        </section>
    )
}
