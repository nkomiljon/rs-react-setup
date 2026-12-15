import { useState } from 'react';

export function CrashTestButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test error triggered from the "Crash the app" button.');
  }

  return (
    <button type="button" className="btn btn-danger-outline" onClick={() => setShouldCrash(true)}>
      💥 Crash the app (Error Boundary test)
    </button>
  );
}
