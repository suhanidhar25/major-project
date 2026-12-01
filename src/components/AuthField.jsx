function AuthField({
  id,
  label,
  error,
  hint,
  action,
  className = "",
  ...inputProps
}) {
  const describedBy = [
    hint ? `${id}-hint` : "",
    error ? `${id}-error` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold text-[#34483c]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          {...inputProps}
          className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-[#193c32] outline-none transition placeholder:text-[#a6aea7] focus:border-[#193c32] focus:ring-4 focus:ring-[#193c32]/[0.07] ${
            error ? "border-[#bd6659]" : "border-[#e3e7e0]"
          } ${action ? "pr-12" : ""}`}
        />
        {action && (
          <div className="absolute inset-y-0 right-3 flex items-center">{action}</div>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[10px] leading-4 text-[#89938c]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-[#a34c40]">
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthField;
