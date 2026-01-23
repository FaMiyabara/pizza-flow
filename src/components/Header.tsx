// Header.tsx
// This component represents the top navigation/header of the app.
// It will later contain logo, navigation and user actions (login, points).

export default function Header() {
  return (
    <header className="bw-full border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <h1 className="text-xl font-semibold tracking-tight">
          Ember Oven
        </h1>
        {/* Placeholder for future actions (login, cart, points) */}
        <div className="text-sm text-neutral-500">
          Sign in
        </div>
      </div>
    </header>
  );
}