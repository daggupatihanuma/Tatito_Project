import React from "react";
import "../../assets/styles/main.css";

const NonVoice = () => {
  return (
    <div className="container my-5 nonvoice-section">
      <h2 className="text-center fw-bold mb-4 text-dark">Non-Voice Process</h2>

      <p className="nonvoice-text">
        <strong>Here we will be verifying</strong> the details of the customer
        and noting them down carefully. After final approval and acknowledgment
        of the customer’s acceptance, we proceed to record the customer leads
        and place the order on behalf of the customer, which will be considered
        as a valid <strong>lead</strong>.
      </p>

      <p className="nonvoice-text">
        This entire workflow ensures accuracy, verification, and smooth
        communication between our agents and the customers. Once the
        verification and lead generation steps are complete, the record is
        submitted for further processing and order confirmation.
      </p>

      <p className="nonvoice-text">
        For any queries or additional details about the non-voice process,
        customers can directly <strong>reach us by filling out the contact form below</strong>.
      </p>

      <h3 className="fw-bold mt-5 text-dark">International Non-Voice Process</h3>

      {/* --- Online Section --- */}
      <div className="nonvoice-subsection online-bg mt-4 p-4 rounded-4 shadow-sm">
        <h5 className="fw-bold text-primary">
          International Non-Voice Process (Online)
        </h5>
        <h6 className="fw-semibold text-secondary">
          Telecom Process (Online) (Non-Accuracy)
        </h6>
        <ul className="nonvoice-list mt-3">
          <li>This project is conducted completely online.</li>
          <li>You will have to fill the entries in the client-provided software.</li>
          <li>We will provide you <strong>100 forms per day</strong> (Total: <strong>2200 forms</strong>).</li>
          <li>
            The work schedule is <strong>Tuesday to Saturday</strong> —{" "}
            <strong>9 AM to 6 PM</strong> (9 hours per day, total 22 working days).
          </li>
          <li>Each form contains approximately <strong>50–60 fields</strong>.</li>
          <li>
            Fixed payout: <strong>$2000 USD per month / per seat</strong>.
          </li>
        </ul>
      </div>

      {/* --- Offline Section --- */}
      <div className="nonvoice-subsection offline-bg mt-5 p-4 rounded-4 shadow-sm">
        <h5 className="fw-bold text-primary">
          International Non-Voice Process (Offline)
        </h5>
        <h6 className="fw-semibold text-secondary">
          Growth Fund Process (Offline) (Accuracy)
        </h6>
        <p className="nonvoice-text">
          The <strong>offline project</strong> involves handling data entry and
          documentation for the Growth Fund process. Agents are expected to
          maintain high accuracy levels while working with client-provided data
          files and follow the defined guidelines carefully. Regular accuracy
          audits ensure data quality and efficiency.
        </p>
      </div>

      <div className="text-center mt-5">
        <img
          src="image2.png"
          alt="Non-Voice Process Overview"
          width="1300"
          style={{ borderRadius: "12px" }}
        />
        <p className="mt-3 text-muted">International Non-Voice Process Overview</p>
      </div>
       <div className="nonvoice-subsection new-offline-bg mt-5 p-4 rounded-4 shadow-sm">
        <h5 className="fw-bold text-primary">
          International Non-Voice Process (Offline) – New Project
        </h5>
        <ul className="nonvoice-list mt-3 text-white">
          <li>This project is an <strong>offline</strong> process. You have to fill entries on the CRM.</li>
          <li>Complete <strong>5000 forms in 20 working days</strong> per seat.</li>
          <li>Submission is in two parts: 1st Submission - 10 days (2500 forms), 2nd Submission - 10 days (2500 forms).</li>
          <li>Each form contains <strong>36 fields</strong>.</li>
          <li>Pay-out is <strong>Rs 22 per form</strong>.</li>
          <li>Working days are <strong>Monday to Saturday</strong>.</li>
          <li>Monthly income with full accuracy: <strong>INR 1,25,000 per seat</strong>.</li>
          <li>Pay-out is based on defined accuracy parameters.</li>
          <li>Contract duration: <strong>11 months</strong> (renewable).</li>
          <li>Training is provided online or onsite.</li>
          <li>Demo forms will be given before live work. Full technical support provided.</li>
          <li>Our motto is quality work and timely completion of tasks with full transparency.</li>
        </ul>
      </div>

     <div className="nonvoice-subsection online-bg mt-4 p-4 rounded-4 shadow-sm">
        <h5 className="fw-bold text-primary">
          International Non-Voice Process (Online)
        </h5>
        <h6 className="fw-semibold text-secondary">
          TELECOM PROCESS (ONLINE) (NON ACCURACY)
        </h6>
        <ul className="nonvoice-list mt-3">
          <li>This project is conducted completely online.</li>
          <li>You will have to fill the entries in the client-provided software.</li>
          <li>We will provide you <strong>100 forms per day</strong> (Total: <strong>2200 forms</strong>).</li>
          <li>
            The work schedule is <strong>Tuesday to Saturday</strong> —{" "}
            <strong>9 AM to 6 PM</strong> (9 hours per day, total 22 working days).
          </li>
          <li>Each form contains approximately <strong>50–60 fields</strong>.</li>
          <li>Fixed payout: <strong>$2000 USD per month / per seat</strong>.</li>
          <li>There is no accuracy level.</li>
          <li>No blank fields are allowed.</li>
        </ul>

        <h6 className="fw-semibold mt-3">Important Instructions:</h6>
        <ul className="nonvoice-list mt-2">
          <li>The project is target, accuracy, and non-accuracy based.</li>
          <li>We are a direct company. No consultancy or mediator is involved.</li>
          <li>Signup will be done from our company only.</li>
          <li>Contract duration: 11 months (renewable).</li>
          <li>Training will be provided by the company (online or onsite).</li>
          <li>Demo forms will be given prior to going live.</li>
          <li>Full technical support will be provided during the contract period.</li>
          <li>Our motto is quality work and timely completion as per TAT.</li>
          <li>Complete transparency is ensured while dealing with our company.</li>
        </ul>
      </div>
    </div>
  );
};

export default NonVoice;
