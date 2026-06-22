import { authAtom } from "../../atoms/auth-atom"
import { useAtom } from "jotai"
import { useEffect } from "react"
import { useNavigate, Outlet } from "react-router"

export function AuthLayout() {
  const [auth] = useAtom(authAtom)
  const navigate = useNavigate()

  // Bug #1 fix: cannot return navigate() directly from render — use useEffect
  useEffect(() => {
    if (!auth) {
      navigate("/login")
    }
  }, [auth, navigate])

  if (!auth) {
    return null
  }

  return <Outlet />
}
