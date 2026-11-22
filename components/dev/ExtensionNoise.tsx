import Script from 'next/script';

/**
 * Development only: keeps errors thrown by browser extensions out of the
 * Next.js error overlay and the dev-server terminal.
 *
 * Wallet extensions such as MetaMask inject a script into every page and
 * log or throw when they cannot reach their wallet ("Failed to connect to
 * MetaMask"). None of that is this site's code, but in development Next.js
 * catches every error on the page and every console.error, shows them in
 * its overlay and forwards them to the terminal as "[browser]" lines.
 *
 * This runs before any Next.js code (beforeInteractive) and drops only
 * errors whose stack or source is a chrome-/moz-/safari-web-extension URL:
 *  - uncaught errors and unhandled promise rejections, stopped in the
 *    capture phase before the overlay's own listeners see them;
 *  - console.error calls carrying such an error. console.error is held as
 *    an accessor, so when Next.js (or anything else) installs its own
 *    console.error later, the filter stays in front of it rather than
 *    being wrapped by it.
 * Errors from the site itself are untouched. Nothing ships in production.
 */
const GUARD = `(function () {
  var EXT = /(chrome|moz|safari-web)-extension:\\/\\//;
  function fromExtension(x) {
    try {
      if (!x) return false;
      if (typeof x === 'string') return false;
      return EXT.test(String(x.stack || '') + ' ' + String(x.filename || ''));
    } catch (e) {
      return false;
    }
  }
  window.addEventListener('unhandledrejection', function (e) {
    if (fromExtension(e.reason)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  window.addEventListener('error', function (e) {
    if (EXT.test(e.filename || '') || fromExtension(e.error)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  var native = console.error;
  var inner = native;
  var busy = false;
  function filtered() {
    // a wrapper installed later usually calls the console.error it found,
    // which is this function: on that re-entry, go straight to the original
    if (busy) return native.apply(console, arguments);
    for (var i = 0; i < arguments.length; i++) if (fromExtension(arguments[i])) return;
    busy = true;
    try { return inner.apply(console, arguments); } finally { busy = false; }
  }
  try {
    Object.defineProperty(console, 'error', {
      configurable: true,
      get: function () { return filtered; },
      set: function (fn) { if (fn !== filtered) inner = fn; },
    });
  } catch (e) {
    console.error = filtered;
  }
})();`;

export default function ExtensionNoise() {
  if (process.env.NODE_ENV !== 'development') return null;
  return (
    // This rule predates the App Router. Its docs (next/dist/docs, Script) put
    // beforeInteractive scripts in the root layout, which is where this renders.
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script id="extension-noise" strategy="beforeInteractive">
      {GUARD}
    </Script>
  );
}
