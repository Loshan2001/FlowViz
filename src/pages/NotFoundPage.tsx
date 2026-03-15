import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui'

export function NotFoundPage() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        <div className="font-display font-bold text-6xl text-text-tertiary mb-4 tracking-tighter">
          404
        </div>
        <h1 className="font-display font-bold text-xl text-text-primary mb-2">
          Page not found
        </h1>
        <p className="font-mono text-sm text-text-tertiary mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/dashboard">
            <Button variant="primary">
              <Home size={14} />
              Dashboard
            </Button>
          </Link>
          <Button variant="secondary" onClick={() => window.history.back()}>
            <ArrowLeft size={14} />
            Go back
          </Button>
        </div>
      </div>
    </div>
  )
}
