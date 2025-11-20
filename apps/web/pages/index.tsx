'use client';

import { useQuery } from '@tanstack/react-query';
import { qk } from '@acme/networking/queryKeys';
import { getMe } from '@acme/networking/api';
import { Button } from '@acme/ui/Button';

export default function Home() {
  const { data, isLoading } = useQuery({ queryKey: qk.me, queryFn: getMe });
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">React Accelerator AI</h1>
      <pre className="bg-gray-100 p-4 rounded-2xl">
        {isLoading ? 'Loading...' : JSON.stringify(data, null, 2)}
      </pre>
      <Button title="Primary" onPress={() => alert('hello')} />
    </div>
  );
}
