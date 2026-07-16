'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { AuthShell } from '@/components/auth-shell'
import { Action } from '@/components/ui/action'
import { Field, Input } from '@/components/ui/field'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Wire to backend later:
    // const { data } = await api.post('/auth/login', { email, password })
    // setToken(data.token)
    setTimeout(() => setLoading(false), 800)
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue exploring your next adventure."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="Email address" htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </Field>

        <Field label="Password" htmlFor="password">
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="pr-11"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="size-4 rounded border-input accent-primary" />
            Remember me
          </label>
          <Link href="#" className="font-medium text-secondary hover:text-primary">
            Forgot password?
          </Link>
        </div>

        <Action type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? 'Logging in…' : 'Log in'}
        </Action>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-semibold text-secondary hover:text-primary">
          Create one
        </Link>
      </p>
    </AuthShell>
  )
}
