// src\app\offline\page.tsx

export default function OfflinePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-2xl font-bold">你離線了</h1>
      <p className="mt-3 text-muted-foreground">
        網路回來後再刷新一次就好。（放心，我沒有把你快取到 2024 年去。）
      </p>
    </main>
  );
}
