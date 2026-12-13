
export default function TextSLider1() {
    return (
        <div className="digital-solution testi-italic pb-lg-20 pb-15">
            <div className="mycustom-marque">
                <div className="scrolling-wrap">

                    {/* First scrolling group */}
                    <div className="comm">
                        <div className="cmn-textslide textitalick">
                            WEB DESIGN
                        </div>

                        <div>
                            <img
                                src="/assets/img/client/text-slide.png"
                                alt=""
                            />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            WEB DEVELOPMENT
                        </div>

                        <div className="cmn-textslide textitalick">
                            CREATIVE THINKING
                        </div>

                        <div>
                            <img
                                src="/assets/img/client/text-slide.png"
                                alt=""
                            />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            DIGITAL EXPERIENCES
                        </div>

                        <div className="cmn-textslide textitalick">
                            CLEAN CODE
                        </div>
                    </div>

                    {/* Duplicate group for continuous animation */}
                    <div className="comm" aria-hidden="true">
                        <div className="cmn-textslide textitalick">
                            WEB DESIGN
                        </div>

                        <div>
                            <img
                                src="/assets/img/client/text-slide.png"
                                alt=""
                            />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            WEB DEVELOPMENT
                        </div>

                        <div className="cmn-textslide textitalick">
                            CREATIVE THINKING
                        </div>

                        <div>
                            <img
                                src="/assets/img/client/text-slide.png"
                                alt=""
                            />
                        </div>

                        <div className="cmn-textslide text-custom-storke">
                            DIGITAL EXPERIENCES
                        </div>

                        <div className="cmn-textslide textitalick">
                            CLEAN CODE
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
