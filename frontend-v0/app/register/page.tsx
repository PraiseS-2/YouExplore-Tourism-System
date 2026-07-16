'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { AuthShell } from '@/components/auth-shell'
import { Action } from '@/components/ui/action'
import { Field, Input } from '@/components/ui/field'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Wire to backend later:
    // const { data } = await api.post('/auth/register', { name, email, password })
    // setToken(data.token)
    setTimeout(() => setLoading(false), 800)
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join thousands of travelers discovering their next adventure."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="Full name" htmlFor="name">
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Rivera"
            required
          />
        </Field>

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

        <Field
          label="Password"
          htmlFor="password"
          hint="Use at least 8 characters with a mix of letters and numbers."
        >
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a password"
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

        <label className="flex items-start gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            required
            className="mt-0.5 size-4 rounded border-input accent-primary"
          />
          <span>
            I agree to the{' '}
            <Link href="#" className="font-medium text-secondary hover:text-primary">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="font-medium text-secondary hover:text-primary">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <Action type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? 'Creating account…' : 'Create account'}
        </Action>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-secondary hover:text-primary">
          Log in
        </Link>
      </p>
    </AuthShell>
  )
}
