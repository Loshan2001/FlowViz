import { useState } from 'react'
import { Github, Key, Bell, Palette, User, Copy, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import { Card, Button, Badge } from '@/components/ui'
import { loginWithGithub, logout } from '@/api/client'

export function SettingsPage() {
  const [apiKeyVisible, setApiKeyVisible] = useState(false)
  const apiKey = 'gm_live_xxxxxxxxxxxxxxxx'

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(apiKey).then(
      () => toast.success('API key copied'),
      () => toast.error('Failed to copy'),
    )
  }

  const handleRegenerateKey = () => {
    toast.success('New API key generated')
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Settings</h1>
        <p className="font-mono text-xs text-text-tertiary mt-0.5">Configure your FlowViz workspace</p>
      </div>

      <Section icon={<User size={15} />} title="Account">
        <Row label="Name" value="Developer" />
        <Row label="Email" value="dev@example.com" />
        <Row label="Plan" value={<Badge variant="green">Pro</Badge>} />
        <div className="flex items-center justify-between py-3">
          <span className="font-mono text-sm text-text-secondary">Session</span>
          <Button variant="danger" size="sm" onClick={() => { logout(); window.location.href = '/' }}>
            Sign out
          </Button>
        </div>
      </Section>

      <Section icon={<Github size={15} />} title="GitHub integration">
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="font-mono text-sm text-text-primary">GitHub OAuth</p>
            <p className="font-mono text-xs text-text-tertiary mt-0.5">Connect for private repo access</p>
          </div>
          <Button variant="secondary" size="sm" onClick={loginWithGithub} aria-label="Connect GitHub account">
            <Github size={13} />
            Connect
          </Button>
        </div>
        <div className="flex items-center justify-between py-2 border-t border-border-subtle">
          <div>
            <p className="font-mono text-sm text-text-primary">Webhook auto-reanalysis</p>
            <p className="font-mono text-xs text-text-tertiary mt-0.5">Re-run on every push</p>
          </div>
          <Toggle defaultChecked />
        </div>
      </Section>

      <Section icon={<Key size={15} />} title="API">
        <div className="py-2">
          <p className="font-mono text-xs text-text-tertiary mb-2">API key</p>
          <div className="flex gap-2">
            <input
              type={apiKeyVisible ? 'text' : 'password'}
              value={apiKey}
              readOnly
              onClick={() => setApiKeyVisible(!apiKeyVisible)}
              className="flex-1 bg-bg-elevated border border-border-subtle rounded-lg px-3 py-2 font-mono text-sm text-text-secondary outline-none cursor-pointer"
              aria-label="API key"
            />
            <Button variant="secondary" size="sm" onClick={handleCopyApiKey} aria-label="Copy API key">
              <Copy size={13} />
              Copy
            </Button>
            <Button variant="secondary" size="sm" onClick={handleRegenerateKey} aria-label="Regenerate API key">
              <RefreshCw size={13} />
              Regenerate
            </Button>
          </div>
        </div>
      </Section>

      <Section icon={<Bell size={15} />} title="Notifications">
        <ToggleRow label="Email on analysis complete" defaultChecked />
        <ToggleRow label="Alert on new errors found" defaultChecked />
        <ToggleRow label="Weekly summary digest" />
      </Section>

      <Section icon={<Palette size={15} />} title="Appearance">
        <ToggleRow label="Dark theme" defaultChecked disabled />
        <ToggleRow label="Compact graph nodes" />
        <ToggleRow label="Animate broken edges" defaultChecked />
      </Section>
    </div>
  )
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle">
        <span className="text-text-tertiary" aria-hidden="true">{icon}</span>
        <span className="font-mono text-sm font-medium text-text-primary">{title}</span>
      </div>
      <div className="px-4 divide-y divide-border-subtle">{children}</div>
    </Card>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="font-mono text-sm text-text-secondary">{label}</span>
      <span className="font-mono text-sm text-text-primary">{value}</span>
    </div>
  )
}

function ToggleRow({ label, defaultChecked, disabled }: { label: string; defaultChecked?: boolean; disabled?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className={`font-mono text-sm ${disabled ? 'text-text-tertiary' : 'text-text-secondary'}`}>{label}</span>
      <Toggle defaultChecked={defaultChecked} disabled={disabled} />
    </div>
  )
}

function Toggle({ defaultChecked, disabled }: { defaultChecked?: boolean; disabled?: boolean }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        defaultChecked={defaultChecked}
        disabled={disabled}
        role="switch"
        aria-label="Toggle"
      />
      <div className="w-9 h-5 bg-bg-overlay peer-checked:bg-accent-green/70 rounded-full transition-colors peer-disabled:opacity-40" />
      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-text-tertiary peer-checked:bg-white rounded-full transition-all peer-checked:translate-x-4" />
    </label>
  )
}
