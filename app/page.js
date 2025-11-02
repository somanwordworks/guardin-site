import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <section>
          <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-white to-[#F8FAFC] py-24">
              {/* Decorative Water Flow Background */}
              <div className="absolute inset-0 -z-10">
                  <svg
                      className="absolute top-0 left-0 w-full opacity-40"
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

        <div className="container flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
                      <h1 className="text-4xl font-bold text-guardinBlue">GuardIn — AI Powered Intelligent Security & Smart Premises Management System (SPMS)</h1>
            <p className="mt-4 text-gray-700">Digitize every entry, secure every workplace. Replace paper registers with a modern, compliant workflow that scales across sites.</p>
            <div className="mt-6 flex gap-4">
                          <Link
                              href="/contact"
                              className="ml-4 px-5 py-3 rounded-lg bg-guardinBlue text-white hover:bg-[#0b2340] transition"
                          >
                              Book a Demo
                          </Link>

              <Link href="/visitor" className="px-5 py-3 border rounded">See Visitor Flow</Link>
            </div>
          </div>
                  <div className="md:w-1/2 flex justify-center items-center">
                      <img
                          src="/images/doodles/how-it-works.png"
                          alt="How it works"
                          className="w-full max-w-5xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl scale-110 md:scale-125 transition-transform duration-700 ease-out hover:scale-135"
                      />
                  </div>


        </div>
      </section>

          {/* WHAT GUARDIN HAS SECTION */}
          <section className="py-16 bg-gray-50">
              <div className="container">
                  <h2 className="text-3xl font-semibold text-guardinBlue">What GuardIn Has</h2>
                  <p className="mt-2 text-gray-600">
                      Comprehensive modules designed for complete Visitor, Material, and Courier Intelligence.
                  </p>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
                          <h3 className="text-xl font-semibold text-guardinBlue">Visitor Management</h3>
                          <p className="italic text-sm text-gray-500 mt-1">AI-Powered, Secure, Seamless</p>
                          <p className="mt-3 text-gray-700">
                              Manage guests, employees, and contractors effortlessly with QR-based check-ins, face verification, host approvals, and real-time visitor analytics.
                          </p>
                      </div>

                      <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
                          <h3 className="text-xl font-semibold text-guardinBlue">Material & Delivery Management</h3>
                          <p className="italic text-sm text-gray-500 mt-1">Digital Gate Pass. Zero Paper.</p>
                          <p className="mt-3 text-gray-700">
                              Digitize inward and outward material workflows — with item-level traceability, security verification, and auto-synced handover approvals.
                          </p>
                      </div>

                      <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
                          <h3 className="text-xl font-semibold text-guardinBlue">Courier Management</h3>
                          <p className="italic text-sm text-gray-500 mt-1">Fast, Verified, Traceable</p>
                          <p className="mt-3 text-gray-700">
                              Log, track, and deliver courier consignments with verified recipient acknowledgment and complete audit logs for compliance.
                          </p>
                      </div>
                  </div>
              </div>
          </section>

          {/* WHY GUARDIN SECTION */}
          <section className="py-16">
              <div className="container">
                  <h2 className="text-3xl font-semibold text-guardinBlue">Why GuardIn?</h2>
                  <p className="mt-2 text-gray-600">
                      Beyond a gate pass system — GuardIn is your intelligent security companion for the modern workplace.
                  </p>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="bg-[#F8FAFC] p-8 rounded-xl shadow-sm hover:shadow-md transition">
                          <h3 className="text-lg font-semibold text-guardinBlue">AI-Powered Security Intelligence</h3>
                          <p className="mt-2 text-gray-700">
                              Face recognition, QR verification, and smart rule-based approvals built on advanced AI models.
                          </p>
                      </div>

                      <div className="bg-[#F8FAFC] p-8 rounded-xl shadow-sm hover:shadow-md transition">
                          <h3 className="text-lg font-semibold text-guardinBlue">Unified Platform</h3>
                          <p className="mt-2 text-gray-700">
                              A single dashboard for Visitors, Materials, and Couriers — fully integrated and real-time.
                          </p>
                      </div>

                      <div className="bg-[#F8FAFC] p-8 rounded-xl shadow-sm hover:shadow-md transition">
                          <h3 className="text-lg font-semibold text-guardinBlue">Edge + Cloud Ready</h3>
                          <p className="mt-2 text-gray-700">
                              Works both online and offline with on-device intelligence, ensuring zero downtime in critical environments.
                          </p>
                      </div>

                      <div className="bg-[#F8FAFC] p-8 rounded-xl shadow-sm hover:shadow-md transition">
                          <h3 className="text-lg font-semibold text-guardinBlue">Compliant & Audit-Ready</h3>
                          <p className="mt-2 text-gray-700">
                              Built for enterprise-grade governance — with time-stamped logs, digital approvals, and exportable reports.
                          </p>
                      </div>

                      <div className="bg-[#F8FAFC] p-8 rounded-xl shadow-sm hover:shadow-md transition">
                          <h3 className="text-lg font-semibold text-guardinBlue">Scalable, Customizable, Multilingual</h3>
                          <p className="mt-2 text-gray-700">
                              Whether for a single facility or multi-country enterprise, GuardIn adapts to your scale, branding, and languages effortlessly.
                          </p>
                      </div>
                  </div>
              </div>
          </section>


      <section className="py-14 bg-gray-50">
        <div className="container">
          <h2 className="text-2xl font-semibold text-guardinBlue">Modules</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold">Visitor Management</h3>
              <p className="text-sm text-gray-600 mt-2">Fast check-ins, host notifications, blacklist & reports.</p>
              <div className="mt-4"><a className="text-guardinBlue" href="/visitor">Learn more →</a></div>
            </div>
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold">Material & Courier Flow</h3>
              <p className="text-sm text-gray-600 mt-2">Digital gate passes, signatures & tracking.</p>
              <div className="mt-4"><a className="text-guardinBlue" href="/material">Learn more →</a></div>
            </div>
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold">Incident & Complaint</h3>
              <p className="text-sm text-gray-600 mt-2">Raise, escalate and close incidents with audit trail.</p>
              <div className="mt-4"><a className="text-guardinBlue" href="/incident">Learn more →</a></div>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
