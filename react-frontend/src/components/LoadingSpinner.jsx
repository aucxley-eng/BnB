export default function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-beige-light">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-primary/20 rounded-full"></div>
          <div className="absolute top-0 left-0 w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-charcoal font-medium">Loading...</p>
      </div>
    </div>
  )
}