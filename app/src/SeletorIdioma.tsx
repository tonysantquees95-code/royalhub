import { useEffect, useState } from "react";
import { assinarIdioma, definirIdioma, idiomaAtual, type Lang } from "./idioma";

/** Idioma atual, redesenhando quem usa quando a pessoa troca no seletor. */
export function useIdioma(): Lang {
  const [lang, setLang] = useState<Lang>(idiomaAtual);
  useEffect(() => assinarIdioma(() => setLang(idiomaAtual())), []);
  return lang;
}

/**
 * Seletor PT | EN discreto, no visual de quem o recebe (cores herdadas).
 * Português é o padrão; a escolha fica guardada neste aparelho.
 */
export function SeletorIdioma() {
  const lang = useIdioma();
  const opcao = (valor: Lang, rotulo: string) => (
    <button
      key={valor}
      data-foco
      type="button"
      aria-pressed={lang === valor}
      onClick={() => definirIdioma(valor)}
      style={{
        padding: "6px 14px",
        borderRadius: 999,
        border: "none",
        background: lang === valor ? "rgba(127,127,127,.35)" : "transparent",
        color: "inherit",
        font: "inherit",
        fontWeight: lang === valor ? 700 : 400,
        cursor: "pointer",
      }}
    >
      {rotulo}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Idioma"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        padding: 3,
        borderRadius: 999,
        border: "1px solid rgba(127,127,127,.45)",
        fontSize: 14,
      }}
    >
      {opcao("pt", "PT")}
      {opcao("en", "EN")}
    </div>
  );
}
