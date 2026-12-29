
import { useEffect } from "react";
import architecturalSketch from "../../assets/architectural-sketch.png";
import ProcessReveal from "../../components/ProcessReveal";

const privacySections = [
    {
        id: "introduction",
        title: "Introduction",
        content: (
            <>
                <p>
                    IQ – Innovation Quality ("we", "our", or "us") values your
                    privacy and is committed to protecting the personal
                    information you share with us.
                </p>
                <p>
                    This Privacy Policy explains how we collect, use, store
                    and protect information when you visit our website,
                    submit an enquiry, request a consultation or communicate
                    with our team.
                </p>
            </>
        ),
    },
    {
        id: "information-collected",
        title: "Information We Collect",
        content: (
            <>
                <p>
                    We may collect information that you voluntarily provide
                    when interacting with our website and services.
                </p>
                <ul>
                    <li>Name and contact details.</li>
                    <li>Email address and phone number.</li>
                    <li>Project requirements and service preferences.</li>
                    <li>Property or project-related information.</li>
                    <li>Any additional information you share through enquiry forms.</li>
                </ul>
                <p>
                    We may also collect basic technical information such as
                    browser type, device information, IP address and website
                    usage data.
                </p>
            </>
        ),
    },
    {
        id: "use-information",
        title: "How We Use Your Information",
        content: (
            <>
                <p>We use the information collected for purposes including:</p>
                <ul>
                    <li>Responding to enquiries and consultation requests.</li>
                    <li>Understanding your construction and interior requirements.</li>
                    <li>Providing information about our services.</li>
                    <li>Communicating project-related updates.</li>
                    <li>Improving our website and customer experience.</li>
                    <li>Maintaining internal business and service records.</li>
                </ul>
            </>
        ),
    },
    {
        id: "sharing-information",
        title: "How We Share Your Information",
        content: (
            <>
                <p>
                    We do not sell your personal information to third parties.
                </p>
                <p>
                    Information may be shared with authorised employees,
                    service providers or professional partners when reasonably
                    necessary to respond to your enquiries, deliver services,
                    operate our website or meet applicable legal obligations.
                </p>
                <p>
                    We expect relevant parties handling such information to
                    maintain appropriate confidentiality and security.
                </p>
            </>
        ),
    },
    {
        id: "data-retention",
        title: "Data Storage and Retention",
        content: (
            <>
                <p>
                    We retain personal information only for as long as
                    reasonably necessary to fulfil the purposes described
                    in this policy, maintain business records and comply
                    with applicable legal requirements.
                </p>
                <p>
                    When information is no longer required, we take
                    appropriate steps to securely delete or anonymise it,
                    subject to applicable retention obligations.
                </p>
            </>
        ),
    },
    {
        id: "data-security",
        title: "Data Security",
        content: (
            <>
                <p>
                    We take reasonable technical and organisational measures
                    to protect personal information against unauthorised
                    access, disclosure, alteration or loss.
                </p>
                <p>
                    However, no method of electronic storage or internet
                    transmission can be guaranteed to be completely secure.
                </p>
            </>
        ),
    },
    {
        id: "cookies",
        title: "Cookies and Website Technologies",
        content: (
            <>
                <p>
                    Our website may use cookies and similar technologies
                    to improve functionality, understand website usage
                    and enhance your browsing experience.
                </p>
                <p>
                    You can manage cookie preferences through your browser
                    settings. Disabling certain cookies may affect some
                    website functionalities.
                </p>
            </>
        ),
    },
    {
        id: "third-party",
        title: "Third-Party Websites",
        content: (
            <>
                <p>
                    Our website may contain links to third-party websites
                    or services. These websites operate independently and
                    have their own privacy policies.
                </p>
                <p>
                    We are not responsible for the privacy practices or
                    content of external websites. We encourage you to
                    review their policies before sharing personal information.
                </p>
            </>
        ),
    },
    {
        id: "your-rights",
        title: "Your Privacy Rights",
        content: (
            <>
                <p>
                    Subject to applicable laws, you may have the right to:
                </p>
                <ul>
                    <li>Request access to your personal information.</li>
                    <li>Request correction of inaccurate information.</li>
                    <li>Request deletion of personal information where applicable.</li>
                    <li>Withdraw consent where processing is based on consent.</li>
                    <li>Raise concerns about how your information is handled.</li>
                </ul>
                <p>
                    To exercise these rights, please contact our team using
                    the contact details provided below.
                </p>
            </>
        ),
    },
    {
        id: "policy-changes",
        title: "Changes to This Privacy Policy",
        content: (
            <>
                <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes in our business practices, website
                    functionality or applicable legal requirements.
                </p>
                <p>
                    Any updates will be published on this page along with
                    the revised update date.
                </p>
                <p>
                    We encourage visitors to review this page periodically.
                </p>
            </>
        ),
    },
    {
        id: "contact",
        title: "Contact Us",
        content: (
            <>
                <p>
                    If you have questions, concerns or requests regarding
                    this Privacy Policy or the handling of your personal
                    information, please get in touch with us.
                </p>
                <p>
                    Our team will review your request and respond
                    appropriately.
                </p>
                <a
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-3 border-b border-[#26271F] pb-2 text-sm font-semibold transition-all duration-300 hover:gap-5"
                >
                    Contact IQ
                    <span>↗</span>
                </a>
            </>
        ),
    },
];

export default function PrivacyPolicy() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    return (
        <main className="min-h-screen bg-[#EFEBE3] px-4 pb-20 pt-28 text-[#26271F] sm:px-8 lg:px-10 lg:pb-28 lg:pt-36">

            <ProcessReveal>

                {/* CONTENTS + PAPER DOCUMENT */}

                <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">

                    {/* LEFT CONTENTS SIDEBAR */}

                    <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:flex lg:max-h-[calc(100dvh-var(--header-height)-3rem)] lg:flex-col lg:self-start">

                        <p className="text-[10px] font-semibold tracking-[0.25em] text-[#777568]">
                            DOCUMENT GUIDE
                        </p>

                        <h2 className="mb-7 mt-2 font-heading text-3xl">
                            Contents
                        </h2>

                        <nav aria-label="Privacy policy contents" className="border-t border-[#CFCABE] lg:min-h-0 lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                            {privacySections.map((section, index) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    className="group flex items-start gap-3 border-b border-[#CFCABE] py-4 text-sm text-[#777568] transition-colors hover:text-[#26271F]"
                                >
                                    <span className="text-[10px] tabular-nums text-[#A39F92]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="flex-1">
                                        {section.title}
                                    </span>

                                    <span className="opacity-0 transition-opacity group-hover:opacity-100">
                                        ↗
                                    </span>
                                </a>
                            ))}

                        </nav>

                    </div>

                    {/* RIGHT PAPER DOCUMENT */}

                    <article className="relative min-w-0 overflow-hidden border border-[#E3DFD5] bg-[#FDFCF8] shadow-[0_20px_70px_rgba(38,39,31,0.12)]">

                        {/* TOP DECORATIVE LINE */}

                        <div className="absolute left-0 right-0 top-0 z-20 h-[5px] bg-[#26271F]" />

                        {/* DOCUMENT HEADER */}

                        <header className="relative overflow-hidden border-b border-[#D8D3C8] px-6 pb-14 pt-12 sm:px-12 sm:pb-20 sm:pt-16 lg:px-16 lg:pb-24 lg:pt-20">

                            {/* Architectural Sketch */}

                            <div className="pointer-events-none absolute -right-16 top-0 z-0 w-[650px] opacity-[0.22] sm:-right-10 sm:w-[750px] lg:right-0 lg:top-[-35px] lg:w-[850px]">
                                <img
                                    src={architecturalSketch}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-auto w-full object-contain"
                                />
                            </div>

                            {/* Soft Fade Over Sketch */}

                            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FDFCF8] via-[#FDFCF8]/90 to-transparent" />

                            <div className="relative z-10">

                                {/* Document Reference */}

                                <div className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">

                                    <div className="flex items-center gap-3">
                                        <span className="h-px w-9 bg-[#605E52]" />

                                        <span className="text-[10px] font-semibold tracking-[0.25em] text-[#605E52] sm:text-xs">
                                            IQ — LEGAL / YOUR PRIVACY
                                        </span>
                                    </div>

                                    <span className="border border-[#D8D3C8] px-3 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#777568]">
                                        DOCUMENT / 001
                                    </span>

                                </div>

                                {/* Title and Introduction */}

                                <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">

                                    <div>
                                        <p className="mb-5 text-[10px] font-semibold tracking-[0.22em] text-[#A39F92]">
                                            OUR COMMITMENT TO YOU
                                        </p>

                                        <h1 className="font-heading text-6xl leading-[0.94] tracking-[-0.05em] sm:text-7xl lg:text-[100px]">
                                            Privacy
                                            <br />
                                            <span className="italic text-[#777568]">
                                                Policy.
                                            </span>
                                        </h1>
                                    </div>

                                    <div className="max-w-[480px]">

                                        <div className="mb-5 h-px w-12 bg-[#605E52]" />

                                        <p className="text-sm leading-8 text-[#605E52] sm:text-base">
                                            Your trust matters to us. Learn how IQ –
                                            Innovation Quality collects, uses and protects
                                            your personal information when you interact
                                            with our website and services.
                                        </p>

                                        <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#D8D3C8] pt-5">

                                            <div>
                                                <p className="text-[9px] font-semibold tracking-[0.18em] text-[#A39F92]">
                                                    DOCUMENT TYPE
                                                </p>
                                                <p className="mt-2 text-xs font-semibold">
                                                    Privacy Policy
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-semibold tracking-[0.18em] text-[#A39F92]">
                                                    LAST UPDATED
                                                </p>
                                                <p className="mt-2 text-xs font-semibold">
                                                    29/12/2026
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                                {/* Bottom Decorative Information */}

                                <div className="mt-16 flex items-center justify-between border-t border-[#D8D3C8] pt-5">

                                    <span className="text-[9px] font-semibold tracking-[0.2em] text-[#A39F92]">
                                        IQ / INNOVATION QUALITY
                                    </span>

                                    <span className="text-[9px] tracking-[0.15em] text-[#A39F92]">
                                        ESTABLISHED WITH TRUST
                                    </span>

                                </div>

                            </div>
                        </header>

                        {/* POLICY SECTIONS */}

                        <div className="px-6 sm:px-12 lg:px-16">

                            {privacySections.map((section, index) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="group scroll-mt-28 border-b border-[#E2DED5] py-11 sm:py-14"
                                >

                                    <div className="grid gap-5 sm:grid-cols-[65px_1fr] sm:gap-8">

                                        {/* Number */}

                                        <div className="pt-1">

                                            <span className="font-heading text-3xl italic text-[#B2AD9F] transition-colors duration-300 group-hover:text-[#605E52]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <div className="mt-4 h-px w-7 bg-[#D8D3C8] transition-all duration-300 group-hover:w-11 group-hover:bg-[#605E52]" />

                                        </div>

                                        {/* Content */}

                                        <div className="min-w-0">

                                            <h2 className="mb-6 font-heading text-3xl leading-tight tracking-[-0.025em] sm:text-4xl">
                                                {section.title}
                                            </h2>

                                            <div className="max-w-[760px] space-y-5 text-sm leading-[1.95] text-[#605E52] sm:text-[15px] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                                                <ProcessReveal delay={index * 60}>
                                                    {section.content}
                                                </ProcessReveal>
                                            </div>

                                        </div>

                                    </div>

                                </section>
                            ))}

                        </div>

                        {/* PRIVACY NOTE */}

                        <section className="mx-6 my-10 border border-[#D8D3C8] bg-[#F7F5EF] p-6 sm:mx-12 sm:my-14 sm:p-9 lg:mx-16">

                            <div className="flex items-start gap-5">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D8D3C8] font-heading text-xl italic text-[#777568]">
                                    IQ
                                </div>

                                <div>
                                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#777568]">
                                        OUR PROMISE
                                    </p>

                                    <h3 className="mt-2 font-heading text-2xl">
                                        Your privacy deserves care.
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#605E52]">
                                        We value the information you share with us
                                        and are committed to handling it responsibly
                                        and with appropriate care.
                                    </p>
                                </div>

                            </div>

                        </section>

                        {/* DOCUMENT FOOTER */}

                        <footer className="border-t border-[#3A3B32] bg-[#26271F] px-6 py-12 text-[#F8F6F1] sm:px-12 sm:py-16 lg:px-16">

                            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">

                                <div>

                                    <p className="mb-5 text-[10px] font-semibold tracking-[0.23em] text-[#AEB39D]">
                                        IQ — INNOVATION QUALITY
                                    </p>

                                    <h2 className="font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
                                        Built on trust.
                                        <br />

                                        <span className="italic text-[#AEB39D]">
                                            Delivered with quality.
                                        </span>
                                    </h2>

                                    <p className="mt-5 max-w-md text-sm leading-7 text-[#D0CEC5]">
                                        Thank you for taking the time to understand
                                        how we respect and protect your privacy.
                                    </p>

                                </div>

                                <a
                                    href="/contact"
                                    className="group inline-flex w-fit shrink-0 items-center gap-8 border border-[#AEB39D]/60 px-6 py-4 text-sm font-semibold transition-all duration-300 hover:bg-[#F8F6F1] hover:text-[#26271F]"
                                >
                                    Contact IQ

                                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                        ↗
                                    </span>
                                </a>

                            </div>

                            <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-5">

                                <span className="text-[9px] font-semibold tracking-[0.2em] text-[#AEB39D]">
                                    IQ / INNOVATION QUALITY
                                </span>

                                <span className="text-[9px] tracking-widest text-[#AEB39D]">
                                    PRIVACY / 001
                                </span>

                            </div>

                        </footer>

                    </article>

                </div>

            </ProcessReveal>

        </main>
    );
}
