import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { Upload, Github, FolderArchive, CheckCircle, Loader2, AlertCircle, ArrowRight } from 'lucide-react'
import clsx from 'clsx'
import { Button, Card } from '@/components/ui'
import { useAppStore } from '@/store/appStore'
import { mockAnalysis } from '@/utils/mockData'

type Mode = 'select' | 'upload' | 'github' | 'analyzing' | 'done' | 'error'

export function UploadPage() {
  const navigate = useNavigate()
  const { setCurrentAnalysis } = useAppStore()
  const [mode, setMode] = useState<Mode>('select')
  const [githubUrl, setGithubUrl] = useState('')
  const [progress, setProgress] = useState(0)
  const [progressMsg, setProgressMsg] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const simulateAnalysis = useCallback(() => {
    setMode('analyzing')
    setProgress(0)
    const steps = [
      [300, 'Cloning repository…', 10],
      [800, 'Parsing source files…', 35],
      [600, 'Building AST…', 55],
      [700, 'Resolving references…', 72],
      [500, 'Detecting errors…', 88],
      [400, 'Generating graph…', 96],
      [300, 'Done!', 100],
    ] as const
    let delay = 0
    steps.forEach(([ms, msg, pct]) => {
      delay += ms
      setTimeout(() => {
        setProgress(pct)
        setProgressMsg(msg)
        if (pct === 100) {
          setTimeout(() => {
            setCurrentAnalysis(mockAnalysis)
            setMode('done')
          }, 400)
        }
      }, delay)
    })
  }, [setCurrentAnalysis])

  const onDrop = useCallback(
    (files: File[]) => {
      if (files[0]) {
        setUploadedFile(files[0])
        simulateAnalysis()
      }
    },
    [simulateAnalysis],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/zip': ['.zip'], 'application/x-tar': ['.tar', '.gz'] },
    maxFiles: 1,
    disabled: mode !== 'upload',
  })

  if (mode === 'analyzing') {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-border-subtle" />
            <div
              className="absolute inset-0 rounded-full border-2 border-accent-green border-t-transparent animate-spin"
              style={{ animationDuration: '1s' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs font-medium text-text-primary">{progress}%</span>
            </div>
          </div>

          <h3 className="font-display font-bold text-lg text-text-primary mb-2">Analyzing…</h3>
          <p className="font-mono text-sm text-text-tertiary mb-6">{progressMsg}</p>

          {/* Progress bar */}
          <div className="h-1 bg-bg-overlay rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-green rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </Card>
      </div>
    )
  }

  if (mode === 'done') {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-accent-green/15 border border-accent-green/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={24} className="text-accent-green" />
          </div>
          <h3 className="font-display font-bold text-lg text-text-primary mb-2">Analysis complete</h3>
          <p className="font-mono text-sm text-text-tertiary mb-6">
            Found {mockAnalysis.totalNodes} nodes, {mockAnalysis.totalEdges} edges,{' '}
            <span className="text-accent-red">{mockAnalysis.errorCount} errors</span>
          </p>
          <Button variant="primary" className="w-full" onClick={() => navigate('/graph/proj-1')}>
            Open graph view
            <ArrowRight size={14} />
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">New analysis</h1>
          <p className="font-mono text-xs text-text-tertiary mt-1">
            Upload your project or connect a GitHub repository
          </p>
        </div>

        {/* Mode select */}
        {mode === 'select' && (
          <div className="grid grid-cols-2 gap-4 animate-stagger">
            <ModeCard
              icon={<FolderArchive size={22} className="text-accent-blue" />}
              title="Upload project"
              description="Upload a .zip or .tar.gz of your codebase"
              accent="#3b8ef3"
              onClick={() => setMode('upload')}
            />
            <ModeCard
              icon={<Github size={22} className="text-accent-purple" />}
              title="Connect GitHub"
              description="Paste a repo URL or connect via OAuth"
              accent="#a78bfa"
              onClick={() => setMode('github')}
            />
          </div>
        )}

        {/* Upload dropzone */}
        {mode === 'upload' && (
          <div className="animate-fade-up space-y-4">
            <button
              onClick={() => setMode('select')}
              className="font-mono text-xs text-text-tertiary hover:text-text-secondary transition-colors"
            >
              ← back
            </button>
            <div
              {...getRootProps()}
              className={clsx(
                'border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all',
                isDragActive
                  ? 'border-accent-blue bg-accent-blue/5'
                  : 'border-border-default hover:border-border-strong hover:bg-bg-elevated',
              )}
            >
              <input {...getInputProps()} />
              <Upload
                size={32}
                className={clsx(
                  'mx-auto mb-4 transition-colors',
                  isDragActive ? 'text-accent-blue' : 'text-text-tertiary',
                )}
              />
              <p className="font-mono text-sm text-text-primary mb-1">
                {isDragActive ? 'Drop it here…' : 'Drag & drop your project'}
              </p>
              <p className="font-mono text-xs text-text-tertiary">
                .zip or .tar.gz · any language · up to 500MB
              </p>
              <Button variant="secondary" size="sm" className="mt-4">
                Browse files
              </Button>
            </div>
          </div>
        )}

        {/* GitHub URL */}
        {mode === 'github' && (
          <div className="animate-fade-up space-y-4">
            <button
              onClick={() => setMode('select')}
              className="font-mono text-xs text-text-tertiary hover:text-text-secondary transition-colors"
            >
              ← back
            </button>
            <Card className="p-6 space-y-4">
              <div>
                <label className="font-mono text-xs text-text-tertiary block mb-2">
                  Repository URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://github.com/owner/repo"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="flex-1 bg-bg-elevated border border-border-default rounded-lg px-3 py-2 font-mono text-sm text-text-primary placeholder-text-tertiary outline-none focus:border-border-strong transition-colors"
                  />
                  <Button
                    variant="primary"
                    onClick={simulateAnalysis}
                    disabled={!githubUrl.includes('github.com')}
                  >
                    Analyze
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-border-subtle" />
                <span className="font-mono text-xs text-text-tertiary">or</span>
                <div className="flex-1 h-px bg-border-subtle" />
              </div>

              <Button variant="secondary" className="w-full gap-2" onClick={simulateAnalysis}>
                <Github size={15} />
                Connect with GitHub OAuth
              </Button>

              <p className="font-mono text-[11px] text-text-tertiary text-center">
                OAuth grants read-only access to selected repositories
              </p>
            </Card>
          </div>
        )}

        {/* Tips */}
        {mode === 'select' && (
          <div className="mt-8 p-4 rounded-lg border border-border-subtle bg-bg-elevated">
            <div className="flex items-start gap-3">
              <AlertCircle size={14} className="text-accent-blue mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-mono text-xs text-text-secondary font-medium">Supported languages</p>
                <p className="font-mono text-xs text-text-tertiary leading-relaxed">
                  Java · Kotlin · TypeScript · JavaScript · Python · Go · Rust · C# · Ruby
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function ModeCard({
  icon,
  title,
  description,
  accent,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  description: string
  accent: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="text-left p-5 rounded-xl border border-border-subtle bg-bg-surface hover:bg-bg-elevated hover:border-border-default transition-all group"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all group-hover:scale-105"
        style={{ background: `${accent}18` }}
      >
        {icon}
      </div>
      <h3 className="font-mono font-medium text-sm text-text-primary mb-1">{title}</h3>
      <p className="font-mono text-xs text-text-tertiary leading-relaxed">{description}</p>
    </button>
  )
}
