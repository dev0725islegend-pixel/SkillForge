import { useEffect, useRef } from "react";

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function GoogleSignInButton({ onCredential }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!googleClientId || !buttonRef.current) {
      return undefined;
    }

    let cancelled = false;

    const renderButton = () => {
      if (cancelled || !buttonRef.current) {
        return;
      }

      const google = window.google?.accounts?.id;

      if (!google) {
        window.setTimeout(renderButton, 250);
        return;
      }

      buttonRef.current.innerHTML = "";
      google.initialize({
        client_id: googleClientId,
        callback: (response) => onCredential(response.credential),
      });
      google.renderButton(buttonRef.current, {
        theme: "outline",
        shape: "pill",
        size: "large",
        width: Math.min(buttonRef.current.clientWidth || 360, 360),
        text: "continue_with",
      });
    };

    renderButton();

    return () => {
      cancelled = true;
    };
  }, [onCredential]);

  if (!googleClientId) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
        Set <code>VITE_GOOGLE_CLIENT_ID</code> to enable Google Sign-In.
      </div>
    );
  }

  return <div ref={buttonRef} className="min-h-11 overflow-hidden rounded-full" />;
}
