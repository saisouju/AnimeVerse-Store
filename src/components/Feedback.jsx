import {
  useRef,
  useState
} from "react";

function Feedback() {

  const feedbackRef =
    useRef();

  const [message,
    setMessage] =
    useState("");

  const submitFeedback =
    () => {

      const feedback =
        feedbackRef
          .current.value;

      if (
        feedback.trim()
          === ""
      ) {

        setMessage(
          "Please enter feedback"
        );

        return;
      }

      setMessage(
        "Feedback Submitted!"
      );

      feedbackRef
        .current.value = "";
    };

  return (

    <section>

      <h2 className="page-title">
        Feedback
      </h2>

      <div
        className="form"
      >

        <textarea
          ref={feedbackRef}
          placeholder=
          "Share your experience..."
        />

        <button
          onClick={
            submitFeedback
          }
        >
          Submit
        </button>

        {message && (

          <p className="msg">
            {message}
          </p>

        )}

      </div>

    </section>
  );
}

export default Feedback;