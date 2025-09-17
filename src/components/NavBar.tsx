import { ModeToggle } from "./ModeToggle";
import { Button } from "./ui/button";

export const NavBar = () => {
  return (
    <nav className="w-full border-b bg-background/25 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <div className="text-lg font-bold">Astro Shadcn</div>
        <ul className="flex items-center gap-4">
          <li>
            <a href="/" className="hover:underline text-foreground">
              Home
            </a>
          </li>
          <li>
            <a href="/markdown-page" className="hover:underline">
              Markdown
            </a>
          </li>
          <li>
            <a href="/planes" className="hover:underline">
              Planes
            </a>
          </li>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <a href="/login">Login</a>
            </Button>
            <Button asChild size="sm">
              <a href="/register">Sign Up</a>
            </Button>
            <ModeToggle />
          </div>
        </ul>
      </div>
    </nav>
  );
};
