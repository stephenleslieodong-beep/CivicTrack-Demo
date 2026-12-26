/* CivicTrack v15, shared: a link with no address shows as plain text, and a bare "source" word with no address is dropped. */
function fixLinks(root){(root||document).querySelectorAll('a[href=""],a[href="undefined"],a[href="null"],a:not([href])').forEach(a=>{if(a.dataset&&a.dataset.a)return;const t=(a.textContent||'').trim();
  if(/^(source|sources|read more|link|open|📄)$/i.test(t)){const p=a.previousSibling;if(p&&p.nodeType===3)p.textContent=p.textContent.replace(/\s*[·|,]\s*$/,'');a.remove();return}
  const s=document.createElement('span');s.innerHTML=a.innerHTML;a.replaceWith(s)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches&&n.matches('a'))fixLinks(n.parentNode||document);else if(n.querySelector&&n.querySelector('a'))fixLinks(n)}}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>fixLinks());
