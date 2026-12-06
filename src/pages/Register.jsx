import { useState } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthField from "../components/AuthField";
import AuthLayout from "../components/AuthLayout";
import useAuth from "../context/useAuth";
import { validateRegistration } from "../services/authValidation";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);
  const { register, finishRegistration } = useAuth();
  const navigate = useNavigate();

  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateRegistration(form);
    setErrors(validationErrors);
    setFormError("");
    if (Object.keys(validationErrors).length) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      setSuccess(true);
      window.setTimeout(() => {
        finishRegistration();
        navigate("/dashboard", { replace: true });
      }, 1200);
    } catch (error) {
      setFormError(error.message || "We couldn’t create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const passwordToggle = (visible, toggle, label) => (
    <button
      type="button"
      onClick={toggle}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
      className="rounded p-1 text-[#89938c] transition hover:text-[#193c32]"
    >
      {visible ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );

  return (
    <AuthLayout
      eyebrow="Your next chapter"
      title="Create your account"
      description="Save the homes you love and make confident property decisions."
    >
      {success && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-[#c9ddc9] bg-[#eff6ed] px-4 py-3 text-sm text-[#315d3b]"
        >
          Your HomeValue demo account is ready. Taking you to your dashboard…
        </div>
      )}
      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-[#efd2cc] bg-[#fdf2ef] px-4 py-3 text-sm text-[#994c40]"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthField
          id="register-name"
          name="name"
          label="Full name"
          autoComplete="name"
          placeholder="Your full name"
          value={form.name}
          onChange={updateForm}
          error={errors.name}
        />
        <AuthField
          id="register-email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={updateForm}
          error={errors.email}
        />
        <AuthField
          id="register-phone"
          name="phone"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          onChange={updateForm}
          error={errors.phone}
        />
        <AuthField
          id="register-password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Create a strong password"
          value={form.password}
          onChange={updateForm}
          error={errors.password}
          hint="8+ characters with an uppercase letter, number and special character."
          action={passwordToggle(showPassword, () => setShowPassword((value) => !value), "password")}
        />
        <AuthField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          type={showConfirmPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Enter your password again"
          value={form.confirmPassword}
          onChange={updateForm}
          error={errors.confirmPassword}
          action={passwordToggle(
            showConfirmPassword,
            () => setShowConfirmPassword((value) => !value),
            "confirmation password",
          )}
        />

        <div className="pt-1">
          <label className="flex items-start gap-3 text-xs leading-5 text-[#657269]">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={updateForm}
              aria-invalid={Boolean(errors.terms)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#193c32]"
            />
            <span>I agree to the Terms and Conditions and Privacy Policy.</span>
          </label>
          {errors.terms && (
            <p role="alert" className="ml-7 mt-1 text-xs text-[#a34c40]">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting || success}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#193c32] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#285447] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting && <LoaderCircle size={17} className="animate-spin" />}
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#77847b]">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-[#193c32] hover:text-[#a17c46]">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
