import { useNavigate } from "react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { useSetAtom } from "jotai"
import { authAtom } from "@/atoms/auth-atom"

// Bug #4 fix: duplicate slugs (post-3 appeared twice). Fixed data + unique keys
// Bug #5 fix: <Link> inside <Button> breaks semantics. Use useNavigate instead.
const posts = [
  { title: "Getting Started with React", author: "Author 1", slug: "post-1", date: "Jun 1, 2026" },
  { title: "Mastering Tailwind CSS", author: "Author 2", slug: "post-2", date: "Jun 3, 2026" },
  { title: "Jotai State Management", author: "Author 3", slug: "post-3", date: "Jun 5, 2026" },
  { title: "React Router in Depth", author: "Author 1", slug: "post-4", date: "Jun 8, 2026" },
  { title: "Building a Blog CMS", author: "Author 2", slug: "post-5", date: "Jun 11, 2026" },
]

function Posts() {
  const navigate = useNavigate()
  const setAuth = useSetAtom(authAtom)

  function handleLogout() {
    setAuth(false)
    navigate("/login")
  }

  return (
    <div className="min-h-svh bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
          <h1 className="text-lg font-semibold tracking-tight">Blog CMS</h1>
          <div className="flex items-center gap-2">
            <Button onClick={() => navigate("/create-post")}>
              + New Post
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Post list */}
      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-8">
        <p className="text-sm text-muted-foreground">{posts.length} posts</p>
        {posts.map((post) => (
          <Card
            key={post.slug}
            className="cursor-pointer transition-shadow hover:shadow-md"
            onClick={() => navigate(`/posts/${post.slug}`)}
          >
            <CardHeader>
              <CardTitle className="text-base">{post.title}</CardTitle>
              <CardDescription>
                By {post.author} · {post.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(`/posts/${post.slug}`)
                }}
              >
                Read more →
              </Button>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  )
}

export default Posts
