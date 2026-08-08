import React, { useState } from 'react';
import { Copy, Check, FileText } from 'lucide-react';
import { PROMPT_TEXT } from './promptData';

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let success = false;

    // Primary method: modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(PROMPT_TEXT);
        success = true;
      } catch (err) {
        console.warn('Clipboard API writeText failed, attempting fallback...', err);
      }
    }

    // Fallback method for iframe environments (e.g., Hotmart Club) where Clipboard API might be restricted
    if (!success) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = PROMPT_TEXT;
        // Ensure textarea is off-screen and non-disruptive
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '-9999px';
        textArea.style.opacity = '0';
        textArea.setAttribute('readonly', '');
        document.body.appendChild(textArea);
        
        textArea.focus();
        textArea.select();
        
        // Execute fallback copy command
        const copiedSuccess = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (copiedSuccess) {
          success = true;
        }
      } catch (fallbackErr) {
        console.error('Fallback copy failed:', fallbackErr);
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div id="app-container" className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col items-center justify-start p-3 sm:p-6 md:p-8 selection:bg-indigo-500 selection:text-white">
      {/* Container with max-width for crisp readability on desktop & mobile */}
      <div id="main-wrapper" className="w-full max-w-4xl flex flex-col gap-4">
        
        {/* Header Bar */}
        <header id="header-bar" className="w-full bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 flex items-center justify-between shadow-lg backdrop-blur-md sticky top-2 z-20">
          <div id="header-title-group" className="flex items-center gap-3">
            <div id="header-icon-box" className="p-2.5 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 id="app-title" className="text-base sm:text-lg font-semibold tracking-tight text-white">
                Visor de Prompt
              </h1>
              <p id="app-subtitle" className="text-xs text-slate-400 hidden sm:block">
                Prompt completo listo para copiar a Hotmart Club
              </p>
            </div>
          </div>

          {/* Primary Copiar Button */}
          <button
            id="btn-copiar"
            onClick={handleCopy}
            className={`cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 active:scale-95 shadow-md ${
              copied
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400/30 hover:shadow-indigo-500/25 shadow-indigo-900/40'
            }`}
            title="Copiar prompt al portapapeles"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                <span>Copiado ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </header>

        {/* Prompt Content Card */}
        <main id="prompt-card" className="w-full bg-slate-900/70 border border-slate-800/80 rounded-xl p-4 sm:p-6 shadow-xl flex flex-col gap-3">
          <div id="prompt-header-info" className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
            <span className="font-mono uppercase tracking-wider text-[11px] text-indigo-400 font-medium">Contenido del Prompt</span>
            <span className="text-slate-500">{PROMPT_TEXT.length.toLocaleString()} caracteres</span>
          </div>

          <div 
            id="prompt-text-container" 
            className="w-full bg-slate-950/90 border border-slate-800/90 rounded-lg p-4 sm:p-6 overflow-y-auto max-h-[calc(100vh-220px)] sm:max-h-[70vh] focus:outline-none"
            tabIndex={0}
          >
            <pre 
              id="prompt-text" 
              className="text-xs sm:text-sm font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed selection:bg-indigo-600 selection:text-white"
            >
              {PROMPT_TEXT}
            </pre>
          </div>
        </main>

        {/* Floating action button on small mobile screens if scrolled down */}
        <div id="mobile-floating-btn" className="fixed bottom-4 right-4 sm:hidden z-30">
          <button
            id="btn-copiar-floating"
            onClick={handleCopy}
            className={`cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold shadow-2xl transition-all duration-200 active:scale-95 ${
              copied
                ? 'bg-emerald-600 text-white border border-emerald-400/40 shadow-emerald-900/50'
                : 'bg-indigo-600 text-white border border-indigo-400/40 shadow-indigo-900/60'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Copiado ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
