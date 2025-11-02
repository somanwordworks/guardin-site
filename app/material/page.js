export default function Material() {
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
        <h1 className="text-3xl font-bold text-guardinBlue">Material & Courier Flow</h1>
        <p className="mt-3 text-gray-600">
          Digital Gate Pass for Materials and Couriers.
        </p>

              <div className="mt-8 flex flex-col md:flex-row gap-8 items-center">
                  {/* Illustration on Left */}
                  <div className="md:w-[50%] flex justify-center items-center overflow-hidden relative">
                      <img
                          src="/images/doodles/material-process.png"
                          alt="Material process"
                          className="w-full max-w-[40rem] object-contain rounded-lg transition-transform duration-700 ease-out hover:scale-105"
                      />
                  </div>

                  {/* Text on Right */}
                  <div className="md:w-[50%]">
                      <h3 className="font-semibold text-guardinBlue">Workflow</h3>
                      <ol className="list-decimal ml-5 mt-2 text-gray-600 space-y-1">
                          <li>Create gate pass with details & attachments</li>
                          <li>Security verifies & approves</li>
                          <li>Signature on handover</li>
                          <li>Exit recorded & synced</li>
                      </ol>

                      <h3 className="font-semibold mt-6 text-guardinBlue">Benefits</h3>
                      <ul className="list-disc ml-5 mt-2 text-gray-600 space-y-1">
                          <li>Full traceability of materials</li>
                          <li>Reduced paperwork</li>
                          <li>Real-time logs for audits</li>
                      </ul>
                  </div>
              </div>

      </div>
    </section>
  )
}
