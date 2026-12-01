import { Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./visa.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-vj-serif", axes: ["SOFT", "opsz"], display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-vj-mono", display: "swap" });

export default function VisaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`vj ${serif.variable} ${mono.variable}`}>{children}</div>;
}
