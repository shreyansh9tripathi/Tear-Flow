
import { useState } from "react";
import { apiUrl } from "../../lib/api";

function AddClient() {
  const [hardCopy, setHardCopy] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = sessionStorage.getItem("adminToken");

      if (!token) {
        throw new Error("Please login as admin first.");
      }

      const formElement = e.currentTarget;
      const formData = new FormData(formElement);

      formData.set(
        "consentPrivacy",
        String(formElement.elements.consentPrivacy.checked)
      );

      formData.set(
        "consentCommunication",
        String(formElement.elements.consentCommunication.checked)
      );

      formData.set(
        "informationConfirmed",
        String(formElement.elements.informationConfirmed.checked)
      );

      if (!hardCopy) {
        throw new Error("Please upload signed hard copy.");
      }

      const response = await fetch(apiUrl("/api/clients"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Client save failed");
      }

      setSuccess(
        `Client saved successfully! Client ID: ${data.clientId}`
      );

      formElement.reset();
      setHardCopy(null);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "50px 20px",
        boxSizing: "border-box",
        background: "#121115"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <div className="tf-admin-section-intro">
          <span className="tf-admin-eyebrow">CLIENT MANAGEMENT</span>
          <h2>Add <span>new client.</span></h2>
          <p>Complete the client onboarding and consent form.</p>
        </div>

        <form className="tf-admin-panel" onSubmit={handleSubmit}>

          {error && (
            <p style={{ color: "#ff5555" }} role="alert">{error}</p>
          )}

          {success && (
            <p style={{ color: "#4ade80" }}>{success}</p>
          )}

          {/* SECTION 1 */}
          <section>
            <h3>Section 1 — Shop & Owner Verification (KYC)</h3>
            <p>Please complete all fields below.</p>

            <label>Shop Name</label>
            <input type="text" name="shopName" required />

            <label>Owner Name</label>
            <input type="text" name="ownerName" required />

            <label>WhatsApp Number</label>
            <input type="tel" name="whatsapp" required />

            <label>Email</label>
            <input type="email" name="email" required />

            <label>Shop Address with Pincode</label>
            <textarea name="address" required />

            <label>ID Proof (Type & Number)</label>
            <input type="text" name="idProof" required />

            <label>Public Contact (Phone/Email for customers)</label>
            <input type="text" name="publicContact" required />
          </section>

          <hr />

          {/* SECTION 2 */}
          <section>
            <h3>Section 2 — DPDP Act 2023 Data Privacy Notice</h3>

            <p>
              TearFlow Technology is committed to protecting your personal
              data in accordance with the Digital Personal Data Protection
              Act, 2023 (DPDP Act 2023). The information collected in this
              form will be used solely for the purpose of client onboarding,
              identity verification (KYC), service delivery, and compliance
              with applicable laws.
            </p>

            <p>
              Your data will be stored securely, processed only with your
              consent, and will not be shared with third parties except as
              required by law or for providing the services. You have the
              right to access, correct, request deletion by contacting us
              at team.tearflow@gmail.com. Data will be retained only for as
              long as necessary to fulfil the purposes or as required by law.
            </p>
          </section>

          <hr />

          {/* SECTION 3 */}
          <section>
            <h3>Section 3 — Terms of Use, Illegal Activity & Safe-Harbour Clause</h3>

            <ol>
              <li>
                The Client agrees to use TearFlow Technology services only
                for lawful purposes and in compliance with all applicable
                laws and regulations.
              </li>
              <li>
                The Client shall not use the services for any illegal,
                fraudulent, or harmful activity including misuse of personal
                data, infringement of rights, or violation of DPDP Act 2023.
              </li>
              <li>
                TearFlow Technology acts as an intermediary platform and
                claims safe-harbour protection under Section 79 of the
                Information Technology Act, 2000, subject to applicable
                legal requirements.
              </li>
              <li>
                TearFlow Technology reserves the right to suspend or
                terminate services if misuse, violation, or non-compliance
                is detected. The Client agrees to indemnify TearFlow
                Technology against claims arising from such misuse.
              </li>
            </ol>
          </section>

          <hr />

          {/* SECTION 4 */}
          <section>
            <h3>Section 4 — Consent & Declaration</h3>

            <label>
              <input
                type="checkbox"
                name="consentPrivacy"
                required
              />
              I consent to the collection and processing of my personal
              data as per the Data Privacy Notice above.
            </label>

            <label>
              <input
                type="checkbox"
                name="consentCommunication"
                required
              />
              I consent to receive service-related communications via
              WhatsApp/Email/Phone.
            </label>

            <label>
              <input
                type="checkbox"
                name="informationConfirmed"
                required
              />
              I confirm that the information provided is true, accurate,
              and complete to the best of my knowledge.
            </label>

            <label>Digital Signature (Type Full Name)</label>
            <input
              type="text"
              name="digitalSignature"
              required
            />

            <label>Date & Time</label>
            <input
              type="datetime-local"
              name="dateTime"
              required
            />

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              required
            />
          </section>

          <hr />

          {/* HARD COPY UPLOAD */}
          <section>
            <h3>Signed Hard Copy Upload</h3>
            <p>
              Upload the photograph or scanned copy of the signed
              physical consent form.
            </p>

            <input
              type="file"
              name="hardCopy"
              accept="image/jpeg,image/png,application/pdf"
              onChange={(e) => setHardCopy(e.target.files[0] || null)}
              required
            />

            {hardCopy && <p>Selected: {hardCopy.name}</p>}
          </section>

          <hr />

          {/* OFFICE USE */}
          <section>
            <h3>Office Use Only</h3>

            <label>Verified By</label>
            <input type="text" name="verifiedBy" />

            <label>Verified On</label>
            <input type="date" name="verifiedOn" />

            <label>Office Signature</label>
            <input type="text" name="officeSignature" />
          </section>

          <button
            type="submit"
            className="tf-admin-primary-btn"
            disabled={loading}
          >
            {loading ? "Saving Client..." : "Save Client"}
          </button>

        </form>
      </div>
    </main>
  );
}

export default AddClient;