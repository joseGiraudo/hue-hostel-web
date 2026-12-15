// Analytics: capa fina y agnóstica del proveedor (docs/plan.md, paso 15).
//
// Todavía no se eligió proveedor (se inyecta su script en el deploy, paso 20).
// Mientras tanto `trackEvent()` deja el evento listo de tres formas, sin acoplar
// el resto del código a ninguna herramienta:
//   1. Dispara un CustomEvent `analytics:track` en window, para que un adaptador
//      del proveedor lo escuche sin tocar este archivo.
//   2. Reenvía a los globales habituales (plausible / gtag) si ya están cargados.
//   3. En desarrollo lo loguea para poder verificarlo.
//
// Regla de diseño: nunca enviar datos personales (nombre, comentario). Solo
// idioma y tipo de habitación.

// Eventos y sus propiedades permitidas. Sumar nuevos eventos aquí los hace
// type-safe en todos los llamadores.
export interface EventProps {
  consulta_whatsapp: { lang: string; room: string };
  click_whatsapp: { lang: string };
}

export type EventName = keyof EventProps;

interface AnalyticsWindow extends Window {
  plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
  gtag?: (command: 'event', name: string, params?: Record<string, unknown>) => void;
}

export function trackEvent<K extends EventName>(name: K, props: EventProps[K]): void {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(new CustomEvent('analytics:track', { detail: { name, props } }));

  const w = window as AnalyticsWindow;
  if (typeof w.plausible === 'function') {
    w.plausible(name, { props });
  } else if (typeof w.gtag === 'function') {
    w.gtag('event', name, props);
  }

  if (import.meta.env.DEV) {
    console.debug('[analytics]', name, props);
  }
}
