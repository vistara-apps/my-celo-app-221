'use client';
import { ThemeProvider } from '../components/ThemeProvider';

export default function ThemePreview() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-8">
      <div className="theme-default p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Default Theme</h2>
        <p className="text-fg">This is the default theme with a dark blue background, light text, and teal accents.</p>
      </div>
      <div className="theme-celo p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">CELO Theme</h2>
        <p className="text-fg">This is the CELO theme with a black background, white text, and yellow accents.</p>
      </div>
    </div>
  );
}
