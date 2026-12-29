
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigationItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Projects", path: "/projects" },
    { label: "Blogs", path: "/blogs" },
    { label: "Contact", path: "/contact" },
];

function Header() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    // Header Theme
    const headerStyle = isScrolled
        ? "bg-[#F8F6F1] text-[#26271F] shadow-sm"
        : isHomePage
            ? "bg-transparent text-white"
            : "bg-transparent text-[#26271F]";

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerStyle}`}
        >
            <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-14">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex shrink-0 items-center gap-3"
                >
                    {/* Layered Diamond Symbol */}
                    <svg
                        viewBox="0 0 52 44"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-10 w-12 sm:h-11 sm:w-[52px]"
                        aria-hidden="true"
                    >
                        <path
                            d="M26 2 L49 14 L26 26 L3 14 Z"
                            stroke="currentColor"
                            strokeWidth="1.3"
                        />
                        <path
                            d="M5 20 L26 32 L47 20"
                            stroke="currentColor"
                            strokeWidth="1.3"
                        />
                        <path
                            d="M9 27 L26 37 L43 27"
                            stroke="currentColor"
                            strokeWidth="1.3"
                        />
                    </svg>

                    {/* Brand Name */}
                    <div className="flex flex-col gap-0.5 leading-none">
                        <span className="text-[25px] font-bold tracking-[0.12em]">
                            IQ
                        </span>

                        <span className="whitespace-nowrap text-[9px] font-semibold tracking-[0.19em] sm:text-[10px]">
                            INNOVATION QUALITY
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-7 lg:flex xl:gap-10">
                    {navigationItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `relative py-2 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 ${isActive ? "after:scale-x-100" : ""
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop Quote Button */}
                <div className="hidden items-center lg:flex">
                    <Link
                        to="/enquiry"
                        className="flex items-center gap-5 bg-[#26271F] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#605E52]"
                    >
                        Enquiry Now
                        <ArrowUpRight size={19} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex h-11 w-11 items-center justify-center border border-current lg:hidden"
                >
                    {isMenuOpen ? (
                        <X size={23} />
                    ) : (
                        <Menu size={23} />
                    )}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`absolute inset-x-0 top-full overflow-hidden bg-[#F8F6F1] text-[#26271F] transition-all duration-300 lg:hidden ${isMenuOpen
                    ? "max-h-[calc(100dvh-64px)] opacity-100"
                    : "pointer-events-none max-h-0 opacity-0"
                    }`}
            >

                <nav className="flex flex-col px-6 pb-8 pt-4">
                    {navigationItems.map((item, index) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) =>
                                `border-b border-[#AEB39D]/50 py-4 text-lg ${isActive
                                    ? "font-semibold"
                                    : "font-normal"
                                }`
                            }
                        >
                            <span className="mr-4 text-xs text-[#605E52]">
                                0{index + 1}
                            </span>

                            {item.label}
                        </NavLink>
                    ))}

                    <Link
                        to="/enquiry"
                        onClick={() => setIsMenuOpen(false)}
                        className="mt-6 flex items-center justify-between bg-[#26271F] px-5 py-4 text-white"
                    >
                        Enquiry Now
                        <ArrowUpRight size={20} />
                    </Link>
                </nav>
            </div>
        </header >
    );
}

export default Header;
