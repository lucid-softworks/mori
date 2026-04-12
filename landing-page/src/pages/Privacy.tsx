import { Link } from "react-router";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-bg px-6 py-20">
      <div className="max-w-xl mx-auto">
        <Link
          to="/"
          className="text-[11px] tracking-[2px] text-text-dim hover:text-text-muted transition-colors"
        >
          &larr; back
        </Link>

        <h1 className="text-[28px] font-light tracking-[4px] lowercase text-text-primary mt-12 mb-2">
          privacy policy
        </h1>
        <p className="text-[11px] tracking-wider text-text-faint mb-12">
          last updated: april 2026
        </p>

        <div className="space-y-8 text-[14px] leading-relaxed text-text-muted">
          <p>
            Mori stores your birth date locally on your device. This data is used
            solely to calculate and display your life visualization. It is also
            shared with the Mori home screen widget via on-device app group storage.
          </p>

          <div>
            <h2 className="text-[13px] tracking-[2px] text-text-dim lowercase mb-4">
              what we don't do
            </h2>
            <ul className="space-y-2 text-text-muted">
              <li>We do not collect, transmit, or store any personal data on external servers</li>
              <li>We do not use analytics, tracking, or advertising SDKs</li>
              <li>We do not require an account or login</li>
              <li>We do not access your contacts, location, camera, or any other device features</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] tracking-[2px] text-text-dim lowercase mb-4">
              data storage
            </h2>
            <p>
              Your birth date is stored in your device's local storage (AsyncStorage)
              and in shared app group storage (UserDefaults) for the widget.
              Uninstalling the app removes all stored data.
            </p>
          </div>

          <div>
            <h2 className="text-[13px] tracking-[2px] text-text-dim lowercase mb-4">
              contact
            </h2>
            <p>
              If you have questions, contact{" "}
              <a
                href="mailto:support@lucidsoft.works"
                className="text-text-primary hover:underline"
              >
                support@lucidsoft.works
              </a>
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-[11px] tracking-wider text-text-faint">
            &copy; {new Date().getFullYear()} lucid softworks
          </p>
        </div>
      </div>
    </div>
  );
}
