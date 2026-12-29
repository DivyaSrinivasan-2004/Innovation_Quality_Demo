
import { useEffect, useState } from "react";

import ServicesHero from "./ServicesHero";
import ServicesGrid from "./ServicesGrid";

import { getPublicServices } from "../../services/servicesApi";
import type { Service } from "../../types/service.types";
import StartConversation from "../Home/StartConversation";
import Footer from "../Home/Footer";

export default function ServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadServices() {
            try {
                setLoading(true);
                setError("");

                const data = await getPublicServices();

                if (isMounted) {
                    setServices(data);
                }
            } catch (err) {
                console.error("Failed to load services:", err);

                if (isMounted) {
                    setError(
                        "Unable to load services. Please try again later."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadServices();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
    <>
        <main className="bg-[#F0EEE5]">

            {/* 01 / Services Hero */}
            <ServicesHero />

            {/* 02 / Services Listing */}
            <section
                id="services-list"
                className="border-t border-[#D4D0C5] px-6 py-20 sm:px-10 lg:px-14 lg:py-28"
            >
                <div className="mx-auto max-w-[1600px]">

                    {loading ? (
                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="animate-pulse"
                                >
                                    <div className="aspect-[4/3] bg-[#DEDACF]" />
                                    <div className="mt-5 h-4 w-24 bg-[#DEDACF]" />
                                    <div className="mt-4 h-9 w-3/4 bg-[#DEDACF]" />
                                    <div className="mt-4 h-4 w-full bg-[#DEDACF]" />
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="py-20 text-center text-[#777568]">
                            {error}
                        </div>
                    ) : (
                        <ServicesGrid services={services} />
                    )}

                </div>
            </section>

        </main>

        {/* 03 / Start a Conversation */}
        <StartConversation />

        {/* 04 / Footer */}
        <Footer />
    </>
);
}
