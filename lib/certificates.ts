/** Caminho público com nome de arquivo codificado (espaços, acentos, aspas). */
export function certificatePublicUrl(fileName: string) {
  return `/certificados/${encodeURIComponent(fileName)}`;
}

export function isCertificatePdf(fileName: string) {
  return fileName.toLowerCase().endsWith(".pdf");
}

/** Ordem alfabética de arquivo; títulos legíveis para UI. */
export const certificates = [
  { file: "Super_modulo_ Banco de Dados_09740800475_2246.jpg.jpeg", title: "Supermódulo — Banco de dados" },
  { file: "Super_modulo_Facebook ADS (Avançado)_09740800475_9794.jpg.jpeg", title: "Supermódulo — Facebook Ads (avançado)" },
  { file: "Super_modulo_Power BI_09740800475_1850.jpg.jpeg", title: "Supermódulo — Power BI" },
  { file: "accenture.png", title: "Accenture" },
  { file: "certificado ads tascom.jpeg", title: "Google Ads (Tascom)" },
  { file: "certificado agil de scrum.jpeg", title: "Agilidade e Scrum" },
  { file: "certificado d'bug.pdf", title: "D'Bug" },
  { file: "certificado esus.pdf", title: "e-SUS" },
  { file: "certificado fast.pdf", title: "FAST" },
  { file: "certificado gamer em python.jpeg", title: "Python — jogos" },
  { file: "certificado interoperabilidade.pdf", title: "Interoperabilidade" },
  { file: "certificado top100.jpeg", title: "Top 100" },
  { file: "fast cesar.pdf", title: "FAST — CESAR" },
  { file: "gestao agil.pdf", title: "Gestão ágil" },
  { file: "output_Super_modulo_API Python _09740800475_2541.jpg", title: "Supermódulo — API Python" },
  { file: "teste e qa.pdf", title: "Testes e QA" },
] as const;
