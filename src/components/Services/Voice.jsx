import React from "react";
import "../../assets/styles/main.css";
const Voice = () => {
  return (
    <div className="container my-5 voice-section">
      <h2 className="text-center fw-bold mb-4">Voice Process</h2>

      <p className="voice-text">
        <strong>Here we are verifying</strong> the details of the customers
        which are displayed on the screen and verifying information from a
        diabetic healthcare company. The process of <strong>Medicare</strong>{" "}
        involves receiving an ID for login and submission.
      </p>

      <p className="voice-text">
        Upon login, agents will see a screen with the customer’s details such as{" "}
        <strong>first name, last name, address, and pin code</strong>. The agent
        will be receiving calls and speaking with customers to confirm and
        verify their information.
      </p>

      <p className="voice-text">
        After <strong>verifying the details</strong>, the agent needs to{" "}
        <strong>submit the data</strong> shown on the screen by copying and
        pasting it onto another website. The submitted record is then considered
        as a <strong>lead</strong>.
      </p>

      <h3 className="fw-bold mt-5">International Voice Process</h3>
      <p className="voice-text">
        In the <strong>International Voice Process</strong>, the workflow
        remains similar. Agents verify the details of customers from the
        diabetic healthcare company. Using the provided login ID, agents access
        the portal to review customer data and confirm it through calls.
      </p>

      <p className="voice-text">
        Once verification is complete, agents submit the verified data by
        copying and pasting it into another system. The submitted entry is
        recorded as a valid <strong>lead</strong>.
      </p>
      <div className="text-center mt-5">
        <img
          src={"Image1.png"}
          alt="Voice process"
          width="1200"
          style={{ borderRadius: "10px" }}
        />
        <p className="mt-2 text-muted">Voice Process Overview</p>
      </div>
       <div className="script-section mt-5 p-4 rounded shadow-sm">
        <h3 className="fw-bold text-center mb-4 text-primary">
          Telecaller Reference Script
        </h3>
        <p className="fw-semibold text-secondary text-center mb-4">
          Our Tele Callers Will Use this Script as Reference and Speak to the
          Customer
        </p>

        <div className="script-box p-3 bg-light rounded">
          <p>
            <strong>Hello! Good morning sir/Mam.</strong> This is David. Am I
            speaking to _______? How are you doing today?
          </p>

          <p>
            OK sir/Mam. We are calling on behalf of <strong>Medicare</strong> to
            ensure about your medication.
          </p>

          <p>
            <strong>Are you a Diabetic person?</strong>
          </p>

          <p>
            So can you please confirm to me how many times a day you check your
            blood sugar levels? Like once a day? Or twice a day?
          </p>

          <p>
            We will be providing you a <strong>new blood sugar meter free of
            cost</strong> (without any pocket cost to you) to measure your blood
            sugar levels so you don’t have to prick yourself and also don’t need
            to buy any expensive strips.
          </p>

          <p>
            It’s a one-touch meter that you can use/place it on any part of your
            body.
          </p>

          <p>
            So I can see here your health insurance is{" "}
            <strong>Medicare</strong>. Correct?
          </p>

          <p>
            It’s a <strong>free-of-cost product</strong> so that you can check
            your blood sugar levels at any time, at any place. Okay sir/Mam?
          </p>

          <p>
            So are you willing to take this order? If yes, we will deliver it to
            your doorstep <strong>[without any delivery charge]</strong>.
          </p>

          <p>
            So your first name is ________. Right? <br />
            So your shipping address I have is ________. Is it correct sir/Mam?
          </p>

          <p>
            [ - So can you please tell me your shipping address/zip code?
            <br />
            Or <br />
            Could you please update me with your shipping address/zip code?
            <br />
            Can you please spell out your shipping address/zip code again ]
          </p>

          <p>
            Alright sir, everything is done from my end, one of our{" "}
            <strong>health advisors</strong> will call you back in 5 to 10
            minutes for confirmation of your request for your new Diabetic meter
            and supplies. So please ensure you don’t miss that call as they will
            last only one call.
          </p>

          <p>
            And before we end the call, I just need to read my final{" "}
            <strong>compliance statement</strong> to complete this call. It will
            just take 5 to 10 seconds. Okay sir/Mam?
          </p>

          <p>
            <em>
              I hereby acknowledge that the individual identified above has
              diabetes and has expressly via call to the provider consented to
              be contacted. Such number is registered with the do not call list
              or a wireless number so you must understand that this consent is
              not required in order to purchase or receive any goods or
              services.
            </em>
          </p>

          <p className="fw-semibold text-success mt-3">
            Thank you so much for your precious/valuable time and please look
            forward to our health advisor’s call.
          </p>
        </div>
        
      </div>
     <p className="voice-highlight">
  <strong>
    Here we will be verifying details of the customer and then we will be noting the details and
    final approval of the customer acceptance of the acknowledgement. Then we will proceed to
    mention the customer leads and place the order for the customer, which will be considered as
    a lead. This will be part of the project workflow. For more details, you can directly reach us
    by filling the contact form below.
  </strong>
</p>

    </div>
    
  );
};

export default Voice;
