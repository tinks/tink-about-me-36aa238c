import { Github, Linkedin, MapPin } from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground">
            Tine Saint-Ghislain
          </h1>
          <p className="flex items-center justify-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="h-3.5 w-3.5" />
            Kastrupgatan 3, 16441 Stockholm
          </p>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a
            href="https://github.com/tinks"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-200"
          >
            <Github className="h-5 w-5" />
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/tine-saint-ghislain-1554b23/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-200"
          >
            <Linkedin className="h-5 w-5" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Index;
