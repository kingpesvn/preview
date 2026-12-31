var ve={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>ve[n]);function _(t,n,a="vi"){var s,r,i;return t==null?"":typeof t!="object"?String(t):(i=(r=(s=t[n])!=null?s:t[a])!=null?r:Object.values(t)[0])!=null?i:""}var be={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},C=t=>{var n;return(n=be[t])!=null?n:"en-US"};function ye(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function A(t,n){var s,r;if(n.default)return t.basePrice;let a=(r=(s=t.prices)==null?void 0:s[n.id])!=null?r:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:ye(t.basePrice*n.rate,n.rounding)}var $e=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Q(t,n){let a={style:"currency",currency:n.currency};return $e.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(C(n.lang),a).format(t)}function X(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var L=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,T=(t,n)=>{let a=L(n);return a==null?n:t(a)},q=(t="")=>String(t).replace(/\D/g,"");function F(t,n,a=""){switch(t){case"phone":return`tel:${q(n.phone)}`;case"zalo":return`https://zalo.me/${q(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${q(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var K=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,xe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ee(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let s={};for(let[r,i]of n.searchParams){if(!/^entry\.\d+$/.test(r))continue;let o=i.trim().replace(/^\{|\}$/g,"").toLowerCase();xe.includes(o)&&(s[o]=r)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var J={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ke={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,n=20,a="")=>{var s;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(s=ke[t])!=null?s:""}</svg>`},I=[1,2,3,4,5,6,0],Me=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ae(t,n){let a=t.map(r=>I.indexOf(r)).sort((r,i)=>r-i);return a.every((r,i)=>i===0||r===a[i-1]+1)&&a.length>2?`${n[I[a[0]]]} \u2013 ${n[I[a.at(-1)]]}`:a.map(r=>n[I[r]]).join(", ")}var ne=t=>t.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>Me[a]),opens:n.open,closes:n.close}));function oe(t){var a,s;return(s=(a=new Intl.NumberFormat(C(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:a.value)!=null?s:t.currency}var W=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',re=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,se=(t,n)=>{var a;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((a=t.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},te={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},we=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Se=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&we.test(a.hostname)?a.href:""}catch{return""}},ie=(t,n,a,s="btn btn--line")=>{var o;let r=Se(t);if(!r)return"";let i=typeof n.reviews=="object"&&((o=n.reviews)==null?void 0:o.google)||te[a]||te.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(r)}" target="_blank" rel="noopener">${f("star",16)} ${e(i)}</a></p>`},U={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},le={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ce=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function pe(t,n){var i,o,l;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=t==null?void 0:t.date)!=null?i:"").trim());if(!a)return"";let s=new Date(Date.UTC(+a[1],+a[2]-1,+((o=a[3])!=null?o:1)));if(Number.isNaN(s.getTime()))return"";let r=new Intl.DateTimeFormat((l=le[n])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function De(t,n){var o,l;let a=t.filter(c=>c.rating>=1&&c.rating<=5);if(a.length<2)return"";let s=a.reduce((c,p)=>c+Number(p.rating),0)/a.length,r=(o=U[n])!=null?o:U.en,i=new Intl.NumberFormat((l=le[n])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function de(t,n,a,s){var o;if(!t.length)return"";let r=(o=U[n])!=null?o:U.en,i=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?r.prev:r.next)}">${f("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${De(t,n)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(s).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${ze}`}var ze=`<style>
.rv{--rv-gap:20px}
.rv>.rv-track.rv-track{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:calc((100% - 2 * var(--rv-gap)) / 3);gap:var(--rv-gap);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;padding:2px;margin:-2px}
.rv>.rv-track::-webkit-scrollbar{display:none}
.rv>.rv-track>*{scroll-snap-align:start;min-width:0;margin:0}
.rv>.rv-track>*>figcaption{margin-top:auto}
.rv>.rv-track blockquote{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;line-clamp:4;overflow:hidden}
.rv.rv-x>.rv-track.rv-track{align-items:start}
.rv>.rv-track .rv-open blockquote{-webkit-line-clamp:unset;line-clamp:unset;overflow:visible}
.rv-more{align-self:flex-start;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:13px;font-weight:600;text-decoration:underline;cursor:pointer;opacity:.75}
.rv-date{display:block;margin-top:2px;font-size:12px;font-weight:400;opacity:.65}
.rv-nav{display:flex;justify-content:center;gap:12px;margin-top:22px}
.rv-nav[hidden]{display:none}
.rv-btn{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1.5px solid currentColor;background:transparent;color:inherit;cursor:pointer}
.rv-btn:disabled{opacity:.3;cursor:default}
.rv-sum{display:flex;align-items:center;justify-content:flex-start;gap:8px;margin:-8px 0 24px;font-size:15px}
.h2.center~.rv-sum{justify-content:center}
.rv-sum-star{display:inline-flex;color:#E3A72F}.rv-sum-star svg{fill:currentColor}
@media (max-width:960px){.rv>.rv-track.rv-track{grid-auto-columns:calc((100% - var(--rv-gap)) / 2)}}
@media (max-width:640px){.rv{--rv-gap:14px}.rv>.rv-track.rv-track{grid-auto-columns:86%}}
</style><script>(()=>{for(const rv of document.querySelectorAll('[data-rv]')){if(rv.dataset.ready)continue;rv.dataset.ready=1;const t=rv.querySelector('.rv-track'),nav=rv.querySelector('.rv-nav'),p=rv.querySelector('[data-rv-prev]'),n=rv.querySelector('[data-rv-next]');
const step=()=>{const c=t.children[0];return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||0):t.clientWidth};
const upd=()=>{const max=t.scrollWidth-t.clientWidth-2;nav.hidden=max<=0;p.disabled=t.scrollLeft<=2;n.disabled=t.scrollLeft>=max};
p.onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});n.onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
t.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
for(const c of t.children){const q=c.querySelector('blockquote');if(!q||q.scrollHeight<=q.clientHeight+2)continue;const b=document.createElement('button');b.type='button';b.className='rv-more';b.textContent=rv.dataset.rvMore;b.setAttribute('aria-expanded','false');b.onclick=()=>{const o=c.classList.toggle('rv-open');rv.classList.toggle('rv-x',!!t.querySelector('.rv-open'));b.textContent=o?rv.dataset.rvLess:rv.dataset.rvMore;b.setAttribute('aria-expanded',String(o))};q.after(b)}
upd()}})()<\/script>`;var he=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function ue({site:t,markets:n,url:a,abs:s}){var o;let r=(o=n.find(l=>l.default))!=null?o:n[0],i=n.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${s(`${r.id}/`)}">
${n.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${s(`${l.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(i)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(l=>`<a href="${a(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ne="https://fonts.googleapis.com/css2?family=Bitter:ital,wght@0,600;0,700;1,600&family=Barlow:wght@400;500;600;700&display=swap",me=6,ge=["bass","walleye","musky","panfish","trout"],E=t=>Math.round(t*100)/100;function rt(t,n,a){return!(t>0)||!(n>0)||!(a>0)?0:Math.floor(t*(n/a)**2+1e-9)}function st(t,{ship:n=0,freeOver:a=0,taxPct:s=0}={}){let r=(t!=null?t:[]).reduce((c,p)=>c+(Number(p.qty)||0),0),i=E((t!=null?t:[]).reduce((c,p)=>c+(Number(p.price)||0)*(Number(p.qty)||0),0)),o=r?a&&i>=a?0:n:0,l=E(i*(Number(s)||0)/100);return{items:r,sub:i,ship:o,tax:l,total:E(i+o+l)}}function it({hourly:t=0,half:n=0,full:a=0,deposit:s=0},r,i=1,{halfHours:o=4,fullHours:l=8}={}){var $;let c=Math.max(0,Number(r)||0),p=Math.max(1,Math.round(Number(i)||1));if(!c)return{each:0,rate:"",total:0,deposit:0};let d=[["hourly",c*t]];n&&c<=o&&d.push(["half",n]),a&&c<=l&&d.push(["full",a]);let[u,m]=($=d.filter(([,h])=>h>0).sort((h,v)=>h[1]-v[1])[0])!=null?$:["hourly",0];return{each:E(m),rate:u,total:E(m*p),deposit:E(s*p)}}function Pe(t,n){var a;return((a=t.products)!=null?a:[]).map(s=>{var r;return{...s,variants:((r=s.variants)!=null?r:[]).map(i=>({...i,price:A(i,n)})).filter(i=>i.price!=null)}}).filter(s=>s.variants.length).map(s=>{var r;return{...s,from:Math.min(...s.variants.map(i=>i.price)),species:((r=s.species)!=null?r:[]).filter(i=>ge.includes(i)),out:s.stock==="out"}})}var je=t=>String(t!=null?t:"").split(`
`).map(n=>n.trim()).filter(Boolean);function lt({site:t,catalog:n,i18n:a,template:s,basePath:r="/",siteUrl:i=t.domain}){var m,$,h,v,M,y,w,S;let o=X(r),l=k=>new URL(o(k),i).href,c=n.markets,p=ee(t.orderForm),d=p&&!p.error?p:null,u=[];for(let k of c){let g=k.lang,z=($=(m=a[g])!=null?m:a.en)!=null?$:a.vi,D=x=>_(x,g,"en"),N=Pe(n,k),P=(v=(h=t.orderChannels)==null?void 0:h[k.id])!=null?v:["phone"],j=x=>Number.isInteger(x)?new Intl.NumberFormat(C(g),{style:"currency",currency:k.currency,maximumFractionDigits:0}).format(x):Q(x,k),R=x=>{var V;return x&&(V=A({basePrice:x},k))!=null?V:0},O=(M=t.order)!=null?M:{},B=((y=O.delivery)!=null?y:[]).filter(x=>x==null?void 0:x.id).map(x=>{var V,Z,Y;return{id:x.id,n:D(x.name),p:Number(x.basePrice)&&(V=A(x,k))!=null?V:0,free:x.freeOver?(Y=(Z=x.freePrices)==null?void 0:Z[k.id])!=null?Y:R(x.freeOver):0,live:x.live!==!1}}),b=Number((w=O.taxPct)==null?void 0:w[k.id])||0,H={delivery:B,tax:b},G=(S=k.length)!=null?S:k.country==="US"?"yd":"m",fe={site:t,catalog:n,market:k,markets:c,lang:g,t:z,L:D,url:o,abs:l,channels:P,money:j,conv:R,items:N,template:s,gform:d,ord:H,length:G};u.push({path:`${k.id}/index.html`,html:Ce(fe)})}return u.push({path:"index.html",html:ue({site:t,markets:c,url:o,abs:l})}),u}function Ce(t){var g,z,D,N,P,j,R,O,B;let{site:n,market:a,markets:s,lang:r,t:i,L:o,url:l,abs:c,channels:p,ord:d,items:u,length:m}=t,$=`${n.name} \xB7 ${o(n.tagline)}`,h=(g=n.theme)!=null?g:{},v=["primary","ink","bg","surface","soft","accent"].filter(b=>h[b]).map(b=>`--${b}:${h[b]}`).join(";"),M=(z=s.find(b=>b.default))!=null?z:s[0],y=s.map(b=>({id:b.id,lang:b.lang,country:b.country,currency:b.currency,href:l(`${b.id}/`)})),w=(D=n.contact)!=null?D:{},S=n.heroImage,k=u.map(b=>({id:b.id,n:o(b.name),l:b.live?1:0,o:b.out?1:0,v:b.variants.map(H=>{var G;return[(G=o(H.label))!=null?G:"",H.price]})}));return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e($)}</title>
<meta name="description" content="${e(o(n.intro))}">
<link rel="canonical" href="${c(`${a.id}/`)}">
${s.map(b=>`<link rel="alternate" hreflang="${e(b.lang)}-${e(b.country)}" href="${c(`${b.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${M.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e($)}">
<meta property="og:description" content="${e(o(n.intro))}">
<meta property="og:url" content="${c(`${a.id}/`)}">
${S?`<meta property="og:image" content="${e(c(L(S)))}">`:""}
<meta property="og:site_name" content="${e(n.name)}">
<meta name="theme-color" content="${e((N=h.bg)!=null?N:"#EEF1EA")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ne}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${v}}</style>
${K(Ue(t))}${((P=n.faq)!=null?P:[]).length?K(We(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(y))}' data-copied="${e(i.copied)}" data-wa="${e(q((j=w.whatsapp)!=null?j:""))}" data-email="${e((R=w.email)!=null?R:"")}" data-tz="${e((O=n.timezone)!=null?O:"America/Chicago")}" data-currency="${e(a.currency)}" data-lang="${e(r)}" data-locale="${e(C(r))}" data-length="${e(m)}" data-order='${e(JSON.stringify(d))}'>
<script type="application/json" id="fl-data">${JSON.stringify(k).replace(/</g,"\\u003c")}<\/script>
<a class="skip" href="#main">${e(i.skip)}</a>
${re(i)}
${o(n.announcement)?`<p class="announce">${e(o(n.announcement))}</p>`:""}
${Te(t)}
<main id="main">
${[qe,Ee,Re,Oe,Ve,Ae,Be,He,Ge,Fe,Le].map(b=>b(t)).join(`
`)}
</main>
${Ie(t)}
<nav class="dock" aria-label="${e(i.nav.book)}">
  <a href="${e(F(p[0],w))}" ${W(p[0])}>${f(p[0],20)}<span>${e((B=i.via[p[0]])!=null?B:p[0])}</span></a>
  <a class="primary" href="#order">${f("bag",20)}<span>${e(i.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Te({site:t,market:n,markets:a,t:s,url:r}){var o,l;let i=[["#report",s.nav.report],["#gear",s.nav.gear],["#spool",s.nav.spool],["#order",s.nav.order],...((l=(o=t.rentals)==null?void 0:o.options)!=null?l:[]).length?[["#rent",s.nav.rent]]:[],["#visit",s.nav.contact]];return`<header class="header" data-header>
  <div class="wrap bar">
    <a class="brand" href="${r(`${n.id}/`)}">
      ${t.logo?`<img src="${e(T(r,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${f("drop",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([c,p])=>`<a href="${c}">${e(p)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(s.market.label)}">${f("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(oe(n))}</span></span></summary>
        <ul>${a.map(c=>`<li><a href="${r(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===n.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#order">${e(s.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(s.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${i.map(([c,p])=>`<a href="${c}">${e(p)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function qe({site:t,t:n,L:a,url:s,market:r,lang:i}){var M,y,w,S,k;let o=t.heroImage,l=((M=t.heroSide)!=null?M:[]).filter(Boolean).slice(0,2),c=((y=t.stats)!=null?y:[]).filter(g=>a(g==null?void 0:g.value)),p=(w=t.report)!=null?w:{},d=((S=p.rows)!=null?S:[]).filter(g=>a(g==null?void 0:g.species)&&(!g.only||g.only===r.id)),u=p.date==="auto",m=u||/^\d{4}-\d{2}-\d{2}$/.test((k=p.date)!=null?k:""),$=m&&!u?new Intl.DateTimeFormat(C(i),{timeZone:"UTC",weekday:"long",month:"long",day:"numeric"}).format(new Date(`${p.date}T00:00:00Z`)):"",h=n.report,v=Number.isFinite(Number(p.waterF))&&p.waterF!==""?r.country==="US"?`${Math.round(p.waterF)}\xB0F`:`${Math.round((p.waterF-32)*5/9)}\xB0C`:"";return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${a(t.heroKicker)?`<p class="kicker">${e(a(t.heroKicker))}</p>`:""}
      <h1>${e(a(t.tagline))}</h1>
      <p class="lead">${e(a(t.intro))}</p>
      <div class="actions"><a class="btn btn--accent btn--lg" href="#gear">${f("bag",18)} ${e(n.hero.order)}</a><a class="btn btn--ghost btn--lg" href="#report">${f("drop",18)} ${e(n.hero.report)}</a></div>
    </div>
    ${o?`<div class="mosaic${l.length?"":" is-solo"}">
      <img class="m-main" src="${e(T(s,o))}" alt="" width="1600" height="1000" fetchpriority="high">
      ${l.map(g=>`<img src="${e(T(s,g))}" alt="" width="800" height="600" loading="lazy">`).join("")}
    </div>`:""}
  </div>
  ${d.length&&m?`<div class="wrap"><aside class="board report" id="report" data-board="${e(p.date)}" aria-labelledby="board-title">
    <div class="report-head">
      <p class="board-k" id="board-title">${f("drop",16)} ${e(h.title)} <span data-board-date>${e($)}</span></p>
      <p class="report-meta">${v?`<span>${e(h.water)} <b data-water>${e(v)}</b></span>`:""}${a(p.level)?`<span>${e(h.level)} <b>${e(a(p.level))}</b></span>`:""}</p>
    </div>
    <div class="tbl"><table>
      <thead><tr><th scope="col">${e(h.species)}</th><th scope="col">${e(h.bite)}</th><th scope="col">${e(h.where)}</th><th scope="col">${e(h.lure)}</th></tr></thead>
      <tbody>${d.map(g=>{var z,D,N,P,j;return`<tr data-bite="${e((z=g.bite)!=null?z:"good")}"><th scope="row">${e(a(g.species))}</th><td><span class="bite bite--${e((D=g.bite)!=null?D:"good")}">${e((N=h[g.bite])!=null?N:h.good)}</span></td><td>${e((P=a(g.where))!=null?P:"")}</td><td>${e((j=a(g.lure))!=null?j:"")}</td></tr>`}).join("")}</tbody>
    </table></div>
    ${a(p.note)?`<p class="board-n">${e(a(p.note))}</p>`:""}
  </aside></div>`:""}
  ${c.length?`<div class="wrap"><ul class="stats">${c.slice(0,4).map(g=>`<li><b>${e(a(g.value))}</b><span>${e(a(g.label))}</span></li>`).join("")}</ul></div>`:""}
</section>`}function Ee({items:t,catalog:n,t:a,L:s,url:r,money:i}){var p;if(!t.length)return"";let o=a.gear,l=((p=n.categories)!=null?p:[]).filter(d=>t.some(u=>u.category===d.id)),c=ge.filter(d=>t.some(u=>u.species.includes(d)));return`<section class="section" id="gear" aria-labelledby="fl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="fl-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="chips" role="group" aria-label="${e(o.kicker)}" data-chips>
      <button type="button" class="chip" aria-pressed="true" data-f="">${e(o.all)}</button>
      ${l.map(d=>`<button type="button" class="chip" aria-pressed="false" data-f="cat:${e(d.id)}">${e(s(d.name))}</button>`).join("")}
      ${c.length?`<span class="chips-sep" aria-hidden="true"></span>${c.map(d=>`<button type="button" class="chip chip--cook" aria-pressed="false" data-f="sp:${d}">${e(o.species[d])}</button>`).join("")}`:""}
    </div>
    <ul class="loans flowers" data-cards>${t.map(d=>{var u;return`<li class="loan${d.out?" is-out":""}" id="fl-${e(d.id)}" data-fl="${e(d.id)}" data-cat="${e((u=d.category)!=null?u:"")}" data-sp="${e(d.species.join(" "))}">
      ${d.image?`<div class="loan-img"><img sizes="${J.card}" src="${e(T(r,d.image))}" alt="${e(s(d.name))}" width="800" height="600" loading="lazy">${d.out?`<span class="badge badge--out">${e(o.out)}</span>`:s(d.badge)?`<span class="badge">${e(s(d.badge))}</span>`:""}</div>`:`<div class="loan-img loan-img--none" aria-hidden="true">${f(d.live?"leaf":"box",34)}${d.out?`<span class="badge badge--out">${e(o.out)}</span>`:s(d.badge)?`<span class="badge">${e(s(d.badge))}</span>`:""}</div>`}
      <div class="loan-body">
        <h3>${e(s(d.name))}</h3>
        ${s(d.description)?`<p class="muted">${e(s(d.description))}</p>`:""}
        <p class="tags">${d.live?`<span class="tag tag--hi">${e(o.live)}</span>`:""}${d.species.map(m=>`<span class="tag tag--cook">${e(o.species[m])}</span>`).join("")}</p>
        <dl class="terms">
          ${d.variants.map(m=>`<div><dt>${e(s(m.label)||o.price)}</dt><dd>${e(i(m.price))}${s(d.unit)?` <small>/ ${e(s(d.unit))}</small>`:""}</dd></div>`).join("")}
        </dl>
        ${d.out?`<p class="small muted">${e(o.outText)}</p>`:`<button type="button" class="link" data-add-fl="${e(d.id)}">${f("plus",16)} ${e(o.add)}</button>`}
      </div>
    </li>`}).join("")}</ul>
    <p class="muted empty" data-cards-empty hidden>${e(o.none)}</p>
  </div>
</section>`}function Re({site:t,t:n,L:a,money:s,conv:r,length:i}){var m,$,h,v,M;let o=(m=t.spool)!=null?m:{},l=(($=o.lines)!=null?$:[]).filter(y=>(y==null?void 0:y.id)&&Number(y.diam)>0);if(l.length<2)return"";let c=n.spool,p=(h=c[i])!=null?h:i,d=Number((v=o.capLen)==null?void 0:v[i])||(i==="yd"?120:100),u=r(o.service);return`<section class="section section--tint" id="spool" aria-labelledby="spool-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(c.kicker)}</p><h2 id="spool-title" class="h2">${e(c.title)}</h2><p class="lead">${e(c.text)}</p></div>
    <div class="calc" data-spool data-product="${e((M=o.product)!=null?M:"")}" data-unit="${e(p)}" data-fee="${u}" data-l='${e(JSON.stringify({fits:c.fits,more:c.more,less:c.less,same:c.same}))}'>
      <form class="calc-in" onsubmit="return false">
        <div class="row2">
          <label class="field"><span>${e(c.capLen)} (${e(p)})</span><input name="cap" type="number" min="10" max="2000" step="5" value="${d}" inputmode="numeric"></label>
          <label class="field"><span>${e(c.capLine)}</span><select name="capLine">${l.map(y=>`<option value="${e(y.diam)}"${y.id===o.capLine?" selected":""}>${e(a(y.label))}</option>`).join("")}</select></label>
        </div>
        <label class="field"><span>${e(c.newLine)}</span><select name="newLine">${l.map(y=>{var w;return`<option value="${e(y.diam)}" data-v="${e((w=y.variant)!=null?w:"")}"${y.id===o.newLine?" selected":""}>${e(a(y.label))}</option>`}).join("")}</select></label>
        <p class="small muted">${f("alert",14)} ${e(c.hint)}</p>
      </form>
      <div class="calc-out" aria-live="polite">
        <p class="out-k">${e(c.result)}</p>
        <p class="out-big" data-s-total>\u2014</p>
        <p class="small" data-s-diff></p>
        <p class="hint small">${e(c.note)}</p>
        ${u?`<button type="button" class="btn btn--accent btn--lg btn--full" data-s-add>${f("plus",18)} ${e(c.add.replace("{price}",s(u)))}</button>`:""}
      </div>
    </div>
  </div>
</section>`}function Oe({items:t,t:n,L:a,money:s,ord:r,site:i,conv:o}){var d;if(!t.length)return"";let l=n.order,c=t.filter(u=>!u.out),p=o((d=i.spool)==null?void 0:d.service);return`<section class="section" id="order" aria-labelledby="order-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(l.kicker)}</p><h2 id="order-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p></div>
    <div class="calc" data-order-calc>
      <form class="calc-in" onsubmit="return false">
        <ul class="ol">${c.map(u=>`<li class="ol-row" data-row="${e(u.id)}">
          <span class="ol-n"><b>${e(a(u.name))}</b>${u.live?`<small>${e(n.gear.live)}</small>`:a(u.unit)?`<small>/ ${e(a(u.unit))}</small>`:""}</span>
          ${u.variants.length>1?`<select name="v-${e(u.id)}" aria-label="${e(l.variant)}">${u.variants.map((m,$)=>`<option value="${$}">${e(a(m.label))} \xB7 ${e(s(m.price))}</option>`).join("")}</select>`:`<span class="ol-p">${e(s(u.variants[0].price))}</span>`}
          <span class="qty"><button type="button" data-d="-1" aria-label="\u2212">\u2212</button><input name="q-${e(u.id)}" type="number" min="0" max="99" step="1" value="0" inputmode="numeric" aria-label="${e(a(u.name))}"><button type="button" data-d="1" aria-label="+">+</button></span>
        </li>`).join("")}
        ${p?`<li class="ol-row" data-row="spooling"><span class="ol-n"><b>${e(l.spooling)}</b><small>${e(l.spoolingHint)}</small></span><span class="ol-p">${e(s(p))}</span><span class="qty"><button type="button" data-d="-1" aria-label="\u2212">\u2212</button><input name="q-spooling" type="number" min="0" max="20" step="1" value="0" inputmode="numeric" aria-label="${e(l.spooling)}"><button type="button" data-d="1" aria-label="+">+</button></span></li>`:""}</ul>
        ${r.delivery.length?`<label class="field"><span>${e(l.how)}</span><select name="how" data-o-how>${r.delivery.map(u=>`<option value="${e(u.id)}">${e(u.n)}${u.p?` \xB7 ${e(s(u.p))}`:""}</option>`).join("")}</select></label>`:""}
        <p class="tiers">${r.delivery.filter(u=>u.free).map(u=>`<span class="on">${f("truck",14)} ${e(l.freeOver.replace("{how}",u.n).replace("{price}",s(u.free)))}</span>`).join("")}<span>${e(r.tax?l.taxRule.replace("{pct}",r.tax):l.taxIncl)}</span></p>
      </form>
      <div class="calc-out" aria-live="polite" data-o-out data-fee="${p}" data-l='${e(JSON.stringify({free:l.free,empty:l.empty,live:l.liveShip,spooling:l.spooling}))}'>
        <p class="out-k">${e(l.total)}</p>
        <p class="out-big" data-o-total>\u2014</p>
        <dl class="out">
          <div><dt>${e(l.items)}</dt><dd data-o-items>\u2014</dd></div>
          <div><dt>${e(l.subtotal)}</dt><dd data-o-sub>\u2014</dd></div>
          <div data-o-ship-row hidden><dt>${e(l.ship)}</dt><dd data-o-ship></dd></div>
          ${r.tax?`<div><dt>${e(l.tax.replace("{pct}",r.tax))}</dt><dd data-o-tax>\u2014</dd></div>`:""}
        </dl>
        <p class="warn" data-o-warn hidden></p>
        <p class="hint small">${f("clock",14)} ${e(l.note)}</p>
        <a class="btn btn--accent btn--lg btn--full" href="#book" data-use-order>${f("bag",18)} ${e(l.use)}</a>
      </div>
    </div>
  </div>
</section>`}function Ve({site:t,t:n,L:a,url:s,money:r,market:i}){var m,$;let o=(m=t.rentals)!=null?m:{},l=(h,v)=>{var y,w;let M=(w=(y=h.prices)==null?void 0:y[i.id])==null?void 0:w[v];return M!=null?M:A({basePrice:Number(h[v])||0,prices:{}},i)},c=(($=o.options)!=null?$:[]).filter(h=>{var v,M;return(h==null?void 0:h.id)&&((M=(v=h.prices)==null?void 0:v[i.id])==null?void 0:M.mode)!=="hidden"}).map(h=>({id:h.id,n:a(h.name),seats:h.seats,hourly:l(h,"hourly"),half:h.half?l(h,"half"):0,full:h.full?l(h,"full"):0,deposit:h.deposit?l(h,"deposit"):0,note:a(h.note)}));if(!c.length)return"";let p=n.rent,d=Number(o.halfHours)||4,u=Number(o.fullHours)||8;return`<section class="section section--deep" id="rent" aria-labelledby="rent-title">
  <div class="wrap q-grid">
    <div class="q-copy">
      <div class="sec-head"><p class="kicker">${e(p.kicker)}</p><h2 id="rent-title" class="h2">${e(p.title)}</h2><p class="lead">${e(a(o.text)||p.text)}</p></div>
      ${o.image?`<img class="q-img" src="${e(T(s,o.image))}" alt="" width="800" height="600" loading="lazy">`:""}
      <ul class="rates">${c.map(h=>`<li><b>${e(h.n)}</b><span>${e(p.hourly.replace("{price}",r(h.hourly)))}${h.half?` \xB7 ${e(p.half.replace("{h}",d).replace("{price}",r(h.half)))}`:""}${h.full?` \xB7 ${e(p.full.replace("{h}",u).replace("{price}",r(h.full)))}`:""}</span>${h.seats?`<small>${e(p.seats.replace("{n}",h.seats))}${h.note?` \xB7 ${e(h.note)}`:""}</small>`:""}</li>`).join("")}</ul>
    </div>
    <div class="calc calc--q" data-rent data-hh="${d}" data-fh="${u}" data-opts='${e(JSON.stringify(c))}' data-l='${e(JSON.stringify({hourly:p.rateHourly,half:p.rateHalf,full:p.rateFull,best:p.best}))}'>
      <form class="calc-in" onsubmit="return false" data-r-form>
        <fieldset class="q-opts"><legend>${e(p.boat)}</legend>${c.map((h,v)=>`<label class="q-opt"><input type="radio" name="boat" value="${e(h.id)}"${v?"":" checked"}><span><b>${e(h.n)}</b>${h.seats?`<small>${e(p.seats.replace("{n}",h.seats))}</small>`:""}</span><em>${e(p.hourly.replace("{price}",r(h.hourly)))}</em></label>`).join("")}</fieldset>
        <div class="row2">
          <label class="field"><span>${e(p.hours)}</span><select name="hours">${Array.from({length:u},(h,v)=>`<option value="${v+1}"${v+1===d?" selected":""}>${v+1} h</option>`).join("")}</select></label>
          <label class="field"><span>${e(p.qty)}</span><input name="rn" type="number" min="1" max="6" value="1" inputmode="numeric"></label>
        </div>
        <label class="field"><span>${e(p.date)}</span><input name="rdate" type="date" data-r-date></label>
      </form>
      <dl class="out" data-r-out>
        <div><dt>${e(p.rate)}</dt><dd data-r-rate>\u2014</dd></div>
        <div class="hi"><dt>${e(p.total)}</dt><dd data-r-total>\u2014</dd></div>
        <div><dt>${e(p.deposit)}</dt><dd data-r-dep>\u2014</dd></div>
      </dl>
      <p class="hint small">${e(a(o.note)||p.note)}</p>
      <a class="btn btn--accent btn--lg btn--full" href="#book" data-r-use>${f("check",18)} ${e(p.use)}</a>
    </div>
  </div>
</section>`}function Ae({site:t,t:n,L:a}){var r;let s=((r=t.tips)!=null?r:[]).filter(i=>a(i==null?void 0:i.title));return s.length?`<section class="section" id="tips" aria-labelledby="tips-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.tips.kicker)}</p><h2 id="tips-title" class="h2">${e(n.tips.title)}</h2></div>
    <ul class="care">${s.map(i=>{var o;return`<li>${f((o=i.icon)!=null?o:"check",22)}<h3>${e(a(i.title))}</h3><p class="muted">${e(a(i.text))}</p></li>`}).join("")}</ul>
  </div>
</section>`:""}function Fe({site:t,t:n,L:a,channels:s,gform:r,market:i}){let o=n.book,l=n.orderText.replace(/\{\w+\}/g,"\u2026"),c=r?` data-gform="${e(r.action)}" data-gmap='${e(JSON.stringify(r.fields))}'`:"",p=u=>s.map((m,$)=>{var h,v;return`<button type="submit" class="btn ${u!=null?u:$?"btn--ghost":"btn--accent"} btn--lg" data-channel="${e(m)}" data-href="${e(F(m,(h=t.contact)!=null?h:{},l))}">${f(m,18)} ${e(m==="phone"?o.call:o.send.replace("{channel}",(v=n.via[m])!=null?v:m))}</button>`}).join(""),d=je(a(t.bookPoints));return`<section class="section" id="book" aria-labelledby="book-title">
  <div class="wrap reg">
    <div class="reg-copy">
      <p class="kicker">${e(o.kicker)}</p>
      <h2 id="book-title" class="h2">${e(o.title)}</h2>
      <p class="lead">${e(a(t.bookText)||o.text)}</p>
      ${d.length?`<ul class="reg-points">${d.map(u=>`<li>${f("check",16)} ${e(u)}</li>`).join("")}</ul>`:""}
    </div>
    <form class="form" data-book${c} data-text="${e(n.orderText)}" data-market="${e(`${i.id.toUpperCase()} \xB7 ${i.currency}`)}" novalidate>
      <div class="order-fields">
        <div class="calc-sum" data-b-cart hidden><p class="small"><b>${e(o.cart)}</b></p><p class="small" data-b-cart-text></p></div>
        <p class="small muted" data-b-nocart>${e(o.noCart)} <a href="#order">${e(n.order.title)}</a></p>
                <div class="row2">
          <label class="field"><span>${e(o.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(o.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(o.address)}</span><input name="address" maxlength="200" autocomplete="street-address" placeholder="${e(o.addressHint)}"></label>
        <label class="field"><span>${e(o.note)}</span><input name="note" maxlength="300" placeholder="${e(o.noteHint)}"></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(o.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-order-submit>${f("check",18)} ${e(o.submit)}</button>
        <noscript><p>${s.map(u=>{var m,$;return`<a href="${e(F(u,(m=t.contact)!=null?m:{},l))}" ${W(u)}>${e(($=n.via[u])!=null?$:u)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${f(r?"check":"arrow",22)} ${e(r?o.done:o.stepTitle)}</p>
        <p class="muted">${e(r?o.doneText:o.stepText)}</p>
        <div class="buy">${p(r?"btn--ghost":void 0)}</div>
        ${r?"":`<button type="button" class="link" data-edit>${e(o.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Be({site:t,t:n,L:a,url:s}){var i;let r=((i=t.homes)!=null?i:[]).filter(o=>o==null?void 0:o.image);return r.length?`<section class="section" id="homes" aria-labelledby="homes-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.homes.kicker)}</p><h2 id="homes-title" class="h2">${e(n.homes.title)}</h2></div>
    <ul class="homes" data-homes>${r.map((o,l)=>{var c;return`<li${l>=me?' class="is-more"':""}><figure><img sizes="${J.card}" src="${e(T(s,o.image))}" alt="${e((c=a(o.tag))!=null?c:"")}" width="800" height="600" loading="lazy">${a(o.tag)?`<figcaption>${e(a(o.tag))}</figcaption>`:""}</figure></li>`}).join("")}</ul>
    ${r.length>me?`<div class="more"><button type="button" class="btn btn--ghost" data-homes-more hidden>${e(n.homes.more)}</button></div>`:""}
  </div>
</section>`:""}function He({site:t,t:n,L:a,lang:s}){let r=ie(t,n,s,"btn btn--ghost"),i=ce(t);return t.showReviews===!1||!i.length&&!r?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    ${de(i,s,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(l,c)=>`<span class="${c<o.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(a(o.text))}</blockquote>
      <figcaption>${e(o.name)}${a(o.bought)?`<small>${e(a(o.bought))}</small>`:""}${pe(o,s)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ge({site:t,t:n,L:a}){var r;let s=((r=t.faq)!=null?r:[]).filter(i=>a(i==null?void 0:i.q));return s.length?`<section class="section section--deep" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${s.map((i,o)=>`<details${o===0?" open":""}><summary>${e(a(i.q))}</summary><p>${e(a(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Le({site:t,t:n,L:a,channels:s}){var l,c,p;let r=(l=t.contact)!=null?l:{},i=encodeURIComponent((c=r.mapQuery)!=null?c:a(r.address)),o=d=>d.length===7?n.visit.everyDay:ae(d,n.days);return`<section class="section section--deep" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(n.visit.title)}</h2>
      ${se(t,n)}
      ${((p=t.hours)!=null?p:[]).length?`<table class="hours"><tbody>${t.hours.map(d=>`<tr><th scope="row">${e(o(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${a(r.address)?`<p class="addr">${f("pin",18)} ${e(a(r.address))}</p>`:""}
      <div class="actions">
        <a class="btn btn--ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=${i}" target="_blank" rel="noopener">${e(n.visit.directions)} ${f("arrow",16)}</a>
        ${s.map(d=>{var u;return`<a class="btn btn--ghost" href="${e(F(d,r))}" ${W(d)}>${f(d,18)} ${e((u=n.via[d])!=null?u:d)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ie({site:t,t:n,L:a,market:s}){var o,l;let r=(o=t.contact)!=null?o:{},i=Object.entries((l=t.social)!=null?l:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.license)?`<p class="muted small">${e(a(t.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(n.footer.hotline)}: <a href="tel:${q(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${a(r.address)?`<li>${e(a(r.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${i.map(([c,p])=>`<li><a href="${e(p)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${a(t.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(a(t.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${he(t,n,s.lang)}</div>
</footer>`}function Ue({site:t,market:n,L:a,abs:s,items:r}){var o,l;let i=(o=t.contact)!=null?o:{};return{"@context":"https://schema.org","@type":"SportingGoodsStore",name:t.name,url:s(`${n.id}/`),...t.heroImage?{image:s(L(t.heroImage))}:{},description:a(t.intro),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:a(i.address)},currenciesAccepted:n.currency,openingHoursSpecification:ne((l=t.hours)!=null?l:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:t.name,itemListElement:r.flatMap(c=>c.variants.map(p=>({"@type":"Offer",name:`${a(c.name)}${a(p.label)?` \xB7 ${a(p.label)}`:""}`,price:p.price,priceCurrency:n.currency,availability:c.out?"https://schema.org/OutOfStock":"https://schema.org/InStock"})))}}}var We=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{st as cartTotal,lt as renderSite,it as rentalQuote,rt as spoolYards};
