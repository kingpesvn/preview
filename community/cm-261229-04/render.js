var fe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>fe[n]);function L(t,n,a="vi"){var r,o,c;return t==null?"":typeof t!="object"?String(t):(c=(o=(r=t[n])!=null?r:t[a])!=null?o:Object.values(t)[0])!=null?c:""}var ve={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},R=t=>{var n;return(n=ve[t])!=null?n:"en-US"};function be(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function re(t,n){var r,o;if(n.default)return t.basePrice;let a=(o=(r=t.prices)==null?void 0:r[n.id])!=null?o:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:be(t.basePrice*n.rate,n.rounding)}function ie(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var E=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,F=(t,n)=>{let a=E(n);return a==null?n:t(a)},T=(t="")=>String(t).replace(/\D/g,"");function A(t,n,a=""){switch(t){case"phone":return`tel:${T(n.phone)}`;case"zalo":return`https://zalo.me/${T(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${T(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var B=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,ye=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function se(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let r={};for(let[o,c]of n.searchParams){if(!/^entry\.\d+$/.test(o))continue;let s=c.trim().replace(/^\{|\}$/g,"").toLowerCase();ye.includes(s)&&(r[s]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var $e={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},b=(t,n=20,a="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(r=$e[t])!=null?r:""}</svg>`},V=[1,2,3,4,5,6,0];function le(t,n){let a=t.map(o=>V.indexOf(o)).sort((o,c)=>o-c);return a.every((o,c)=>c===0||o===a[c-1]+1)&&a.length>2?`${n[V[a[0]]]} \u2013 ${n[V[a.at(-1)]]}`:a.map(o=>n[V[o]]).join(", ")}function ce(t){var a,r;return(r=(a=new Intl.NumberFormat(R(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:a.value)!=null?r:t.currency}var pe=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',de=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var he=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function ue({site:t,markets:n,url:a,abs:r}){var s;let o=(s=n.find(i=>i.default))!=null?s:n[0],c=n.map(i=>({id:i.id,lang:i.lang,country:i.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${n.map(i=>`<link rel="alternate" hreflang="${e(i.lang)}-${e(i.country)}" href="${r(`${i.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(c)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(i=>`<a href="${a(`${i.id}/`)}">${e(i.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var xe="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap",me=t=>String(t).padStart(2,"0"),ke=(t,n,a)=>`${t}-${me(n)}-${me(a)}`,j=t=>Math.round(t*100)/100,ge=(t,n)=>Math.round((Date.parse(`${n}T00:00:00Z`)-Date.parse(`${t}T00:00:00Z`))/864e5);function Ze(t,n,a){let[r,o]=t.split("-").map(Number);for(let c=0;c<3;c++){let s=(o-1+c)%12+1,i=r+Math.floor((o-1+c)/12),d=new Date(Date.UTC(i,s-1,1)).getUTCDay(),l=1+(Number(a)-d+7)%7+7*(Math.max(1,Number(n)||1)-1),h=new Date(Date.UTC(i,s,0)).getUTCDate();for(;l>h;)l-=7;let v=ke(i,s,l);if(v>=t)return v}return null}function Ye(t,n,a=0){let r=o=>{let[c,s]=String(o||"23:59").split(":").map(Number);return c*60+(s||0)};return(t!=null?t:[]).filter(o=>(o==null?void 0:o.date)&&(o.date>n||o.date===n&&r(o.end||o.time)>a)).map(o=>({...o,days:ge(n,o.date)})).sort((o,c)=>(o.date+(o.time||"")).localeCompare(c.date+(c.time||"")))}function Qe(t,n={}){let a=Number(t.max)||10,r=t.perPerson?Math.min(a,Math.max(1,Math.floor(Number(n.members)||1))):1,o=j((Number(t.basePrice)||0)*r),c=Math.max(0,j(Number(n.donation)||0)),s=j(o+c),i=n.match?c:0;return{members:r,dues:o,donation:c,pay:s,match:i,total:j(s+i)}}function Me(t,n,a,r,o=0){let c=Number(t)||0,s=Math.max(0,Number(n)||0),i=Math.max(0,j(c-s)),d=r?Math.max(0,ge(a,r)):null;return{pct:c?Math.min(100,Math.round(s/c*100)):0,left:i,days:d,done:c>0&&s>=c,perFamily:o>0&&i>0?Math.ceil(i/o):0}}function Xe({site:t,catalog:n,i18n:a,template:r,basePath:o="/",siteUrl:c=t.domain}){let s=ie(o),i=p=>new URL(s(p),c).href,d=n.markets,l=se(t.bookingForm),h=l&&!l.error?l:null,v=d.map(p=>{var O,G,H,U,I,W,_,K,J,Z,Y,Q,X,ee,te,ae,ne,oe;let m=p.lang,w=(G=(O=a[m])!=null?O:a.en)!=null?G:a.vi,y=(U=(H=t.branches)==null?void 0:H[p.id])!=null?U:{},x={...t,name:(I=y.name)!=null?I:t.name,contact:{...(W=t.contact)!=null?W:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(f=>y[f]).map(f=>[f,y[f]]))},hours:(_=y.hours)!=null?_:t.hours,timezone:(K=y.timezone)!=null?K:t.timezone,heroKicker:(J=y.kicker)!=null?J:t.heroKicker,meeting:(Z=y.meeting)!=null?Z:t.meeting,events:(Y=y.events)!=null?Y:t.events,fund:{...(Q=t.fund)!=null?Q:{},...(X=y.fund)!=null?X:{}},shifts:(ee=y.shifts)!=null?ee:t.shifts},z=f=>L(f,m,"en"),k=R(m),M=f=>{var q;return Number(f)&&(q=re({basePrice:Number(f)},p))!=null?q:0},P=f=>new Intl.NumberFormat(k,{style:"currency",currency:p.currency,maximumFractionDigits:Number.isInteger(f)?0:2,minimumFractionDigits:Number.isInteger(f)?0:2}).format(f),D=((te=n.products)!=null?te:[]).filter(f=>(f==null?void 0:f.id)&&z(f.name)).map(f=>({...f,basePrice:M(f.basePrice)})),S=(ae=x.fund)!=null&&ae.goal?{...x.fund,goal:M(x.fund.goal),raised:M(x.fund.raised)}:null,N=(oe=(ne=x.bookingChannels)==null?void 0:ne[p.id])!=null?oe:["phone","email"],C={site:x,catalog:n,market:p,markets:d,lang:m,t:w,L:z,url:s,abs:i,locale:k,money:P,types:D,fund:S,channels:N,template:r,gform:h,fmtTime:f=>new Intl.DateTimeFormat(k,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,1,...String(f).split(":").map(Number)))),fmtDate:(f,q={weekday:"short",day:"numeric",month:"short"})=>new Intl.DateTimeFormat(k,{...q,timeZone:"UTC"}).format(new Date(`${f}T00:00:00Z`)),fmtDay:f=>new Intl.DateTimeFormat(k,{weekday:"long",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,3+Number(f)))),conv:M};return{path:`${p.id}/index.html`,html:we(C)}});return v.push({path:"index.html",html:ue({site:t,markets:d,url:s,abs:i})}),v}function we(t){var k,M,P,D,S,N,u,$;let{site:n,market:a,markets:r,lang:o,t:c,L:s,url:i,abs:d,locale:l,types:h}=t,v=`${n.name} \xB7 ${s(n.tagline)}`,p=(k=n.theme)!=null?k:{},m=["primary","ink","bg","surface","soft","accent"].filter(g=>p[g]).map(g=>`--${g}:${p[g]}`).join(";"),w=(M=r.find(g=>g.default))!=null?M:r[0],y=r.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:i(`${g.id}/`)})),x=(P=n.contact)!=null?P:{},z=h.map(g=>({id:g.id,name:s(g.name),basePrice:g.basePrice,perPerson:!!g.perPerson,max:g.max}));return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(s(n.intro))}">
<link rel="canonical" href="${d(`${a.id}/`)}">
${r.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${d(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${w.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(s(n.intro))}">
<meta property="og:url" content="${d(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(d(E(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((D=p.primary)!=null?D:"#1F6F8B")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${xe}">
<link rel="stylesheet" href="${i("assets/style.css")}">
<style>:root{${m}}</style>
${B(Fe(t))}${((S=n.faq)!=null?S:[]).length?B(Ve(t)):""}
<script src="${i("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(y))}' data-wa="${e(T((N=x.whatsapp)!=null?N:""))}" data-email="${e((u=x.email)!=null?u:"")}" data-copied="${e(c.copied)}" data-tz="${e(($=n.timezone)!=null?$:"America/Chicago")}"
  data-locale="${e(l)}" data-currency="${e(a.currency)}" data-types='${e(JSON.stringify(z))}'>
<a class="skip" href="#main">${e(c.skip)}</a>
${de(c)}
${De(t)}
<main id="main">
${[Se,Ne,ze,Pe,je,Ce,qe,Re].map(g=>g(t)).join(`
`)}
</main>
${Ee(t)}
</body>
</html>
`}function De({site:t,market:n,markets:a,t:r,url:o}){let c=[["#events",r.nav.events],["#fund",r.nav.fund],["#volunteer",r.nav.volunteer],["#about",r.nav.about],["#contact",r.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${o(`${n.id}/`)}">
      ${t.logo?`<img src="${e(F(o,t.logo))}" alt="" width="36" height="36">`:`<span class="brand-mark" aria-hidden="true">${b("heart",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${c.map(([s,i])=>`<a href="${s}">${e(i)}</a>`).join("")}</nav>
    ${a.length>1?`<details class="market">
      <summary aria-label="${e(r.market.label)}">${b("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(ce(n))}</span></span></summary>
      <ul>${a.map(s=>`<li><a href="${o(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===n.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(r.nav.openMenu)}">${b("menu",20)}</summary>
      <nav aria-label="Menu">${[...c,["#join",r.nav.cta]].map(([s,i])=>`<a href="${s}">${e(i)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#join">${e(r.nav.cta)}</a>
  </div>
</header>`}function Se({site:t,t:n,L:a,url:r,fmtDate:o,fmtTime:c}){var d;let s=n.hero,i=((d=t.events)!=null?d:[]).filter(l=>(l==null?void 0:l.date)&&a(l.title)).sort((l,h)=>l.date.localeCompare(h.date));return`<section class="hero">
  <figure class="hero-fig"><img src="${e(F(r,t.heroImage||"photos/hero.webp"))}" alt="" width="960" height="760" fetchpriority="high"></figure>
  <div class="hero-panel">
    ${a(t.heroKicker)?`<p class="kicker">${e(a(t.heroKicker))}</p>`:""}
    <h1>${e(a(t.tagline))}</h1>
    ${a(t.intro)?`<p class="lead">${e(a(t.intro))}</p>`:""}
    <div class="hero-btns"><a class="btn btn--accent btn--lg" href="#join">${b("heart",18)} ${e(s.join)}</a><a class="btn btn--line btn--lg" href="#volunteer">${e(s.volunteer)}</a></div>
    ${i.length?`<div class="next-ev" data-next data-l='${e(JSON.stringify({today:s.today,tomorrow:s.tomorrow,inDays:s.inDays,none:s.none}))}'>
      <p class="next-k">${b("calendar",16)} ${e(s.next)}</p>
      <p class="next-t" data-next-title>${e(a(i[0].title))}</p>
      <p class="next-d"><span data-next-when>${e(o(i[0].date))}${i[0].time?` \xB7 ${e(c(i[0].time))}`:""}</span> <b data-next-in></b></p>
    </div>`:""}
  </div>
</section>`}function Ne({site:t,t:n,L:a,fmtDate:r,fmtTime:o}){var d;let c=((d=t.events)!=null?d:[]).filter(l=>(l==null?void 0:l.date)&&a(l.title)).sort((l,h)=>(l.date+(l.time||"")).localeCompare(h.date+(h.time||"")));if(!c.length)return"";let s=n.events,i=["family","fundraiser","meeting","volunteer"].filter(l=>c.some(h=>h.tag===l));return`<section class="section" id="events" aria-labelledby="ev-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(s.kicker)}</p><h2 id="ev-title" class="h2">${e(s.title)}</h2><p class="lead">${e(s.text)}</p></div>
    ${i.length>1?`<div class="chips" role="group" aria-label="${e(s.type)}" data-tags><button type="button" class="chip" aria-pressed="true" data-tag="">${e(s.all)}</button>${i.map(l=>`<button type="button" class="chip" aria-pressed="false" data-tag="${l}">${e(s.tags[l])}</button>`).join("")}</div>`:""}
    <ul class="events" data-events data-l='${e(JSON.stringify({today:s.today,tomorrow:s.tomorrow,inDays:s.inDays}))}'>${c.map(l=>{var h;return`<li class="ev ev--${e(l.tag||"family")}" data-date="${e(l.date)}" data-end="${e(l.end||l.time||"")}" data-tag="${e(l.tag||"")}" data-title="${e(a(l.title))}" data-time="${e(l.time||"")}">
      <p class="ev-date"><b>${e(r(l.date,{day:"numeric"}))}</b><span>${e(r(l.date,{month:"short"}))}</span></p>
      <div class="ev-body"><p class="ev-tag">${e((h=s.tags[l.tag])!=null?h:"")}</p><h3>${e(a(l.title))}</h3>
        <p class="ev-meta">${b("clock",15)} ${e(r(l.date,{weekday:"long"}))}${l.time?` \xB7 ${e(o(l.time))}${l.end?`\u2013${e(o(l.end))}`:""}`:""}${a(l.place)?` <span>${b("pin",15)} ${e(a(l.place))}</span>`:""}</p>
        ${a(l.text)?`<p class="muted">${e(a(l.text))}</p>`:""}</div>
      <p class="ev-in" data-in></p>
    </li>`}).join("")}</ul>
    <p class="empty" data-ev-empty hidden>${e(s.none)}</p>
  </div>
</section>`}function ze({site:t,t:n,L:a,fund:r,money:o,fmtDate:c}){var l,h,v,p;let s=((l=t.budget)!=null?l:[]).filter(m=>a(m==null?void 0:m.label)&&Number(m.pct)>0);if(!r&&!s.length)return"";let i=n.fund,d=r?Me(r.goal,r.raised,"2000-01-01",null,Number(r.families)||0):null;return`<section class="section section--soft" id="fund" aria-labelledby="fd-title">
  <div class="wrap fund">
    ${r?`<div class="fund-box" data-fund data-goal="${e(r.goal)}" data-raised="${e(r.raised)}" data-deadline="${e((h=r.deadline)!=null?h:"")}" data-families="${e((v=r.families)!=null?v:0)}" data-l='${e(JSON.stringify({days:i.days,last:i.last,ended:i.ended,perFamily:i.perFamily,done:i.done}))}'>
      <p class="kicker">${e(i.kicker)}</p>
      <h2 id="fd-title" class="h2">${e((p=a(r.title))!=null?p:i.title)}</h2>
      ${a(r.text)?`<p class="lead">${e(a(r.text))}</p>`:""}
      <div class="bar-wrap"><div class="bar-fill" style="width:${d.pct}%"></div></div>
      <p class="fund-nums"><b>${e(o(r.raised))}</b> <span>${e(i.of.replace("{a}",o(r.goal)))}</span> <b class="pct">${d.pct}%</b></p>
      <dl class="fund-facts">
        <div><dt>${e(i.left)}</dt><dd>${e(o(d.left))}</dd></div>
        ${r.deadline?`<div><dt>${e(i.until.replace("{d}",c(r.deadline,{day:"numeric",month:"long"})))}</dt><dd data-fund-days>\u2014</dd></div>`:""}
      </dl>
      <p class="fund-per" data-fund-per>${d.perFamily?e(i.perFamily.replace("{a}",o(d.perFamily)).replace("{n}",r.families)):""}</p>
      <a class="btn btn--accent" href="#join" data-give>${b("heart",18)} ${e(i.give)}</a>
    </div>`:""}
    ${s.length?`<div class="budget"><h3>${e(i.where)}</h3><ul>${s.map(m=>`<li><span class="b-l">${e(a(m.label))}</span><span class="b-bar"><i style="width:${Math.min(100,Number(m.pct))}%"></i></span><b>${e(m.pct)}%</b></li>`).join("")}</ul><p class="hint">${e(i.budgetNote)}</p></div>`:""}
  </div>
</section>`}function Pe({site:t,t:n,L:a,fmtDate:r,fmtTime:o,url:c}){var d;let s=((d=t.shifts)!=null?d:[]).filter(l=>(l==null?void 0:l.id)&&a(l.title));if(!s.length)return"";let i=n.volunteer;return`<section class="section" id="volunteer" aria-labelledby="vo-title">
  <div class="wrap vol">
    <div class="vol-copy"><div class="sec-head sec-head--left"><p class="kicker">${e(i.kicker)}</p><h2 id="vo-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
      <img src="${e(F(c,"photos/volunteer.webp"))}" alt="" width="640" height="480" loading="lazy"></div>
    <ul class="shifts" data-shifts>${s.map(l=>{var v,p;let h=Math.max(0,(Number(l.need)||0)-(Number(l.taken)||0));return`<li class="shift${h?"":" is-full"}" data-shift="${e(l.id)}" data-date="${e(l.date)}">
      <div><b>${e(a(l.title))}</b><span>${e(r(l.date))} \xB7 ${e(o(l.start))}\u2013${e(o(l.end))}</span></div>
      <p class="spots${h&&h<=2?" is-low":""}">${e(h?i.left.replace("{n}",h):i.full)}<small>${e(i.of.replace("{a}",(v=l.taken)!=null?v:0).replace("{b}",(p=l.need)!=null?p:0))}</small></p>
      ${h?`<a class="btn btn--primary btn--sm" href="#join" data-take="${e(l.id)}">${e(i.take)}</a>`:""}
    </li>`}).join("")}</ul>
  </div>
</section>`}var Te=(t,n,a,r,o)=>`<div class="field"><span id="${t}-l">${e(n)}</span><div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212">${b("minus",16)}</button><input name="${t}" type="number" min="${r}" max="${o}" value="${a}" inputmode="numeric" aria-labelledby="${t}-l"><button type="button" data-d="1" aria-label="+">${b("plus",16)}</button></div></div>`;function je(t){var D,S,N;let{site:n,t:a,L:r,types:o,channels:c,gform:s,market:i,money:d,fmtDate:l,fmtTime:h,conv:v}=t,p=a.join,m=a.form,w=(D=n.contact)!=null?D:{},y=((S=n.shifts)!=null?S:[]).filter(u=>(u==null?void 0:u.id)&&r(u.title)&&(Number(u.need)||0)>(Number(u.taken)||0)),x=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",z=a.orderText.replace(/\{\w+\}/g,"\u2026"),k=u=>c.map(($,g)=>{var C;return`<button type="submit" class="btn ${u!=null?u:g?"btn--line":"btn--accent"}" data-channel="${e($)}" data-href="${e(A($,w,z))}">${b($,18)} ${e($==="phone"?m.callBtn:m.send.replace("{channel}",(C=a.via[$])!=null?C:$))}</button>`}).join(""),M=[o.length?"join":null,y.length?"volunteer":null,"question"].filter(Boolean),P=((N=n.giveAmounts)!=null?N:[0,10,25,50]).map(u=>v(u)||0);return`<section class="section section--ink" id="join" aria-labelledby="jn-title">
  <div class="wrap get">
    <div class="get-copy">
      <p class="kicker">${e(p.kicker)}</p>
      <h2 id="jn-title" class="h2">${e(p.title)}</h2>
      <p class="lead">${e(p.text)}</p>
      ${o.length?`<ul class="types">${o.map(u=>`<li><b>${e(r(u.name))}</b><span>${e(d(u.basePrice))}${u.perPerson?` ${e(p.perPerson)}`:""}</span>${r(u.description)?`<small>${e(r(u.description))}</small>`:""}</li>`).join("")}</ul>`:""}
    </div>
    <form class="form" data-join novalidate${x} data-text="${e(a.orderText)}" data-market="${e(i.id.toUpperCase())}">
      <div class="order-fields">
        <fieldset class="field"><legend>${e(p.need)}</legend><div class="opts">${M.map((u,$)=>`<label class="opt"><input type="radio" name="need" value="${u}"${$?"":" checked"}><span>${e(p.needs[u])}</span></label>`).join("")}</div></fieldset>
        ${o.length?`<div data-if="join">
          <div class="row2">
            <label class="field"><span>${e(p.type)}</span><select name="type" data-type-sel>${o.map(u=>`<option value="${e(u.id)}">${e(r(u.name))}</option>`).join("")}</select></label>
            <div data-members>${Te("members",p.members,1,1,10)}</div>
          </div>
          <fieldset class="field"><legend>${e(p.donate)}</legend><div class="opts" data-amounts>${P.map((u,$)=>`<label class="opt"><input type="radio" name="give" value="${u}"${$?"":" checked"}><span>${e(u?d(u):p.noGift)}</span></label>`).join("")}<label class="opt opt--other"><input type="radio" name="give" value="other"><span>${e(p.other)}</span></label></div>
            <input class="other-amt" name="other" type="number" min="0" step="1" inputmode="decimal" placeholder="${e(p.otherHint)}" aria-label="${e(p.other)}" hidden></fieldset>
          <label class="ck ck--line"><input type="checkbox" name="match" value="1"> <span>${e(p.match)}</span></label>
          <div class="quote" data-quote aria-live="polite" data-l='${e(JSON.stringify({dues:p.qDues,gift:p.qGift,pay:p.qPay,match:p.qMatch,total:p.qTotal}))}'></div>
          ${r(n.matchNote)?`<p class="hint">${e(r(n.matchNote))}</p>`:""}
        </div>`:""}
        ${y.length?`<div data-if="volunteer" hidden><label class="field"><span>${e(p.shift)}</span><select name="shift" data-shift-sel>${y.map(u=>`<option value="${e(u.id)}">${e(r(u.title))} \xB7 ${e(l(u.date))} ${e(h(u.start))}</option>`).join("")}</select></label></div>`:""}
        <label class="field"><span>${e(p.child)}</span><input name="child" maxlength="120" placeholder="${e(p.childHint)}"></label>
        <div class="row2">
          <label class="field"><span>${e(m.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(m.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(m.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(m.note)}</span><textarea name="note" rows="2" maxlength="500" placeholder="${e(m.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(m.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${b("heart",18)} ${e(m.submit)}</button>
        <p class="hint center">${e(m.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${b(s?"check":"arrow",22)} ${e(s?m.done:m.stepTitle)}</p>
        <p>${e(s?m.doneText:m.stepText)}</p>
        <div class="buy">${k(s?"btn--line":void 0)}</div>
        ${s?"":`<button type="button" class="link back" data-edit>${e(m.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Ce({site:t,t:n,L:a,fmtDay:r,fmtTime:o}){var l,h,v;let c=((l=t.docs)!=null?l:[]).filter(p=>a(p==null?void 0:p.name)),s=((h=t.board)!=null?h:[]).filter(p=>p==null?void 0:p.name),i=t.meeting,d=n.about;return`<section class="section section--soft" id="about" aria-labelledby="ab-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(d.kicker)}</p><h2 id="ab-title" class="h2">${e(d.title)}</h2><p class="lead">${e(d.text)}</p></div>
    ${i?`<div class="meet" data-meeting data-nth="${e(i.nth)}" data-wd="${e(i.weekday)}">
      <span class="meet-ic" aria-hidden="true">${b("users",22)}</span>
      <div><p class="meet-k">${e(d.meeting)}</p><p class="meet-d" data-meet-date>\u2014</p>
        <p class="muted">${e(d.rule.replace("{n}",d.nth[Math.min(5,Math.max(1,Number(i.nth)||1))-1]).replace("{d}",r(i.weekday)).replace("{t}",o((v=i.time)!=null?v:"18:30")))}${a(i.place)?` \xB7 ${e(a(i.place))}`:""}</p></div>
    </div>`:""}
    <div class="split">
      ${c.length?`<div><h3 class="h3">${e(d.docs)}</h3><ul class="doc-list">${c.map(p=>`<li>${b("doc",18)}<div>${p.url?`<a href="${e(p.url)}" target="_blank" rel="noopener">${e(a(p.name))}</a>`:`<b>${e(a(p.name))}</b>`}${a(p.note)?`<small>${e(a(p.note))}</small>`:""}</div>${p.url?"":`<span class="tag">${e(d.ask)}</span>`}</li>`).join("")}</ul></div>`:""}
      ${s.length?`<div><h3 class="h3">${e(d.board)}</h3><ul class="board">${s.map(p=>{var m;return`<li><span class="ad-ic" aria-hidden="true">${e(p.name.split(" ").map(w=>w[0]).join("").slice(0,2))}</span><div><b>${e(p.name)}</b><small>${e((m=a(p.role))!=null?m:"")}</small></div></li>`}).join("")}</ul></div>`:""}
    </div>
  </div>
</section>`}function qe({site:t,t:n,L:a}){var o;let r=((o=t.faq)!=null?o:[]).filter(c=>a(c==null?void 0:c.q));return r.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${r.map((c,s)=>`<details${s===0?" open":""}><summary>${e(a(c.q))}</summary><p>${e(a(c.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Re({site:t,t:n,L:a,channels:r}){var i,d,l;let o=(i=t.contact)!=null?i:{},c=encodeURIComponent((d=o.mapQuery)!=null?d:a(o.address)),s=h=>h.length===7?n.visit.everyDay:le(h,n.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(n.visit.title)}</h2>
      ${a(o.address)?`<p class="addr">${b("pin",18)} ${e(a(o.address))}</p>`:""}
      ${((l=t.hours)!=null?l:[]).length?`<p class="sub">${e(n.visit.office)}</p><table class="hours"><tbody>${t.hours.map(h=>`<tr><th scope="row">${e(s(h.days))}</th><td>${e(h.open)} \u2013 ${e(h.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#join">${e(n.nav.cta)}</a>
        ${r.map(h=>{var v;return`<a class="btn btn--line" href="${e(A(h,o))}" ${pe(h)}>${b(h,18)} ${e((v=n.via[h])!=null?v:h)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${c}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ee({site:t,t:n,L:a,market:r}){var s,i;let o=(s=t.contact)!=null?s:{},c=Object.entries((i=t.social)!=null?i:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.disclaimer)?`<p class="muted small">${e(a(t.disclaimer))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${o.phone?`<li>${e(n.footer.hotline)}: <a href="tel:${T(o.phone)}">${e(o.phone)}</a></li>`:""}
      ${o.email?`<li><a href="mailto:${e(o.email)}">${e(o.email)}</a></li>`:""}
      ${a(o.address)?`<li>${e(a(o.address))}</li>`:""}</ul></div>
    ${c.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${c.map(([d,l])=>`<li><a href="${e(l)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${he(t,n,r.lang)}</div>
</footer>`}function Fe({site:t,market:n,L:a,abs:r}){var c,s;let o=(c=t.contact)!=null?c:{};return{"@context":"https://schema.org","@type":"NGO",name:t.name,url:r(`${n.id}/`),description:a(t.intro),image:r(E(t.heroImage||"photos/hero.webp")),telephone:o.phone,email:o.email,address:{"@type":"PostalAddress",streetAddress:a(o.address)},event:((s=t.events)!=null?s:[]).filter(i=>(i==null?void 0:i.date)&&a(i.title)).slice(0,6).map(i=>{var d;return{"@type":"Event",name:a(i.title),startDate:i.time?`${i.date}T${i.time}`:i.date,location:{"@type":"Place",name:(d=a(i.place))!=null?d:t.name}}})}}var Ve=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{Me as goalProgress,Qe as memberQuote,Ze as nextMeeting,Xe as renderSite,Ye as upcoming};
