import { SITE } from "@/data/site";

export function generateVCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${SITE.founder}`,
    `N:Khandekar;Gaurav;;;`,
    `ORG:${SITE.brand}`,
    `TITLE:${SITE.role}`,
    `EMAIL;TYPE=INTERNET,WORK:${SITE.email}`,
    SITE.phoneRaw ? `TEL;TYPE=CELL:${SITE.phoneRaw}` : "",
    `URL:${SITE.websiteUrl}`,
    `ADR;TYPE=WORK:;;Seattle;WA;;USA`,
    `NOTE:Independent Software & AI Engineering Studio — Custom Web Apps, AI Co-Pilots, POS & AWS Cloud.`,
    "END:VCARD",
  ].filter(Boolean);

  return lines.join("\r\n");
}

export function downloadVCard(): void {
  const vcard = generateVCard();
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Gaurav-Khandekar-GKLABS.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
