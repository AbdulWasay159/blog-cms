import { useParams, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"

// Bug #6 fix: render-post only showed the slug string — now shows a proper page
function RenderPost() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const title = slug
    ? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Post"

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-6 py-3">
          <Button variant="ghost" size="sm" onClick={() => navigate("/posts")}>
            ← Back
          </Button>
          <h1 className="text-lg font-semibold tracking-tight">Blog CMS</h1>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Viewing post: <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">{slug}</code>
        </p>
        <div className="mt-6 rounded-lg border border-border bg-muted/30 p-6 text-sm text-muted-foreground">
          Post content would be rendered here. Connect this to a real data source or CMS API.
        </div>
      </main>
    </div>
  )
}

export default RenderPost
