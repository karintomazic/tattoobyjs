"use client";

import { useEffect } from "react";
import GeneralContainer from "./blocks/GeneralContainer";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

/**
 * Next.js shows this when a page fails to build, for example when
 * PocketBase can't be reached.
 *
 * On the live site visitors should rarely see it: if PocketBase is down
 * when a page is rebuilt (every 60 seconds), Next.js keeps showing the
 * last version that worked.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  // Log the error once, for whoever looks at the browser console
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="vsebina">
      <GeneralContainer>
        <div role="alert">
          <p className="rounded-md bg-red-50 p-4 text-red-800 ring-1 ring-red-200">
            Vsebine trenutno ni bilo mogoče naložiti. Prosimo, osvežite stran
            ali poskusite znova čez nekaj minut.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-md bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Poskusi znova
        </button>
      </GeneralContainer>
    </main>
  );
}
