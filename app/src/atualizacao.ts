// Atualização do RoyalHub: pergunta ao servidor da Mayvis AI qual é a versão mais nova e compara com a que está instalada.
import { validarVersao, type InfoVersao, type RegrasVersao } from "./vetorial-kit/versao.ts";
export type { InfoVersao };
export { haNovaVersao, precisaConferir } from "./vetorial-kit/versao.ts";

/** Número do build (run do CI) gravado no app na hora de compilar. 0 = desenvolvimento/demonstração. */
export const BUILD: number = (() => {
  const bruto = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_BUILD;
  const n = Number(bruto);
  return Number.isInteger(n) && n > 0 ? n : 0;
})();

/**
 * Endereço de atualização permitido: só a publicação deste app no GitHub, nunca outro repositório (regra comum do vetorial-kit).
 * Aceita o nome antigo e o novo do repositório e do arquivo durante a transição da renomeação
 * (Vortex → RoyalHub); quando a transição fechar, tirar os nomes antigos daqui.
 */
const REGRAS: RegrasVersao = { repos: ["royalhub", "Vortex"], arquivos: ["RoyalHub.apk", "Vortex.apk", "RoyalHubSetup.exe", "VortexSetup.exe"] };
export const urlDeAtualizacaoPermitida = (url: unknown): boolean =>
  typeof url === "string" && validarVersao({ numero: 1, sha256: "0".repeat(64), url }, REGRAS) !== null;

/** Valida o que veio do servidor antes de usar: endereço deste repositório e SHA-256 obrigatório. */
export const versaoValida = (v: unknown): InfoVersao | null => validarVersao(v, REGRAS);

const REPOSITORIO = "tonysantquees95-code/royalhub";

/** Plano B: pergunta direto ao GitHub (o repositório do RoyalHub é público), caso o servidor da Mayvis AI não responda. */
export async function versaoDoGithub(app: "vortex-android" | "vortex-windows"): Promise<InfoVersao | null> {
  const r = await fetch(`https://api.github.com/repos/${REPOSITORIO}/releases/latest`, { cache: "no-store", headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) return null;
  const o = (await r.json()) as { tag_name?: string; body?: string; assets?: { name?: string; size?: number; digest?: string; browser_download_url?: string }[] };
  const m = /^v?1\.(\d+)$/.exec(o.tag_name ?? "");
  const arq = (o.assets ?? []).find((a) => (app === "vortex-android" ? /^(?:RoyalHub|Vortex)\.apk$/i.test(a.name ?? "") : /^(?:RoyalHub|Vortex)Setup\.exe$/i.test(a.name ?? "")));
  if (!m || !arq) return null;
  const dig = String(arq.digest ?? "");
  return versaoValida({ numero: Number(m[1]), tag: o.tag_name, notas: o.body, tamanho: arq.size, sha256: dig.toLowerCase().startsWith("sha256:") ? dig.slice(7) : "", url: arq.browser_download_url });
}

export async function procurarVersao(servidor: string, app: "vortex-android" | "vortex-windows"): Promise<InfoVersao | null> {
  try {
    const r = await fetch(`${servidor}/atualizacao?app=${app}`, { cache: "no-store" });
    if (r.ok) { const v = versaoValida(await r.json()); if (v) return v; }
  } catch { /* cai para o GitHub */ }
  try {
    const v = await versaoDoGithub(app);
    if (v) return v;
  } catch { /* sem internet */ }
  throw new Error("Não consegui consultar as atualizações agora. Confira a internet e tente de novo.");
}

export const SERVIDOR_VENUS = "https://venus-servidor.tonysantquees95.workers.dev";
