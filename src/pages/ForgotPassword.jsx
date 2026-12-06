import { useState } from "react";
import { ArrowLeft, CheckCircle2, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";
import AuthField from "../components/AuthField";
import AuthLayout from "../components/AuthLayout";
import { simulatePasswordReset } from "../services/authService";
import { isValidEmail } from "../services/authValidation";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      setError("Enter your email address.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      setMessage(simulatePasswordReset());
    } catch (submitError) {
      setError(submitError.message || "We couldn’t process that request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Account assistance"
      title="Reset your password"
      description="Enter the email address connected to your HomeValue demo account."
    >
      {message ? (
        <div
          role="status"
          className="rounded-2xl border border-[#dce7d8] bg-[#f1f6ef] p-5"
        >
          <CheckCircle2 size={22} className="text-[#4d7652]" />
          <p className="mt-3 text-sm font-semibold text-[#315d3b]">
            Demo reset request received
          </p>
          <p className="mt-2 text-sm leading-6 text-[#657269]">{message}</p>
          <Link
            to="/login"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#193c32] hover:text-[#a17c46]"
          >
            <ArrowLeft size={15} /> Return to login
          </Link>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <AuthField
              id="reset-email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              error={error}
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#193c32] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#285447] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting && <LoaderCircle size={17} className="animate-spin" />}
              {submitting ? "Preparing demo…" : "Send reset link"}
            </button>
          </form>
          <Link
            to="/login"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-[#77847b] transition hover:text-[#193c32]"
          >
            <ArrowLeft size={15} /> Return to login
          </Link>
        </>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;
