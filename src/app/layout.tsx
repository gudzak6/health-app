import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { RecordsProvider } from "@/lib/records-context";
import { Toast } from "@/components/toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Metrica — Your health records, in one place",
  description:
    "All your health records, in one place, owned by you. Keep records from doctors, labs, and health clinics together.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">
        <RecordsProvider>
          {children}
          <Toast />
        </RecordsProvider>
      </body>
    </html>
  );
}
