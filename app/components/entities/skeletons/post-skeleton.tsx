export function PostSkeleton() {
  return (
    <div className="my-8 animate-pulse space-y-4">
      {/* Title placeholder */}
      <div className="h-6 w-3/4 rounded bg-gray-200"></div>

      {/* Paragraph placeholders */}
      <div className="space-y-2">
        <div className="h-4 w-full rounded bg-gray-200"></div>
        <div className="h-4 w-5/6 rounded bg-gray-200"></div>
        <div className="h-4 w-4/6 rounded bg-gray-200"></div>
      </div>

      <div className="space-y-2">
        <div className="h-4 w-full rounded bg-gray-200"></div>
        <div className="h-4 w-3/4 rounded bg-gray-200"></div>
        <div className="h-4 w-5/6 rounded bg-gray-200"></div>
      </div>

      {/* Image placeholder */}
      <div className="h-48 w-full rounded bg-gray-200"></div>

      {/* More text placeholders */}
      <div className="space-y-2">
        <div className="h-4 w-full rounded bg-gray-200"></div>
        <div className="h-4 w-5/6 rounded bg-gray-200"></div>
        <div className="h-4 w-4/6 rounded bg-gray-200"></div>
      </div>
    </div>
  );
}
