/* Fenraven Studio: Google Analytics consent defaults. Load in <head> before gtag.js.
   Cookies wait for consent in Europe and the UK; elsewhere they are on until the visitor declines. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
var GA_CHOICE = null;
try { GA_CHOICE = localStorage.getItem('fen-analytics'); } catch (e) {}
gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] });
if (GA_CHOICE) gtag('consent', 'update', { analytics_storage: GA_CHOICE === 'yes' ? 'granted' : 'denied' });
gtag('js', new Date());
gtag('config', 'G-F44F0BBJ8K');
function track(name, params) { try { gtag('event', name, params || {}); } catch (e) {} }
