import { useState } from "react";
import { FileText, CalendarDays, Mail } from "lucide-react";

export default function Apply() {
  const [activeTab, setActiveTab] = useState("criteria");

  return (
    <section className="min-h-screen bg-gray-50 text-green-900 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <h1 className="text-4xl font-bold text-center text-green-800 mb-8">
          Admission Information
        </h1>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("criteria")}
            className={`flex items-center gap-2 px-6 py-2 rounded-full border font-semibold transition ${
              activeTab === "criteria"
                ? "bg-green-700 text-white border-green-700"
                : "border-green-700 text-green-700 hover:bg-green-100"
            }`}
          >
            <FileText size={18} /> Admission Criteria
          </button>

          <button
            onClick={() => setActiveTab("fees")}
            className={`flex items-center gap-2 px-6 py-2 rounded-full border font-semibold transition ${
              activeTab === "fees"
                ? "bg-green-700 text-white border-green-700"
                : "border-green-700 text-green-700 hover:bg-green-100"
            }`}
          >
            <CalendarDays size={18} /> Key Dates & Fees
          </button>

          <button
            onClick={() => setActiveTab("apply")}
            className={`flex items-center gap-2 px-6 py-2 rounded-full border font-semibold transition ${
              activeTab === "apply"
                ? "bg-green-700 text-white border-green-700"
                : "border-green-700 text-green-700 hover:bg-green-100"
            }`}
          >
            <Mail size={18} /> How to Apply
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white shadow-md rounded-xl p-8 transition-all duration-500">
          {activeTab === "criteria" && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-green-700">
                📝 Admission Criteria
              </h2>
              <p className="mb-6">
                Find out who is eligible to join Light Junior Academy and the
                documents required for a successful application.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">📘 Pre-Primary (PP1 & PP2)</h3>
                  <p>
                    Children aged 4–5 years are eligible for admission to PP1 and
                    PP2. Basic language development and readiness to learn are
                    considered.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">📗 Lower Primary (Grade 1–3)</h3>
                  <p>
                    Admission to Grades 1–3 requires evidence of successful
                    completion of the previous level, age appropriateness, and
                    readiness for formal schooling.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">🎓 Junior Secondary (Grade 7–9)</h3>
                  <p>
                    Students must have successfully completed Grade 6 and
                    received placement through KPSEA or equivalent assessments.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">🗂️ Required Documents</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Copy of birth certificate</li>
                    <li>Recent passport-size photos (2)</li>
                    <li>Previous school report card (if applicable)</li>
                    <li>Copy of parent/guardian ID</li>
                    <li>Completed admission form</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "fees" && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-green-700">
                📅 Key Dates & Fees
              </h2>
              <p className="mb-6">
                Stay informed on term calendars, school fees, and important payment
                details for Light Junior Academy.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">🗓️ Term Dates</h3>
                  <p>Term 1: January 8 – April 5</p>
                  <p>Term 2: May 6 – August 2</p>
                  <p>Term 3: September 2 – November 22</p>
                  <a
                    href="#"
                    className="text-green-700 font-semibold hover:underline"
                  >
                    Download Full Term Calendar (PDF)
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">💳 Fee Payment Details</h3>
                  <p>Fees vary by grade level. Contact the school office for exact figures.</p>

                  <h4 className="font-semibold mt-4">🏦 Bank Information</h4>
                  <ul className="list-disc list-inside">
                    <li>Bank Name: ABC Bank, Kericho Branch</li>
                    <li>Account Name: Light Junior Academy Primary</li>
                    <li>Account Number: 012345678901</li>
                    <li>Paybill Number (M-Pesa): 123456</li>
                  </ul>

                  <h4 className="font-semibold mt-4">⏰ Payment Deadlines</h4>
                  <ul className="list-disc list-inside">
                    <li>Term 1 fees: Due by January 5</li>
                    <li>Term 2 fees: Due by May 3</li>
                    <li>Term 3 fees: Due by August 30</li>
                  </ul>

                  <h4 className="font-semibold mt-4">📋 Policies</h4>
                  <p>
                    Late payments may incur penalties. For special payment
                    arrangements, contact the bursar or administration office at:
                  </p>
                  <ul className="mt-2">
                    <li>📞 +254 700 000 000</li>
                    <li>📧 bursar@lightjunior.co.ke</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "apply" && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-green-700">
                📬 How to Apply
              </h2>
              <p className="mb-6">
                Follow these simple steps to join Light Junior Academy and become
                part of a nurturing learning environment.
              </p>

              <ol className="space-y-4 list-decimal list-inside">
                <li>
                  <strong>🏫 Visit the School or Website:</strong> Learn more about Light Junior Academy by visiting us or browsing our website.
                </li>
                <li>
                  <strong>📝 Pick or Download Application Form:</strong> Collect the form physically or download it below.
                </li>
                <li>
                  <strong>✍️ Fill in the Form:</strong> Complete all required fields carefully and attach necessary documents.
                </li>
                <li>
                  <strong>📨 Submit Your Application:</strong> Drop it off at the school office or email it to{" "}
                  <a href="mailto:admissions@lightjunior.ac.ke" className="text-green-700 hover:underline">
                    admissions@lightjunior.ac.ke
                  </a>.
                </li>
                <li>
                  <strong>📞 Wait for Feedback:</strong> Our team will review and get in touch for interviews or placement.
                </li>
              </ol>

              <div className="mt-8 text-center">
                <a
                  href="#"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
                >
                  Download Application Form
                </a>

                <div className="mt-6">
                  <p>📞 +254 700 000 000</p>
                  <p>📧 admissions@lightjunior.ac.ke</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
