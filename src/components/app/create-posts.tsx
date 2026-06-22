import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"

const Tiptap = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-3">
          <Button variant="ghost" size="sm" onClick={() => navigate("/posts")}>
            ← Back
          </Button>
          <h1 className="text-lg font-semibold tracking-tight">New Post</h1>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-6">
        <SimpleEditor />
      </main>
    </div>
  )
}

export default Tiptap
