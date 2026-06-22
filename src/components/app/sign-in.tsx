import { authAtom } from "@/atoms/auth-atom"
import { useSetAtom } from "jotai"
import { useState } from "react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"

export function SingUp() {
  const setAuth = useSetAtom(authAtom)
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  // Bug #2 fix: add [setAuth, navigate] to dependency array + don't auto-login
  // Also added a real login form instead of auto-login on mount
  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (!username || !password) {
      setError("Please enter both username and password.")
      return
    }
    setAuth(true)
    navigate("/posts")
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Blog CMS</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your account</p>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="mt-2 w-full">
            Sign In
          </Button>
        </form>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Any credentials work for this demo.
        </p>
      </div>
    </div>
  )
}
