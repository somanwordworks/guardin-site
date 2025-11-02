export default function Visitor() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-white to-[#F8FAFC] py-20">
            {/* Decorative Water Wave Background */}
            <div className="absolute inset-0 -z-10">
                <svg
                    className="absolute top-0 left-0 w-full opacity-30"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                >
                    <path
                        fill="#EAF3FF"
                        fillOpacity="1"
                        d="M0,192L48,170.7C96,149,192,107,288,106.7C384,107,480,149,576,149.3C672,149,768,107,864,122.7C960,139,1056,213,1152,234.7C1248,256,1344,224,1392,208L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                    ></path>
                </svg>
            </div>

            <div className="container">
                <h1 className="text-3xl font-bold text-guardinBlue">Visitor Management</h1>
                <p className="mt-3 text-gray-600">
                    Smart Visitor Management — Secure, Simple, Fast.
                </p>

                <div className="mt-8 flex flex-col md:flex-row gap-8 items-center">
                    <div className="md:w-1/2">
                        <h3 className="font-semibold">Problem</h3>
                        <p className="text-gray-600 mt-2">
                            Manual registers, long queues, missing audit trails.
                        </p>

                        <h3 className="font-semibold mt-6">Solution</h3>
                        <p className="text-gray-600 mt-2">
                            Digital check-ins with QR, photo capture and host approvals.
                        </p>

                        <h3 className="font-semibold mt-6">Features</h3>
                        <ul className="list-disc ml-5 mt-2 text-gray-600 space-y-1">
                            <li>Pre-registration & walk-in QR check-in</li>
                            <li>Photo & ID capture</li>
                            <li>Host notifications & approvals</li>
                            <li>Blacklist & watchlist</li>
                            <li>Real-time reports & exports</li>
                        </ul>
                    </div>

                    {/* Visitor Process Illustration */}
                    <div className="md:w-[55%] flex justify-center items-center overflow-hidden">
                        <img
                            src="/images/doodles/visitor-process.png"
                            alt="Visitor process"
                            className="w-full max-w-[70rem] scale-[1.4] md:scale-[1.55] lg:scale-[1.65] xl:scale-[1.75] transition-transform duration-700 ease-out hover:scale-[1.8]"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
