import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OptionEditorial } from "@/components/mentoria/OptionEditorial";
import { OptionNoite } from "@/components/mentoria/OptionNoite";
import { OptionPop } from "@/components/mentoria/OptionPop";

// Prévias das 3 opções de layout da mentoria (/mentoria/opcoes/1, 2 e 3).
// Fora do Google. Quando a Rafa escolher, a opção vira a /mentoria e esta pasta sai.
export const metadata: Metadata = { title: "Mentoria · opções de layout", robots: { index: false, follow: false } };

const OPTIONS = { "1": OptionEditorial, "2": OptionNoite, "3": OptionPop } as const;

export function generateStaticParams() {
  return Object.keys(OPTIONS).map((n) => ({ n }));
}

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const Option = OPTIONS[n as keyof typeof OPTIONS];
  if (!Option) notFound();
  return <Option />;
}
