import { useState } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthField from "../components/AuthField";
import AuthLayout from "../components/AuthLayout";
import useAuth from "../context/useAuth";
import { validateLogin } from "../services/authValidation";

function Login() {
  const [form, setForm] = useState({ email: "", password: "", rememberMe: false });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const location = useLocation();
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
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    setFormError("");
    if (Object.keys(validationErrors).length) return;

    setSubmitting(true);
    try {
      await login(form);
      const requestedPath = location.state?.from;
      const destination = requestedPath
        ? `${requestedPath.pathname}${requestedPath.search || ""}${requestedPath.hash || ""}`
        : "/dashboard";
      navigate(destination, { replace: true });
    } catch (error) {
      setFormError(error.message || "We couldn’t sign you in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleButton = (
    <button
      type="button"
      onClick={() => setShowPassword((visible) => !visible)}
      aria-label={showPassword ? "Hide password" : "Show password"}
      className="rounded p-1 text-[#89938c] transition hover:text-[#0F3D3A]"
    >
      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Good to see you"
      description="Log in to revisit your saved homes and property shortlist."
    >
      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-[#efd2cc] bg-[#fdf2ef] px-4 py-3 text-sm text-[#994c40]"
        >
          {formError}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <AuthField
          id="login-email"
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
          id="login-password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={form.password}
          onChange={updateForm}
          error={errors.password}
          action={toggleButton}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2.5 text-xs text-[#657269]">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={updateForm}
              className="h-4 w-4 accent-[#0F3D3A]"
            />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-[#0F3D3A] transition hover:text-[#0F3D3A]"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F3D3A] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#1A504A] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting && <LoaderCircle size={17} className="animate-spin" />}
          {submitting ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#77847b]">
        New to HomeValue?{" "}
        <Link to="/register" className="font-bold text-[#0F3D3A] hover:text-[#0F3D3A]">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
