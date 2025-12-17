import type { Metadata } from "next";
/**Type-only import (TypeScript).
 *  Metadata is the Next type describing the metadata object (title, description, open graph, etc.). import type ensures this import is erased at runtime. */
import { Toaster } from "react-hot-toast";
/**Imports the toast UI component used to show ephemeral notifications 
 * to the user (success/error messages). react-hot-toast provides a <Toaster /> component 
 * you place once (often in a root layout) so any part of the app can call toast() 
 * it imports pop up notifications like registration failed or success*/

// Correct way to import global CSS
import './globals.css';

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "Track income and expenses easily",
};
/**This sets your site’s tab title and meta description (what shows in Google search).
✅ Example:
When you open the site, browser tab will show → “Expense Tracker”. */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /**This defines your main layout component.
{ children } is a special prop that means:
“Show whatever page is currently active here.”
So when you go to /register or /login, that page will appear inside {children} */
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
        <Toaster position="top-right" />
        {/* add the small pop-up message area at the top-right corner */}
      </body>
    </html>
  );
}
