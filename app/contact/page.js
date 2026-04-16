export default function Contact() {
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
                        d="M0,160L48,149.3C96,139,192,117,288,138.7C384,160,480,224,576,218.7C672,213,768,139,864,122.7C960,107,1056,149,1152,170.7C1248,192,1344,192,1392,192L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                    ></path>
                </svg>
            </div>

            <div className="container">
                <h1 className="text-3xl font-bold text-guardinBlue">Contact GuardIn</h1>
                <p className="mt-2 text-gray-600">
                    Reach out for demos, partnerships, or enterprise enquiries.
                </p>

                <div className="mt-10 flex flex-col md:flex-row gap-10">
                    {/* Contact Form */}
                    <div className="md:w-2/3 bg-white/80 backdrop-blur-sm border border-[#E0ECFF] shadow-lg rounded-xl p-8">
                        <form action="mailto:sales@guardin.in" method="post" encType="text/plain">
                            <label className="block mt-4 text-sm text-gray-700">Name</label>
                            <input
                                name="name"
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#0046AD] focus:outline-none"
                            />

                            <label className="block mt-4 text-sm text-gray-700">Email</label>
                            <input
                                name="email"
                                type="email"
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#0046AD] focus:outline-none"
                            />

                            <label className="block mt-4 text-sm text-gray-700">Organization</label>
                            <input
                                name="org"
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#0046AD] focus:outline-none"
                            />

                            <label className="block mt-4 text-sm text-gray-700">Message</label>
                            <textarea
                                name="message"
                                rows="5"
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#0046AD] focus:outline-none"
                            ></textarea>

                            <div className="mt-6">
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-guardinBlue text-white rounded-lg shadow-md hover:bg-[#0b2340] transition"
                                >
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="md:w-1/3 flex flex-col justify-center space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold text-guardinBlue mb-2">Reach Us</h3>
                            <p className="text-gray-700 leading-relaxed">
                                <strong>GuardIn — Product By Unique Datacom </strong><br />
                                Digitizing visitor, access, and security workflows.<br />
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-guardinBlue mb-2">Email</h3>
                            <p className="text-gray-700">support@guardin.in</p>
                            <p className="text-gray-700">sales@guardin.in</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-guardinBlue mb-2">Locations</h3>
                            <p className="text-gray-700 leading-relaxed">
                                🇮🇳 India — Hyderabad<br />
                                🇦🇪 UAE — Dubai<br />
                                🇺🇸 USA — Texas<br />
                                🇹🇭 Thailand — Bangkok
                            </p>
                        </div>


                        {/*<div>
                            <h3 className="text-xl font-semibold text-guardinBlue mb-2">Phone</h3>
                            <p className="text-gray-700">+91 98765 43210</p>
                            <p className="text-gray-700">+1 (512) 555-0192</p>
                        </div>*/}
                    </div>
                </div>
            </div>
        </section>
    )
}
