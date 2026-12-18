/** Tool keys used by experience entries, mapped to a label and an icon key. */
export const toolMap: Record<string, { label: string; icon: string }> = {
  python: { label: "Python", icon: "si:python" },
  azure: { label: "Azure", icon: "lucide:Cloud" },
  claude: { label: "Claude Code", icon: "si:claude" },
  llm: { label: "LLM features", icon: "lucide:MessageSquareText" },
  fastapi: { label: "FastAPI", icon: "si:fastapi" },
  apachespark: { label: "Apache Spark SQL", icon: "si:apachespark" },
  fido2: { label: "FIDO2 / WebAuthn", icon: "lucide:Fingerprint" },
  labview: { label: "LabVIEW", icon: "lucide:Radio" },
};
