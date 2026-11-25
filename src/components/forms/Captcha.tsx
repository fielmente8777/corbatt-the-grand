"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Self-hosted image captcha (see src/app/api/captcha). No outside service or account needed.

interface CaptchaProps {
  onChange: (token: string, answer: string) => void;
  variant?: "light" | "dark";
}

const CAPTCHA_URL = "/api/captcha/";

const RefreshIcon = ({ spinning }: { spinning: boolean }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={spinning ? "animate-spin" : ""}
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
    <path d="M21 3v6h-6" />
  </svg>
);

const Captcha = ({ onChange, variant = "light" }: CaptchaProps) => {
  const [image, setImage] = useState("");
  const [token, setToken] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const loadCaptcha = useCallback(() => {
    setLoading(true);
    fetch(`${CAPTCHA_URL}?theme=${variant}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { token: string; image: string }) => {
        setImage(data.image);
        setToken(data.token);
        setAnswer("");
        onChangeRef.current(data.token, "");
      })
      .catch((err) => console.error("Captcha load error:", err))
      .finally(() => setLoading(false));
  }, [variant]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCaptcha();
  }, [loadCaptcha]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 5);
    setAnswer(value);
    onChangeRef.current(token, value);
  };

  const codeImage = image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image}
      alt="Security code"
      width={160}
      height={52}
      draggable={false}
      className={`select-none pointer-events-none transition-opacity ${variant === "dark" ? "h-[39px] w-[120px] shrink-0" : ""} ${loading ? "opacity-30" : ""}`}
    />
  ) : (
    <span className={`block shrink-0 ${variant === "dark" ? "w-[120px] h-[39px]" : "w-[160px] h-[52px]"}`} />
  );

  if (variant === "dark") {
    return (
      <div className="flex min-h-11 w-full min-w-0 items-center overflow-hidden rounded-md border border-white/20 bg-white/5 focus-within:border-white/60 transition-colors">
        <div className="shrink-0 flex items-center">
          {codeImage}
          <button
            type="button"
            onClick={loadCaptcha}
            disabled={loading}
            aria-label="Load a new code"
            title="Load a new code"
            className="flex min-h-11 w-9 shrink-0 items-center justify-center border-x border-white/15 text-[#C9B3AA] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white disabled:opacity-50 transition-colors"
          >
            <RefreshIcon spinning={loading} />
          </button>
        </div>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          placeholder="Code*"
          aria-label="Enter the security code"
          value={answer}
          onChange={handleInput}
          className="outline-none flex-1 w-full min-w-0 px-2 py-2.5 bg-transparent text-base text-white tracking-wider placeholder:tracking-normal placeholder:text-[#B8B8B8]"
        />
      </div>
    );
  }

  return (
    <div className="flex items-stretch border border-secondary rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-secondary">
      <div className="flex items-center bg-[#FAF6F4] border-r border-secondary/40">
        {codeImage}
      </div>
      <button
        type="button"
        onClick={loadCaptcha}
        disabled={loading}
        aria-label="Load a new code"
        title="Load a new code"
        className="px-3 border-r border-secondary/40 text-secondary hover:bg-[#FAF6F4] transition-colors"
      >
        <RefreshIcon spinning={loading} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={5}
        placeholder="Enter code*"
        aria-label="Enter the security code"
        value={answer}
        onChange={handleInput}
        className="flex-1 min-w-0 px-4 focus:outline-none text-p2 tracking-[0.25em] placeholder:tracking-normal placeholder:text-[#7F7F7F]"
      />
    </div>
  );
};

export default Captcha;
