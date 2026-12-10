import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Pilha de modais abertos: só o modal do topo trata Tab e Esc. Sem isso,
// um modal aninhado (ex.: editor da ficha → seletor de exercício) faria o
// Esc fechar os dois de uma vez e o Tab fugir do modal interno.
const openTrapStack: HTMLElement[] = [];

function isTopmost(container: HTMLElement): boolean {
  return openTrapStack.length > 0 && openTrapStack[openTrapStack.length - 1] === container;
}

/**
 * CP18 — Acessibilidade dos modais.
 *
 * - Prende o foco dentro do modal enquanto ele está aberto (Tab/Shift+Tab
 *   circulam entre os elementos focáveis do modal, sem escapar para a
 *   página atrás dele).
 * - Fecha com Esc (quando `onClose` é informado).
 * - Devolve o foco ao elemento que o tinha quando o modal foi aberto.
 *
 * Uso: `const trapRef = useFocusTrap<HTMLDivElement>(onClose);` e
 * `<div ref={trapRef} ...>` no painel do modal. Se o modal não tiver
 * elemento focável, o painel recebe tabIndex={-1} e o foco. Para modais
 * que retornam `null` quando fechados, passe o estado de abertura como
 * segundo argumento: `useFocusTrap(onClose, isOpen)`.
 */
export function useFocusTrap<T extends HTMLElement>(
  onClose?: () => void,
  active = true
): React.RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    openTrapStack.push(container);

    const getFocusable = (): HTMLElement[] =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
      );

    // Foca o primeiro elemento focável (ou o painel, se não houver nenhum).
    const focusables = getFocusable();
    if (focusables.length > 0) {
      focusables[0].focus();
    } else {
      container.setAttribute('tabindex', '-1');
      container.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isTopmost(container)) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      const index = openTrapStack.indexOf(container);
      if (index >= 0) openTrapStack.splice(index, 1);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [active]);

  return ref;
}
