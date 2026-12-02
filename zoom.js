/* Shared zoom. The shell (index.html) owns the zoom level and pushes it to
   the content iframe with postMessage (works even under file://, where the
   iframe counts as a different origin). Each page also listens for it. */
(function () {
    const KEY = 'ds-zoom';
    function get() { try { return parseFloat(localStorage.getItem(KEY)) || 1; } catch (e) { return 1; } }
    function apply(z) { document.documentElement.style.setProperty('--zoom', z); }
    window.dsZoom = {
        get, apply,
        set(z) { z = Math.min(1.8, Math.max(0.7, Math.round(z * 10) / 10)); try { localStorage.setItem(KEY, z); } catch (e) {} apply(z); return z; },
        step(d) { return window.dsZoom.set(get() + d); }
    };
    apply(get());
    /* content pages: accept zoom from the shell */
    window.addEventListener('message', e => {
        if (e.data && typeof e.data.dsZoom === 'number') apply(e.data.dsZoom);
    });
    /* content pages inside the shell: ask the shell for the current zoom */
    if (window.parent !== window) { try { window.parent.postMessage({ dsZoomRequest: true }, '*'); } catch (e) {} }
})();
