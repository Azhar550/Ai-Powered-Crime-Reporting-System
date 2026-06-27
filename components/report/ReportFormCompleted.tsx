"use client";

interface ReportSubmittedProps {
  data: any;
  onComplete: (data: any) => void;
}

export function ReportSubmitted({ data }: ReportSubmittedProps) {
  const reportId = data.reportId || "ERROR-ID-NOT-FOUND";

  return (
    <div className="text-center space-y-6 text-zinc-900 dark:text-white transition-colors">
      <div className="flex flex-col items-center">
        <div className="bg-green-500/10 rounded-full p-3">
          <svg
            className="w-16 h-16 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-medium text-zinc-900 dark:text-white">
          Report Successfully Submitted
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Your report has been securely transmitted to law enforcement
        </p>
      </div>

      <div className="bg-white rounded-lg p-6 max-w-md mx-auto shadow ring-1 ring-zinc-200/60 dark:bg-zinc-800/50 dark:ring-white/5 transition-colors">
        <h4 className="text-zinc-900 dark:text-white font-medium mb-2">Your Report ID</h4>
        <div className="bg-zinc-100 rounded p-3 dark:bg-zinc-900">
          <code className="text-sky-600 dark:text-sky-400">{reportId}</code>
        </div>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Save this ID to check your report status or communicate securely with
          law enforcement
        </p>
      </div>

      <div className="pt-4">
        <button
          onClick={() => (window.location.href = "/")}
          className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white hover:bg-sky-400"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
}
