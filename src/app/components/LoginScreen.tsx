import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import uinLogo from "@/imports/uin_jkt.png";

function UINLogo() {
  return (
    <ImageWithFallback
      src={uinLogo}
      alt="Logo UIN Syarif Hidayatullah Jakarta"
      className="object-contain"
      style={{ width: 72, height: 72 }}
    />
  );
}

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

// Simulated auth — replace with real POST /auth/login
async function mockLogin(employeeId: string, password: string): Promise<void> {
  await new Promise((res) => setTimeout(res, 1400));
  if (employeeId === "EMP001" && password === "password123") return;
  throw new Error("Invalid Employee ID or password.");
}

export function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ id?: string; pw?: string }>({});

  function validate() {
    const errs: { id?: string; pw?: string } = {};
    if (!employeeId.trim()) errs.id = "Employee ID is required.";
    if (!password) errs.pw = "Password is required.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await mockLogin(employeeId.trim(), password);
      onLoginSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-5"
      style={{ backgroundColor: "#F7F9FB", fontFamily: "'Inter', sans-serif" }}
    >
      {/* Mobile frame — 390px max width */}
      <div className="w-full" style={{ maxWidth: 390 }}>

        {/* Logo lockup */}
        <div className="flex flex-col items-center mb-10">
          <div className="mb-4">
            <UINLogo />
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 22,
              color: "#1A1F2E",
              letterSpacing: "-0.3px",
            }}
          >
            Bilis Tracker
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#6B7280",
              marginTop: 2,
              letterSpacing: "0.2px",
            }}
          >
            UIN Syarif Hidayatullah Jakarta
          </div>
        </div>

        {/* Card */}
        <div
          className="w-full"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 24,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 1px 8px rgba(0,0,0,0.04)",
          }}
        >
          {/* Title */}
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 20,
              color: "#1A1F2E",
              marginBottom: 24,
            }}
          >
            Driver Login
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* Global error banner */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  backgroundColor: "#FEE2E2",
                  border: "1px solid #FCA5A5",
                  borderRadius: 8,
                  padding: "10px 14px",
                  marginBottom: 20,
                  fontSize: 13,
                  color: "#DC2626",
                }}
              >
                {error}
              </motion.div>
            )}

            {/* Employee ID */}
            <div style={{ marginBottom: 16 }}>
              <label
                htmlFor="employeeId"
                style={{
                  display: "block",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#6B7280",
                  marginBottom: 6,
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.1px",
                }}
              >
                Employee ID
              </label>
              <input
                id="employeeId"
                type="text"
                value={employeeId}
                onChange={(e) => {
                  setEmployeeId(e.target.value);
                  if (fieldErrors.id) setFieldErrors((prev) => ({ ...prev, id: undefined }));
                }}
                placeholder="e.g. EMP001"
                autoComplete="username"
                style={{
                  display: "block",
                  width: "100%",
                  height: 48,
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${fieldErrors.id ? "#DC2626" : "#E2E8EE"}`,
                  borderRadius: 10,
                  padding: "0 14px",
                  fontSize: 15,
                  color: "#1A1F2E",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 150ms",
                  fontFamily: "'Inter', sans-serif",
                }}
                onFocus={(e) => {
                  if (!fieldErrors.id) e.currentTarget.style.borderColor = "#1A73C8";
                  e.currentTarget.style.borderWidth = "2px";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = fieldErrors.id ? "#DC2626" : "#E2E8EE";
                  e.currentTarget.style.borderWidth = "1.5px";
                }}
              />
              {fieldErrors.id && (
                <div style={{ fontSize: 12, color: "#DC2626", marginTop: 5 }}>
                  {fieldErrors.id}
                </div>
              )}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 28 }}>
              <label
                htmlFor="password"
                style={{
                  display: "block",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#6B7280",
                  marginBottom: 6,
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.1px",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.pw) setFieldErrors((prev) => ({ ...prev, pw: undefined }));
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  style={{
                    display: "block",
                    width: "100%",
                    height: 48,
                    backgroundColor: "#FFFFFF",
                    border: `1.5px solid ${fieldErrors.pw ? "#DC2626" : "#E2E8EE"}`,
                    borderRadius: 10,
                    padding: "0 44px 0 14px",
                    fontSize: 15,
                    color: "#1A1F2E",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 150ms",
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onFocus={(e) => {
                    if (!fieldErrors.pw) e.currentTarget.style.borderColor = "#1A73C8";
                    e.currentTarget.style.borderWidth = "2px";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = fieldErrors.pw ? "#DC2626" : "#E2E8EE";
                    e.currentTarget.style.borderWidth = "1.5px";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 4,
                    color: "#B0B8C1",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldErrors.pw && (
                <div style={{ fontSize: 12, color: "#DC2626", marginTop: 5 }}>
                  {fieldErrors.pw}
                </div>
              )}
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: 56,
                backgroundColor: loading ? "#7BB8E8" : "#1A73C8",
                border: "none",
                borderRadius: 12,
                color: "#FFFFFF",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "0.3px",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "background-color 200ms ease-out",
                gap: 8,
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.backgroundColor = "#0D5AA7";
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.backgroundColor = "#1A73C8";
              }}
            >
              {loading ? (
                <>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ animation: "spin 0.8s linear infinite" }}
                  >
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  Logging in…
                </>
              ) : (
                "Log In"
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: 32,
            fontSize: 12,
            color: "#B0B8C1",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Bilis Tracker · UIN Syarif Hidayatullah Jakarta
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
