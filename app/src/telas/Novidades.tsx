import { useEffect, useRef } from "react";
import { marcarVisto, ultimoId, type Novidade } from "../novidades";
import { BUILD } from "../atualizacao";
import { TelaNovidades } from "../vetorial-kit/react.tsx";

/**
 * "O que há de novo": aparece depois que a pessoa atualiza o app (tela comum do vetorial-kit).
 * A camada (`data-camada`) e o `data-foco` nos botões deixam navegar e fechar com o controle, como no resto do RoyalHub.
 */
export function Novidades({ itens, aoFechar }: { itens: Novidade[]; aoFechar: () => void }) {
  const camada = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const botoes = camada.current?.querySelectorAll<HTMLButtonElement>("button") ?? [];
    botoes.forEach((b) => b.setAttribute("data-foco", ""));
    botoes[botoes.length - 1]?.focus({ preventScroll: true });
  }, []);
  return (
    <div data-camada ref={camada}>
      <TelaNovidades itens={itens} versao={BUILD > 0 ? `RoyalHub 1.${BUILD}` : undefined} aoFechar={() => { marcarVisto(ultimoId()); aoFechar(); }} />
    </div>
  );
}
