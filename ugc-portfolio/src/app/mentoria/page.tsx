import type { Metadata } from "next";
import { OptionNoite } from "@/components/mentoria/OptionNoite";

export const metadata: Metadata = {
  title: "Mentoria 1:1 | Rafa Nunes",
  description:
    "Mentoria individual para creators de UGC e influência com a Rafa Nunes. 4 encontros e 60 dias de acompanhamento no WhatsApp. Só 2 vagas por mês.",
  alternates: { canonical: "/mentoria" },
};

// Página da mentoria (visual "Premium noite"). Os textos ficam em src/lib/data/mentoria.ts.
export default function MentoriaPage() {
  return <OptionNoite />;
}
