"use client";

import * as React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "3rem 1.5rem",
          textAlign: "center",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          background: "#f8f9fb",
          color: "#0f172a",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 32,
            height: 32,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            background: "#0f172a",
            color: "#fff",
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          A
        </div>
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            borderRadius: 12,
            border: "1px solid #e2e8f0",
            background: "#ffffff",
            padding: "2rem",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "rgba(220, 38, 38, 0.1)",
              color: "#dc2626",
              fontSize: 24,
              fontWeight: 700,
              margin: "0 auto 1rem",
            }}
          >
            !
          </div>
          <h1 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 0.5rem" }}>
            A critical error occurred
          </h1>
          <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 1.5rem", lineHeight: 1.5 }}>
            Apex Technology hit an unexpected error and couldn&apos;t recover
            automatically. Please try reloading the page.
          </p>
          {error.digest ? (
            <p style={{ fontSize: 12, color: "#94a3b8", margin: "0 0 1.5rem" }}>
              Error reference: {error.digest}
            </p>
          ) : null}
          <button
            onClick={() => reset()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              padding: "0.625rem 1.25rem",
              borderRadius: 8,
              border: "none",
              background: "#0f172a",
              color: "#ffffff",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reload page
          </button>
        </div>
      </body>
    </html>
  );
}
