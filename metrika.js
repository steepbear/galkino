(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){
        (m[i].a=m[i].a||[]).push(arguments)
    };
    m[i].l=1*new Date();
    for (var j=0; j<document.scripts.length; j++){
        if (document.scripts[j].src===r){
            return;
        }
    }
    k=e.createElement(t),
    a=e.getElementsByTagName(t)[0],
    k.async=1,
    k.src=r,
    a.parentNode.insertBefore(k,a)
})(window,document,'script',
   'https://mc.yandex.ru/metrika/tag.js?id=114728390','ym');

ym(114728390,'init',{
    ssr:true,
    clickmap:true,
    referrer:document.referrer,
    url:location.href,
    accurateTrackBounce:true,
    trackLinks:true
});

// Track clicks on Wildberries links across all site pages.
document.addEventListener('click', function(event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;
    var url;
    try { url = new URL(link.href, location.href); } catch (error) { return; }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
    if (url.hostname !== 'wildberries.ru' && !url.hostname.endsWith('.wildberries.ru')) return;
    if (typeof window.ym === 'function') {
        window.ym(114728390, 'reachGoal', 'wb_click');
    }
}, true);
