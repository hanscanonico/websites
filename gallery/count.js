/* Counts visits with PostHog (kept in the EU). No cookies and nothing stored on your device: PostHog turns your address and browser into an anonymous number
   that changes every day, then throws both away. Only the page is noted, never what you type or make on it. If your browser asks not to be tracked, nothing is sent. */
{
  const { hostname, origin, pathname } = location, home = ['sites.vantage-ledger.com', 'hanscanonico.github.io'].includes(hostname);
  const quiet = !home || navigator.webdriver || navigator.doNotTrack === '1' || navigator.globalPrivacyControl;
  const [before, from] = (() => { try { const u = new URL(document.referrer); return [u.origin + u.pathname, u.hostname]; } catch { return ['$direct', '$direct']; } })(); // without what follows a ?, which may hold something typed
  const about = {
    $current_url: origin + pathname, $host: hostname, $pathname: pathname, $referrer: before, $referring_domain: from,
    $device_type: matchMedia('(pointer: coarse)').matches ? (Math.min(screen.width, screen.height) < 600 ? 'Mobile' : 'Tablet') : 'Desktop', $browser_language: navigator.language, $viewport_width: innerWidth, $viewport_height: innerHeight,
    $raw_user_agent: navigator.userAgent, $cookieless_mode: true, $process_person_profile: false, $device_id: null, $lib: 'count.js',
  };
  window.count = (event, more = {}) => {
    if (quiet) return;
    fetch('https://eu.i.posthog.com/i/v0/e/', { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ api_key: 'phc_yPb6aYFE3N7ngXitudWoKR3er9jUCUQUEJ7T7WRkzveW', event, distinct_id: '$posthog_cookieless', timestamp: new Date().toISOString(), properties: { ...about, ...more } }) }).catch(() => {});
  };
  window.count('$pageview', { title: document.title });
  const began = Date.now(); let left = false;
  addEventListener('pagehide', () => { if (!left) window.count('$pageleave', { $prev_pageview_duration: (Date.now() - began) / 1000 }); left = true; });
}
