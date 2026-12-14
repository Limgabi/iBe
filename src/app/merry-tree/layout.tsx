import MerryTreeBackground from "@/src/components/merry-tree/background";
import { ThemeProvider } from "@/src/contexts/theme";
import getThemeMetadata from "@/src/utils/get-theme-metadata";
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = getThemeMetadata({
  theme: "merry-tree",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme="merry-tree">
      <div className="flex min-h-screen items-center justify-center bg-[#030303]">
        <main className="relative isolate min-h-screen w-full sm:max-w-97.5 overflow-hidden bg-[linear-gradient(180deg,#FFF9F1_0%,#FDEFE4_55%,#F9E0D5_100%)] text-[#36241C] tracking-[-0.01em]">
          <MerryTreeBackground />
          {children}
        </main>
      </div>
    </ThemeProvider>
  );
}
