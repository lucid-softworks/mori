import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="py-12 px-6 text-center">
      <a
        href="https://apps.apple.com/app/mori"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mb-8 opacity-80 hover:opacity-100 transition-opacity"
      >
        <img
          src="/app-store-badge.svg"
          alt="Download on the App Store"
          className="h-10"
        />
      </a>
      <div className="flex items-center justify-center gap-6 text-[11px] tracking-wider text-text-dim">
        <Link to="/privacy" className="hover:text-text-muted transition-colors">
          privacy
        </Link>
        <a
          href="mailto:support@lucidsoft.works"
          className="hover:text-text-muted transition-colors"
        >
          contact
        </a>
      </div>
      <p className="mt-4 text-[11px] tracking-wider text-text-faint">
        &copy; {new Date().getFullYear()} lucid softworks
      </p>
    </footer>
  );
}
