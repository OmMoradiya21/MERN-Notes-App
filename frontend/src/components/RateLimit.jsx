import { ZapIcon } from "lucide-react"

export const RateLimit = () => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-base-100 p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-center mb-4">
          <ZapIcon className="size-12 text-warning" />
        </div>
        <h2 className="text-2xl font-bold text-center mb-2">Rate Limit Exceeded</h2>
        <p className="text-center text-base-content/70">
          You have exceeded the rate limit. Please try again later.
        </p>
      </div>
    </div>
  )
}
