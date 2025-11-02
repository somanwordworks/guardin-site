export default function Incident() {
  return (
    <section className="py-16">
      <div className="container">
        <h1 className="text-3xl font-bold text-guardinBlue">Incident & Complaint Management</h1>
        <p className="mt-3 text-gray-600">Track, Resolve, and Audit Every Incident.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold">How it works</h3>
            <ol className="list-decimal ml-5 mt-2 text-gray-600">
              <li>Raise issue with details & attachments</li>
              <li>Assign to responsible person</li>
              <li>Escalate based on SLA</li>
              <li>Resolve & close with audit trail</li>
            </ol>
          </div>
          <div className="flex justify-center items-center">
            <img src="/images/doodles/incident-process.svg" alt="Incident process" className="max-w-sm" />
          </div>
        </div>
      </div>
    </section>
  )
}
