// Idioma da interface: português é o padrão; o inglês traduz o texto da tela
// (dicionário exato + frases com número/nome no meio) sem tocar no conteúdo
// da pessoa nem quebrar texto sem tradução.
import test from "node:test";
import assert from "node:assert/strict";
import { idiomaAtual, localeAtual, traduzir } from "../src/idioma.ts";
import { pontuacaoLocal } from "../src/voxix/pontuacao.ts";

test("português é o padrão (sem escolha guardada nem ?lang=)", () => {
  assert.equal(idiomaAtual(), "pt");
  assert.equal(localeAtual(), "pt-BR");
  assert.equal(traduzir("pt", "Ajustes"), "Ajustes");
});

test("inglês traduz telas, ajustes, personalização e erros", () => {
  assert.equal(traduzir("en", "Ajustes"), "Settings");
  assert.equal(traduzir("en", "Biblioteca"), "Library");
  assert.equal(traduzir("en", "Personalizar"), "Customize");
  assert.equal(traduzir("en", "Libere o microfone para ditar."), "Allow the microphone to dictate.");
  assert.equal(traduzir("en", "Idioma"), "Language");
});

test("frases com número/nome no meio acompanham o inglês", () => {
  assert.equal(traduzir("en", "Biblioteca atualizada: 42 jogos"), "Library updated: 42 games");
  assert.equal(traduzir("en", "Abrindo Contra."), "Opening Contra.");
  assert.equal(traduzir("en", "Versão nova disponível: 1.9. Toque em Baixar."), "New version available: 1.9. Tap Download.");
  assert.equal(traduzir("en", "Membros (7)"), "Members (7)");
});

test("texto sem tradução fica como está (nunca quebra a tela)", () => {
  assert.equal(traduzir("en", "Contra (USA)"), "Contra (USA)");
  assert.equal(traduzir("en", "Super Mario World"), "Super Mario World");
});

test("pontuação do ditado acompanha o idioma", () => {
  assert.equal(pontuacaoLocal("você vai hoje"), "Você vai hoje?");
  assert.equal(pontuacaoLocal("are you coming today", "en"), "Are you coming today?");
  assert.equal(pontuacaoLocal("see you at home", "en"), "See you at home.");
});
