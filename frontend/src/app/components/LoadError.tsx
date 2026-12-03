"use client";

import { useLoadError } from "@/context/LoadErrorContext";

/**
 * Message shown when content couldn't be loaded from PocketBase.
 * The role="alert" box is always there (empty) so that screen readers
 * announce the text the moment it's added.
 */
export default function LoadError() {
  const { hasError } = useLoadError();

  return (
    <div role="alert">
      {hasError && (
        <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-8">
          <p className="rounded-md bg-red-50 p-4 text-red-800 ring-1 ring-red-200">
            Vsebine trenutno ni bilo mogoče naložiti. Prosimo, osvežite stran
            ali poskusite znova čez nekaj minut.
          </p>
        </div>
      )}
    </div>
  );
}
