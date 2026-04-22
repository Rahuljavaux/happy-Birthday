import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div className="glass-rose max-w-lg rounded-[2rem] p-10 shadow-petal">
        <p className="mb-3 font-handwritten text-3xl" style={{ color: "hsl(var(--rose-deep))" }}>
          This page slipped away
        </p>
        <h1 className="mb-4 font-serif-elegant text-5xl font-medium italic">404</h1>
        <p className="mb-4 text-lg text-muted-foreground">
          We could not find <span className="font-medium text-foreground">{location.pathname}</span>.
        </p>
        <a href="/" className="inline-flex rounded-full bg-gradient-rose px-6 py-3 text-sm font-semibold text-white shadow-rose transition-transform duration-300 hover:scale-[1.02]">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
