import { Link } from 'react-router-dom'
import { ExternalLink, Upload, Github, GitBranch, Filter, MousePointer, BookOpen } from 'lucide-react'
import { Card, Button } from '@/components/ui'

const HELP_ITEMS = [
  {
    icon: <Upload size={16} className="text-accent-blue" />,
    title: 'Upload a project',
    body: 'Zip your project folder and drag it onto the upload page. We support .zip and .tar.gz archives up to 500MB.',
  },
  {
    icon: <Github size={16} className="text-accent-purple" />,
    title: 'Connect GitHub',
    body: 'Paste a GitHub URL or use OAuth to grant read-only access to selected repositories. Private repos require OAuth.',
  },
  {
    icon: <GitBranch size={16} className="text-accent-green" />,
    title: 'Reading the graph',
    body: 'Each node represents a file, class, or function. Solid edges are resolved calls; dashed red edges are broken references that need attention.',
  },
  {
    icon: <Filter size={16} className="text-accent-amber" />,
    title: 'Filtering',
    body: 'Use the filter bar to show only certain node types (modules, services, controllers, etc.), or search by name and file path.',
  },
  {
    icon: <MousePointer size={16} className="text-text-secondary" />,
    title: 'Node details',
    body: 'Click any node to see its call relationships, file location, language, line range, and any error details in the right panel.',
  },
  {
    icon: <BookOpen size={16} className="text-accent-blue" />,
    title: 'Supported languages',
    body: 'Java, Kotlin, TypeScript, JavaScript, Python, Go, Rust, C#, and Ruby. More languages are coming in future updates.',
  },
]

export function HelpPage() {
  return (
    <div className="flex-1 overflow-y-auto p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Help</h1>
        <p className="font-mono text-xs text-text-tertiary mt-0.5">Getting started with FlowViz</p>
      </div>

      <div className="space-y-3">
        {HELP_ITEMS.map((item) => (
          <Card key={item.title} className="p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-mono text-sm font-medium text-text-primary mb-1">{item.title}</h3>
                <p className="font-mono text-xs text-text-tertiary leading-relaxed">{item.body}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-mono text-sm font-medium text-text-primary mb-1">Need more help?</h3>
            <p className="font-mono text-xs text-text-tertiary">Check out our documentation or reach out to support.</p>
          </div>
          <Link to="/settings">
            <Button variant="secondary" size="sm">
              <ExternalLink size={13} />
              Contact
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
