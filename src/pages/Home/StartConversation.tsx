import { Link } from "react-router";
import { ArrowUpRight} from "lucide-react";
import ctaBackground from "../../assets/ctaBackground.png";
import ProcessReveal from "../../components/ProcessReveal";
 

export default function StartConversation() {
    return (
        <>

 {/* 06 / START A CONVERSATION */}
            <section className="relative isolate min-h-[460px] overflow-hidden bg-[#26271F] text-white sm:min-h-[500px]">

                {/* Background Image */}
                <div className="absolute inset-0 -z-10">
                    <img
                        src={ctaBackground}
                        alt=""
                        className="h-full w-full object-cover object-center"
                    />
                </div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 -z-10 bg-[#171A14]/75" />

                {/* Content */}
                <div className="relative mx-auto flex min-h-[460px] max-w-[1600px] flex-col justify-center 
                px-6 py-16 sm:min-h-[500px] sm:px-10 lg:px-14 lg:py-20">

                    <ProcessReveal className="flex flex-col items-center text-center">

                        {/* Label */}
                        <div className="mb-8 flex items-center gap-3">
                            <span className="h-px w-8 bg-white/70" />

                            <span className="text-xs font-semibold tracking-[0.2em] text-white/90">
                                START A CONVERSATION
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="max-w-[850px] font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-[100px]">
                            What would you
                            <br />
                            <span className="italic font-normal">
                                like to transform?
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-8 max-w-[520px] text-base leading-7 text-white/80 sm:text-lg">
                            Tell us what you're building, renewing or looking after.
                        </p>

                        {/* CTA Buttons */}
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">

                            {/* Primary Button */}
                            <Link
                                to="/contact"
                                className="cta-float-delayed group inline-flex items-center justify-between gap-8 border border-[#F8F6F1] bg-[#F8F6F1] 
                                px-6 py-4 text-sm font-semibold text-[#26271F] shadow-lg shadow-black/15 transition-all duration-500 ease-out 
                                hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-black/25"
                            >
                                Book a Consultation

                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            {/* Secondary Button */}
                            <Link
                                to="/contact"
                                className="cta-float-delayed group inline-flex items-center justify-between 
                                gap-8 border border-white/60 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white 
                                backdrop-blur-sm shadow-md shadow-black/10 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-white 
                                hover:bg-white/10 hover:shadow-xl hover:shadow-black/20">
                                Contact Us

                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                        </div>

                    </ProcessReveal>

                </div>
            </section>

                 </>
    );
}
