'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center space-y-6 p-8 max-w-md">
        <AlertCircle className="mx-auto h-16 w-16 text-red-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Something went wrong!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          An error occurred while processing your request. Please try again.
        </p>
        <Button
          onClick={() => reset()}
          variant="default"
          className="gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </Button>
      </div>
    </div>
  );
}
