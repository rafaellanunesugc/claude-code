import type { Metadata } from "next";
import { ConsultoriaPage } from "@/components/consultoria/ConsultoriaPage";

export const metadata: Metadata = {
  title: "Consultoria de conteúdo para profissionais | Rafa Nunes",
  description:
    "Consultoria individual pra psicólogas, nutricionistas, advogadas, médicas, dentistas e empresárias que querem atrair clientes com conteúdo e conexão.",
  alternates: { canonical: "/consultoria" },
};

// Os textos ficam em src/lib/data/consultoria.ts.
export default function Page() {
  return <ConsultoriaPage />;
}
