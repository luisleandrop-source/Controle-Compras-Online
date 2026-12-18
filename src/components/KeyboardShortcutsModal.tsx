import React from "react";
import { Download, FileText, Keyboard, X } from "lucide-react";
import { APP_VERSION } from "../types";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutItem {
  keys: string[];
  label: string;
  note?: string;
}

interface ShortcutGroup {
  title: string;
  items: ShortcutItem[];
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    title: "Lançamento de Compras",
    items: [
      {
        keys: ["Alt", "N"],
        label: "Nova entrada (Lançamento rápido)",
        note: "Também disponível com N fora de campos ou Ctrl + N no modo aplicativo"
      },
      {
        keys: ["Ctrl", "Enter"],
        label: "Salvar / Lançar formulário ativo",
        note: "Funciona em Nova Compra, Lançamento Rápido, Cópia e Itens"
      },
      {
        keys: ["Alt", "O"],
        label: "Importar nota fiscal (OCR)"
      }
    ]
  },
  {
    title: "Planilha e Ficha do Pedido",
    items: [
      {
        keys: ["/"],
        label: "Buscar lançamento",
        note: "Ou Alt + F de qualquer aba"
      },
      {
        keys: ["Alt", "D"],
        label: "Copiar / Repetir pedido aberto",
        note: "Ou D com a ficha aberta"
      },
      {
        keys: ["Alt", "I"],
        label: "Adicionar item na ficha aberta"
      },
      {
        keys: ["Alt", "Enter"],
        label: "Concluir ou reabrir lançamento aberto"
      }
    ]
  },
  {
    title: "Navegação e Janelas",
    items: [
      { keys: ["Alt", "1"], label: "Ir para Painel Geral" },
      { keys: ["Alt", "2"], label: "Ir para Lançamentos (Planilha)" },
      { keys: ["Alt", "3"], label: "Ir para Nova Compra (Página completa)" },
      { keys: ["Alt", "4"], label: "Ir para Plano de Contas" },
      { keys: ["Esc"], label: "Fechar janela, menu ou voltar à planilha" },
      { keys: ["?"], label: "Abrir ou fechar este guia de atalhos" }
    ]
  }
];

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const triggerBlobDownload = (content: string, mimeType: string, filename: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export default function KeyboardShortcutsModal({
  isOpen,
  onClose
}: KeyboardShortcutsModalProps) {
  if (!isOpen) return null;

  const handleDownloadHtmlGuide = () => {
    const groupsHtml = SHORTCUT_GROUPS.map((group) => {
      const rowsHtml = group.items
        .map((item) => {
          const keysHtml = item.keys
            .map((k) => `<kbd>${escapeHtml(k)}</kbd>`)
            .join(`<span class="plus">+</span>`);
          const noteHtml = item.note
            ? `<div class="note">${escapeHtml(item.note)}</div>`
            : "";
          return `
            <div class="row">
              <div class="desc">
                <div class="label">${escapeHtml(item.label)}</div>
                ${noteHtml}
              </div>
              <div class="keys">${keysHtml}</div>
            </div>`;
        })
        .join("");

      return `
        <section class="group">
          <h2>${escapeHtml(group.title)}</h2>
          <div class="card">${rowsHtml}</div>
        </section>`;
    }).join("");

    const htmlDoc = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopControl — Guia Rápido de Atalhos (v${escapeHtml(APP_VERSION)})</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f8fafc;
      color: #0f172a;
      padding: 32px 20px;
      line-height: 1.45;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 28px 32px;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 16px;
      margin-bottom: 22px;
    }
    h1 { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .subtitle { font-size: 13px; color: #64748b; margin-top: 4px; }
    .meta { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: #64748b; white-space: nowrap; }
    .group { margin-bottom: 20px; }
    h2 {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #64748b;
      margin-bottom: 8px;
    }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      overflow: hidden;
    }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding: 10px 14px;
      border-bottom: 1px solid #f1f5f9;
    }
    .row:last-child { border-bottom: none; }
    .label { font-size: 13px; font-weight: 600; color: #0f172a; }
    .note { font-size: 11px; color: #64748b; margin-top: 2px; }
    .keys { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
    kbd {
      display: inline-block;
      padding: 3px 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 700;
      color: #334155;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
    }
    .plus { font-size: 11px; color: #94a3b8; }
    .tip {
      margin-top: 18px;
      padding: 12px 14px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      font-size: 12px;
      color: #475569;
    }
    .actions {
      margin-top: 16px;
      display: flex;
      justify-content: flex-end;
    }
    .print-btn {
      background: #4f46e5;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .sheet { border: none; padding: 0; max-width: 100%; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <main class="sheet">
    <header>
      <div>
        <h1>ShopControl · Guia de Atalhos de Teclado</h1>
        <p class="subtitle">Referência rápida para lançamentos, pedidos e navegação</p>
      </div>
      <div class="meta">v${escapeHtml(APP_VERSION)}</div>
    </header>
    ${groupsHtml}
    <div class="tip">
      <strong>Fluxo rápido em sequência:</strong> Pressione <strong>Alt + N</strong> (ou <strong>N</strong>), preencha o pedido e aperte <strong>Ctrl + Enter</strong> para salvar — o cursor retorna automaticamente ao primeiro campo para o próximo lançamento. Em navegadores comuns, <strong>Ctrl + N</strong> é reservado para nova janela; use <strong>Alt + N</strong> ou <strong>N</strong> sem conflitos.
    </div>
    <div class="actions">
      <button class="print-btn" onclick="window.print()">Imprimir / Salvar PDF</button>
    </div>
  </main>
</body>
</html>`;

    triggerBlobDownload(
      htmlDoc,
      "text/html;charset=utf-8",
      "ShopControl_Guia_de_Atalhos.html"
    );
  };

  const handleDownloadTxtGuide = () => {
    const lines: string[] = [
      `SHOPCONTROL (v${APP_VERSION}) - GUIA DE ATALHOS DE TECLADO`,
      "================================================================",
      ""
    ];

    SHORTCUT_GROUPS.forEach((group) => {
      lines.push(group.title.toUpperCase());
      lines.push("----------------------------------------------------------------");
      group.items.forEach((item) => {
        const combo = item.keys.join(" + ").padEnd(16, " ");
        lines.push(`${combo} ${item.label}`);
        if (item.note) {
          lines.push(`${"".padEnd(16, " ")} (${item.note})`);
        }
      });
      lines.push("");
    });

    lines.push("DICA DE LANCAMENTO EM SEQUENCIA:");
    lines.push(
      "Pressione Alt + N (ou N), preencha os dados e aperte Ctrl + Enter para salvar."
    );
    lines.push(
      "Nota: Navegadores comuns reservam Ctrl + N para nova janela; use Alt + N ou N."
    );

    triggerBlobDownload(
      lines.join("\n"),
      "text/plain;charset=utf-8",
      "ShopControl_Guia_de_Atalhos.txt"
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 md:p-7 max-w-2xl w-full shadow-xl border border-slate-200/80 text-xs space-y-5 my-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-lg text-slate-900">
                Atalhos de Teclado
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Comandos rápidos para agilizar lançamentos e navegação
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            title="Fechar (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.title} className="space-y-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {group.title}
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl bg-white">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-900">
                        {item.label}
                      </p>
                      {item.note && (
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {item.note}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {item.keys.map((key, idx) => (
                        <React.Fragment key={key}>
                          {idx > 0 && (
                            <span className="text-slate-400 text-[10px]">+</span>
                          )}
                          <kbd className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-md font-mono text-[11px] font-semibold text-slate-700 shadow-2xs">
                            {key}
                          </kbd>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <p className="text-[11px] text-slate-500">
            Nota: navegadores reservam <span className="font-mono font-semibold text-slate-700">Ctrl + N</span> para nova janela; use <span className="font-mono font-semibold text-slate-700">Alt + N</span> ou <span className="font-mono font-semibold text-slate-700">N</span> com garantia total.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadHtmlGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar Guia (.html / PDF)</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadTxtGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Baixar (.txt)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
