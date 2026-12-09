
"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="error-page">
      <h2>Something went wrong!</h2>
      <p>We couldn't load this page. Please try again.</p>

      <button onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
