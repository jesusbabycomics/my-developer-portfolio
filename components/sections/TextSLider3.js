
import Link from "next/link"

export default function TextSLider3() {
    return (
        <div className="digital-solution home-onetext pb-20 mb-xxl-5">
            <div className="mycustom-marque">
                <div className="scrolling-wrap">

                    {/* First scrolling group */}
                    <div className="comm">
                        <Link href="/contact" className="cmn-textslide textitalick">
                            Let's Build Something
                        </Link>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <Link href="/contact" className="cmn-textslide text-custom-storke">
                            Let's Work Together
                        </Link>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <Link href="/contact" className="cmn-textslide textitalick">
                            Have a Project?
                        </Link>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <Link href="/contact" className="cmn-textslide text-custom-storke">
                            Let's Talk!
                        </Link>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <Link href="/contact" className="cmn-textslide textitalick">
                            Let's Build Something
                        </Link>
                    </div>

                    {/* Duplicate group for continuous animation */}
                    <div className="comm" aria-hidden="true">
                        <div className="cmn-textslide textitalick">
                            Let's Build Something
                        </div>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            Let's Work Together
                        </div>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <div className="cmn-textslide textitalick">
                            Have a Project?
                        </div>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            Let's Talk!
                        </div>

                        <div>
                            <img src="/assets/img/footer/let-arrow.png" alt="" />
                        </div>

                        <div className="cmn-textslide textitalick">
                            Let's Build Something
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
