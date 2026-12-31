var ye={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>ye[t]);function B(a,t,n="vi"){var s,i,o;return a==null?"":typeof a!="object"?String(a):(o=(i=(s=a[t])!=null?s:a[n])!=null?i:Object.values(a)[0])!=null?o:""}var $e={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},F=a=>{var t;return(t=$e[a])!=null?t:"en-US"};function xe(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function H(a,t){var s,i;if(t.default)return a.basePrice;let n=(i=(s=a.prices)==null?void 0:s[t.id])!=null?i:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:xe(a.basePrice*t.rate,t.rounding)}var ke=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function se(a,t){let n={style:"currency",currency:t.currency};return ke.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(F(t.lang),n).format(a)}function ie(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var E=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,j=(a,t)=>{let n=E(t);return n==null?t:a(n)},N=(a="")=>String(a).replace(/\D/g,"");function R(a,t,n=""){switch(a){case"phone":return`tel:${N(t.phone)}`;case"zalo":return`https://zalo.me/${N(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${N(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var O=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Me=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function le(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let s={};for(let[i,o]of t.searchParams){if(!/^entry\.\d+$/.test(i))continue;let r=o.trim().replace(/^\{|\}$/g,"").toLowerCase();Me.includes(r)&&(s[r]=i)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var G={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var we={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(a,t=20,n="")=>{var s;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(s=we[a])!=null?s:""}</svg>`},L=[1,2,3,4,5,6,0];function I(a,t){let n=a.map(i=>L.indexOf(i)).sort((i,o)=>i-o);return n.every((i,o)=>o===0||i===n[o-1]+1)&&n.length>2?`${t[L[n[0]]]} \u2013 ${t[L[n.at(-1)]]}`:n.map(i=>t[L[i]]).join(", ")}function pe(a){var n,s;return(s=(n=new Intl.NumberFormat(F(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:n.value)!=null?s:a.currency}var W=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',de=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`;var ce={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},De=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ze=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&De.test(n.hostname)?n.href:""}catch{return""}},he=(a,t,n,s="btn btn--line")=>{var r;let i=ze(a);if(!i)return"";let o=typeof t.reviews=="object"&&((r=t.reviews)==null?void 0:r.google)||ce[n]||ce.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(i)}" target="_blank" rel="noopener">${f("star",16)} ${e(o)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ue={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},me=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ge(a,t){var o,r,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((o=a==null?void 0:a.date)!=null?o:"").trim());if(!n)return"";let s=new Date(Date.UTC(+n[1],+n[2]-1,+((r=n[3])!=null?r:1)));if(Number.isNaN(s.getTime()))return"";let i=new Intl.DateTimeFormat((l=ue[t])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(a.date)}">${e(i)}</time>`}function Se(a,t){var r,l;let n=a.filter(d=>d.rating>=1&&d.rating<=5);if(n.length<2)return"";let s=n.reduce((d,p)=>d+Number(p.rating),0)/n.length,i=(r=V[t])!=null?r:V.en,o=new Intl.NumberFormat((l=ue[t])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${o}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(a.length)))}</span></p>`}function fe(a,t,n,s){var r;if(!a.length)return"";let i=(r=V[t])!=null?r:V.en,o=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?i.prev:i.next)}">${f("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Se(a,t)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(s).join("")}</div>
      <div class="rv-nav" hidden>${o("prev")}${o("next")}</div>
    </div>${Ne}`}var Ne=`<style>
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
upd()}})()<\/script>`;var ve=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function be({site:a,markets:t,url:n,abs:s}){var r;let i=(r=t.find(l=>l.default))!=null?r:t[0],o=t.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${s(`${i.id}/`)}">
${t.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${s(`${l.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(o)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Pe="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",A=a=>String(a!=null?a:"").split(`
`).map(t=>t.trim()).filter(Boolean);var je=a=>Math.round(a*100)/100;function Ce({w:a,h:t,rate:n=0,ins:s=0,windows:i=0,opener:o=0,haul:r=0,install:l=0}){let d=je(Math.max(0,Number(a)||0)*Math.max(0,Number(t)||0)),p=Math.round(d*(Number(n)+Number(s))),h=Math.round(Number(i)+Number(o)+Number(r)+Number(l));return{area:d,panel:p,extras:h,total:p+h}}function Te({rating:a,perDay:t,years:n}){a=Math.max(1,Number(a)||1e4);let s=Math.max(0,Number(t)||0)*365,i=Math.round(s*Math.max(0,Number(n)||0)),o=Math.min(100,Math.round(i/a*100)),r=s?Math.max(0,Math.round((a-i)/s*10)/10):null;return{perYear:s,used:i,pct:o,left:r,status:i>=a?"over":o>=75?"soon":"ok"}}function ra({site:a,catalog:t,i18n:n,template:s,basePath:i="/",siteUrl:o=a.domain}){let r=ie(i),l=v=>new URL(r(v),o).href,d=t.markets,p=le(a.orderForm),h=p&&!p.error?p:null,x=d.map(v=>{var C,T,b,q,U,_,K,J,Z,Y,Q,X,ee,ae,te,ne,oe;let k=v.lang,w=(T=(C=n[k])!=null?C:n.en)!=null?T:n.vi,y=(q=(b=a.branches)==null?void 0:b[v.id])!=null?q:{},c={...a,contact:{...(U=a.contact)!=null?U:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(g=>y[g]).map(g=>[g,y[g]]))},timezone:(_=y.timezone)!=null?_:a.timezone,hours:(K=y.hours)!=null?K:a.hours,areas:(J=y.areas)!=null?J:a.areas,heroKicker:(Z=y.kicker)!=null?Z:a.heroKicker,license:(Y=y.license)!=null?Y:a.license},M=g=>B(g,k,"en"),S=g=>se(g,v),m=g=>{var re;return g&&g.basePrice!=null&&(re=H(g,v))!=null?re:0},$=((Q=t.products)!=null?Q:[]).map(g=>({...g,price:H(g,v)})).filter(g=>g.price!=null&&M(g.name)),D=(X=c.door)!=null?X:{},u={sizes:((ee=D.sizes)!=null?ee:[]).filter(g=>(g==null?void 0:g.w)&&(g==null?void 0:g.h)),materials:((ae=D.materials)!=null?ae:[]).filter(g=>(g==null?void 0:g.id)&&M(g.name)).map(g=>({...g,price:m(g.rate)})),insulation:((te=D.insulation)!=null?te:[]).filter(g=>(g==null?void 0:g.id)&&M(g.name)).map(g=>({...g,price:m(g.rate)})),windows:m(D.windows),opener:m(D.opener),haul:m(D.haul),install:m(D.install),maxW:Number(D.maxW)||20,maxH:Number(D.maxH)||10},z=(oe=(ne=c.orderChannels)==null?void 0:ne[v.id])!=null?oe:["phone"],P={site:c,catalog:t,market:v,markets:d,lang:k,t:w,L:M,url:r,abs:l,money:S,jobs:$,door:u,serviceCall:m(c.serviceCall),afterHours:m(c.afterHours),channels:z,gform:h,template:s};return{path:`${v.id}/index.html`,html:qe(P)}});return x.push({path:"index.html",html:be({site:a,markets:d,url:r,abs:l})}),x}function qe(a){var c,M,S,m,$,D,u,z,P,C,T;let{site:t,market:n,markets:s,lang:i,t:o,L:r,url:l,abs:d}=a,p=`${t.name} \xB7 ${r(t.tagline)}`,h=(c=t.theme)!=null?c:{},x=["primary","ink","bg","surface","soft","accent"].filter(b=>h[b]).map(b=>`--${b}:${h[b]}`).join(";"),v=(M=s.find(b=>b.default))!=null?M:s[0],k=s.map(b=>({id:b.id,lang:b.lang,country:b.country,currency:b.currency,href:l(`${b.id}/`)})),w=(S=t.contact)!=null?S:{},y={tz:(m=t.timezone)!=null?m:"America/Denver",hours:(($=t.hours)!=null?$:[]).filter(b=>b==null?void 0:b.open).map(b=>{var q;return{days:((q=b.days)!=null?q:[]).map(Number),from:b.open,to:b.close}}),closed:((D=t.closedDays)!=null?D:[]).map(Number),windows:(u=t.windows)!=null?u:[]};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(p)}</title>
<meta name="description" content="${e(r(t.intro))}">
<link rel="canonical" href="${d(`${n.id}/`)}">
${s.map(b=>`<link rel="alternate" hreflang="${e(b.lang)}-${e(b.country)}" href="${d(`${b.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${v.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(p)}">
<meta property="og:description" content="${e(r(t.intro))}">
<meta property="og:url" content="${d(`${n.id}/`)}">
${t.heroImage?`<meta property="og:image" content="${e(d(E(t.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(t.name)}">
<meta name="theme-color" content="${e((z=h.bg)!=null?z:"#F4F2EE")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Pe}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${x}}</style>
${O(We(a))}${((P=t.faq)!=null?P:[]).length?O(Ue(a)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(k))}' data-copied="${e(o.copied)}" data-wa="${e(N((C=w.whatsapp)!=null?C:""))}" data-email="${e((T=w.email)!=null?T:"")}" data-currency="${e(n.currency)}" data-lang="${e(i)}" data-time='${e(JSON.stringify(y))}'>
<a class="skip" href="#main">${e(o.skip)}</a>
${de(o)}
${r(t.announcement)?`<p class="announce">${e(r(t.announcement))}</p>`:""}
${Ee(a)}
<main id="main">
${[Re,Le,Ve,Ae,Be,Fe,He,Oe,Ge].map(b=>b(a)).join(`
`)}
</main>
${Ie(a)}
<nav class="dock" aria-label="${e(o.nav.contact)}">
  ${w.phone?`<a href="tel:${N(w.phone)}">${f("phone",20)}<span>${e(o.nav.call)}</span></a>`:`<a href="#door">${f("layers",20)}<span>${e(o.nav.door)}</span></a>`}
  <a class="primary" href="#book">${f("calendar",20)}<span>${e(o.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Ee({site:a,market:t,markets:n,t:s,url:i}){var r,l;let o=[["#services",s.nav.services],["#door",s.nav.door],["#springs",s.nav.springs],["#process",s.nav.process],["#book",s.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${i(`${t.id}/`)}">
      ${a.logo?`<img src="${e(j(i,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${e((l=((r=a.name)!=null?r:"G").trim()[0])!=null?l:"G")}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${o.map(([d,p])=>`<a href="${d}">${e(p)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(s.market.label)}">${f("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(pe(t))}</span></span></summary>
        <ul>${n.map(d=>`<li><a href="${i(`${d.id}/`)}" hreflang="${e(d.lang)}"${d.id===t.id?' aria-current="true"':""}>${e(d.country)} \xB7 ${e(d.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#book">${e(s.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(s.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${o.map(([d,p])=>`<a href="${d}">${e(p)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Re(a){var M,S,m,$,D;let{site:t,t:n,L:s,url:i,money:o,jobs:r,serviceCall:l,afterHours:d}=a,p=n.hero,h=((M=t.stats)!=null?M:[]).filter(u=>s(u==null?void 0:u.value)).slice(0,2),x=((S=t.symptoms)!=null?S:[]).filter(u=>(u==null?void 0:u.id)&&s(u.name)),v=A(s(t.areas)),k=u=>r.find(z=>z.id===u),w=x.map(u=>{var z,P;return{id:u.id,level:(z=u.level)!=null?z:"soon",text:(P=s(u.text))!=null?P:"",job:k(u.job)?s(k(u.job).name):"",from:k(u.job)?o(k(u.job).price):""}}),y=w[0],c=((m=t.hours)!=null?m:[]).filter(u=>u==null?void 0:u.open);return`<section class="hero">
  <div class="wrap bento bento--hero">
    <div class="tile tile--title">
      ${t.heroImage?`<img class="tile-bg" src="${e(j(i,t.heroImage))}" alt="" width="1200" height="900" fetchpriority="high">`:""}
      <div class="tile-in">
        ${s(t.heroKicker)?`<p class="kicker">${e(s(t.heroKicker))}</p>`:""}
        <h1>${e(s(t.tagline))}</h1>
        ${s(t.intro)?`<p class="lead">${e(s(t.intro))}</p>`:""}
        <div class="actions">
          <a class="btn btn--accent btn--lg" href="#book">${f("calendar",18)} ${e(p.book)}</a>
          <a class="btn btn--glass btn--lg" href="#door">${f("layers",18)} ${e(p.estimate)}</a>
        </div>
      </div>
    </div>
    ${y?`<div class="tile tile--triage" data-triage data-d='${e(JSON.stringify(w))}' data-l='${e(JSON.stringify({stop:p.stop,soon:p.soon,ok:p.ok,priceFrom:p.priceFrom}))}'>
      <p class="tile-h">${f("alert",18)} ${e(p.triage)}</p>
      <label class="tz"><span>${e(p.triageAsk)}</span><select data-sym>${x.map(u=>`<option value="${e(u.id)}">${e(s(u.name))}</option>`).join("")}</select></label>
      <p class="lvl lvl--${e(y.level)}" data-lvl>${e(($=p[y.level])!=null?$:p.soon)}</p>
      <p class="muted" data-sym-text>${e(y.text)}</p>
      <p class="sym-job" data-sym-job${y.job?"":" hidden"}><b>${e(y.job)}</b> <span>${e(p.priceFrom.replace("{price}",y.from))}</span></p>
    </div>`:""}
    ${l?`<a class="tile tile--quick" href="#book">
      <p class="tile-h">${f("wrench",18)} ${e(p.serviceCall)}</p>
      <p class="quick-out"><b>${e(o(l))}</b></p>
      <p class="small">${e(((D=t.serviceCall)==null?void 0:D.waived)===!1?p.notWaived:p.waived)}</p>
    </a>`:""}
    <div class="tile tile--open" data-open data-l='${e(JSON.stringify({open:p.openNow,closed:p.closedNow,at:p.opensAt}))}'>
      <p class="tile-h">${f("clock",18)} <span data-open-text>${e(p.hoursTitle)}</span></p>
      <ul class="hrs">${c.map(u=>{var z;return`<li><span>${e(I(((z=u.days)!=null?z:[]).map(Number),n.days))}</span><b>${e(u.open)}\u2013${e(u.close)}</b></li>`}).join("")}</ul>
      ${d?`<p class="small">${f("bolt",14)} ${e(p.emergency.replace("{price}",o(d)))}</p>`:""}
    </div>
    ${h.map((u,z)=>`<div class="tile tile--stat${z?" tile--stat2":""}"><b>${e(s(u.value))}</b><span>${e(s(u.label))}</span></div>`).join("")}
    ${v.length?`<div class="tile tile--tools"><p class="tile-h">${f("pin",16)} ${e(p.areas)}</p><ul>${v.map(u=>`<li>${e(u)}</li>`).join("")}</ul></div>`:""}
  </div>
</section>`}function Le({t:a,L:t,url:n,money:s,jobs:i}){if(!i.length)return"";let o=a.svc;return`<section class="section section--soft" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="sv-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <ul class="bento bento--jobs">${i.map(r=>{var l,d,p;return`<li class="tile tile--job${r.badge?" is-hot":""}${r.image?" has-img":""}">
      ${r.image?`<img sizes="${G.card}" src="${e(j(n,r.image))}" alt="" width="800" height="600" loading="lazy">`:""}
      <div class="pkg-in">
        <p class="pkg-top"><span class="grp-tag">${e((p=(d=o.groups)==null?void 0:d[(l=r.group)!=null?l:"repair"])!=null?p:"")}</span>${t(r.badge)?`<span class="tag">${e(t(r.badge))}</span>`:""}</p>
        <h3>${e(t(r.name))}</h3>
        <p class="pkg-price"><span>${e(o.priceFrom)}</span> <b>${e(s(r.price))}</b>${t(r.time)?`<small>${f("clock",14)} ${e(t(r.time))}</small>`:""}</p>
        ${A(t(r.includes)).length?`<ul class="ticks">${A(t(r.includes)).map(h=>`<li>${f("check",14)} ${e(h)}</li>`).join("")}</ul>`:""}
        <a class="btn btn--line btn--sm" href="#book" data-pick-job="${e(t(r.name))}">${e(o.book)}</a>
      </div>
    </li>`}).join("")}</ul>
  </div>
</section>`}function Ve({site:a,t,L:n,url:s,money:i,door:o}){var w,y;if(!o.sizes.length||!o.materials.length)return"";let r=t.door,l=o.sizes[0],d=o.materials[0],p=o.insulation[0],h=Ce({w:l.w,h:l.h,rate:d.price,ins:(w=p==null?void 0:p.price)!=null?w:0,install:o.install}),x={sizes:o.sizes.map(c=>({id:c.id,w:+c.w,h:+c.h})),materials:o.materials.map(c=>({id:c.id,n:n(c.name),rate:c.price})),insulation:o.insulation.map(c=>({id:c.id,n:n(c.name),rate:c.price})),windows:o.windows,opener:o.opener,haul:o.haul,install:o.install,maxW:o.maxW,maxH:o.maxH},v=c=>n(c.label)||`${c.w} \xD7 ${c.h} ft`,k=(c,M,S)=>M?`<label class="chk"><input type="checkbox" name="${c}" data-x="${c}"><span>${e(S)}</span><b>+${e(i(M))}</b></label>`:"";return`<section class="section" id="door" aria-labelledby="dr-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(r.kicker)}</p><h2 id="dr-title" class="h2">${e(r.title)}</h2><p class="lead">${e(r.text)}</p></div>
    <div class="bento bento--calc">
      <form class="tile tile--form" data-door novalidate data-d='${e(JSON.stringify(x))}'>
        <fieldset class="opts"><legend>${e(r.size)}</legend>
          ${o.sizes.map((c,M)=>`<label class="opt"><input type="radio" name="size" value="${e(c.id)}"${M?"":" checked"}><span><b>${e(v(c))}</b>${n(c.label)?`<small>${e(`${c.w} \xD7 ${c.h} ft`)}</small>`:""}</span></label>`).join("")}
          <label class="opt"><input type="radio" name="size" value="custom"><span><b>${e(r.custom)}</b><small>${e(r.customHint)}</small></span></label>
        </fieldset>
        <div class="wh" data-custom hidden>
          <label><span>${e(r.width)}</span><input type="number" name="w" min="6" max="${o.maxW}" step="0.5" value="${l.w}" inputmode="decimal"></label>
          <label><span>${e(r.height)}</span><input type="number" name="h" min="6" max="${o.maxH}" step="0.5" value="${l.h}" inputmode="decimal"></label>
          <p class="small muted wide" data-wh-err hidden>${e(r.range.replace("{w}",o.maxW).replace("{h}",o.maxH))}</p>
        </div>
        <fieldset class="opts opts--mat"><legend>${e(r.material)}</legend>
          ${o.materials.map((c,M)=>`<label class="opt opt--mat"><input type="radio" name="mat" value="${e(c.id)}"${M?"":" checked"}>${c.image?`<img src="${e(j(s,c.image))}" alt="" width="320" height="240" loading="lazy">`:""}<span><b>${e(n(c.name))}</b><small>${e(r.perFt.replace("{price}",i(c.price)))}${n(c.note)?` \xB7 ${e(n(c.note))}`:""}</small></span></label>`).join("")}
        </fieldset>
        ${o.insulation.length?`<label class="sel"><span>${e(r.insulation)}</span><select name="ins">${o.insulation.map(c=>`<option value="${e(c.id)}">${e(n(c.name))}${c.price?` \xB7 +${e(r.perFt.replace("{price}",i(c.price)))}`:""}</option>`).join("")}</select></label>`:""}
        <div class="chks">${k("windows",o.windows,r.windows)}${k("opener",o.opener,r.opener)}${k("haul",o.haul,r.haul)}</div>
      </form>
      <div class="tile tile--result" aria-live="polite" data-door-out>
        <p class="tile-h">${f("doc",18)} ${e(r.result)}</p>
        <div class="door-pic" aria-hidden="true"><span data-pic style="aspect-ratio:${l.w}/${l.h}"><i></i><i></i><i></i><i></i></span></div>
        <p class="r-hours"><b data-o-size>${e(`${l.w} \xD7 ${l.h} ft`)}</b> <span data-o-area data-tpl="${e(r.area)}">${e(r.area.replace("{n}",h.area))}</span></p>
        <dl class="lines">
          <div><dt>${e(r.panel)}</dt><dd data-o-panel>${e(i(h.panel))}</dd></div>
          <div><dt>${e(r.addons)}</dt><dd data-o-extras>${e(i(h.extras-o.install))}</dd></div>
          ${o.install?`<div><dt>${e(r.install)}</dt><dd>${e(i(o.install))}</dd></div>`:""}
        </dl>
        <p class="sum"><span>${e(r.total)}</span><b data-o-total>${e(i(h.total))}</b></p>
        <p class="small">${e(n((y=a.door)==null?void 0:y.note)||r.note)}</p>
        <a class="btn btn--accent btn--full" href="#book" data-use-door>${f("calendar",18)} ${e(r.use)}</a>
      </div>
    </div>
  </div>
</section>`}function Ae({site:a,t,L:n,money:s,jobs:i,lang:o}){var y;let r=a.springs;if(!r)return"";let l=t.spring,d=((y=r.ratings)!=null?y:[1e4]).map(Number).filter(Boolean),p=Number(r.rating)||d[0],h=Number(r.perDay)||4,x=Number(r.years)||5,v=Te({rating:p,perDay:h,years:x}),k=i.find(c=>c.id===r.job),w=c=>new Intl.NumberFormat(o).format(c);return`<section class="section section--ink" id="springs" aria-labelledby="sp-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(l.kicker)}</p><h2 id="sp-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p></div>
    <div class="bento bento--spring">
      <form class="tile tile--sform" data-spring novalidate data-l='${e(JSON.stringify({used:l.used,left:l.left,ok:l.ok,soon:l.soon,over:l.over,never:l.never}))}'>
        <label class="sel"><span>${e(l.rating)}</span><select name="rating">${d.map(c=>`<option value="${c}"${c===p?" selected":""}>${e(l.cycles.replace("{n}",w(c)))}</option>`).join("")}</select></label>
        <label class="sel"><span>${e(l.perDay)}</span><span class="stepper"><button type="button" data-step="-1" aria-label="\u2212">${f("minus",16)}</button><input name="perDay" type="number" min="0" max="30" step="1" value="${h}" inputmode="numeric"><button type="button" data-step="1" aria-label="+">${f("plus",16)}</button></span></label>
        <label class="sel"><span>${e(l.years)}</span><span class="stepper"><button type="button" data-step="-1" aria-label="\u2212">${f("minus",16)}</button><input name="years" type="number" min="0" max="40" step="1" value="${x}" inputmode="numeric"><button type="button" data-step="1" aria-label="+">${f("plus",16)}</button></span></label>
        <p class="small">${e(l.hint)}</p>
      </form>
      <div class="tile tile--sout" aria-live="polite">
        <div class="gauge" aria-hidden="true"><span data-s-bar style="width:${v.pct}%"></span></div>
        <p class="r-hours"><b data-s-pct>${v.pct}%</b> <span data-s-used>${e(l.used.replace("{n}",w(v.used)).replace("{max}",w(p)))}</span></p>
        <p class="lvl lvl--${v.status==="ok"?"ok":v.status==="soon"?"soon":"stop"}" data-s-status>${e(l[v.status])}</p>
        <p data-s-left>${e(v.left==null?l.never:v.status==="over"?"":l.left.replace("{n}",v.left))}</p>
        ${k?`<p class="sum"><span>${e(n(k.name))}</span><b>${e(s(k.price))}</b></p>
        <a class="btn btn--accent btn--full" href="#book" data-pick-job="${e(n(k.name))}">${f("calendar",18)} ${e(l.book)}</a>`:""}
        <p class="small">${e(l.note)}</p>
      </div>
    </div>
  </div>
</section>`}function Be({site:a,t,L:n}){var i;let s=((i=a.steps)!=null?i:[]).filter(o=>n(o==null?void 0:o.title));return s.length?`<section class="section" id="process" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.steps.kicker)}</p><h2 id="st-title" class="h2">${e(t.steps.title)}</h2></div>
    <ol class="bento bento--steps">${s.map((o,r)=>{var l;return`<li class="tile tile--step"><span class="n">${String(r+1).padStart(2,"0")}</span>${f((l=o.icon)!=null?l:"check",24)}<b>${e(n(o.title))}</b><p>${e(n(o.text))}</p></li>`}).join("")}</ol>
  </div>
</section>`:""}function Fe({site:a,t,L:n,url:s}){var o;let i=((o=a.promises)!=null?o:[]).filter(r=>n(r==null?void 0:r.title));return i.length?`<section class="section section--soft" id="promise" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(t.promises.title)}</h2>${n(a.license)?`<p class="lead">${f("shield",16)} ${e(n(a.license))}</p>`:""}</div>
    <div class="bento bento--promise">
      ${a.promiseImage?`<div class="tile tile--pimg"><img sizes="${G.card}" src="${e(j(s,a.promiseImage))}" alt="" width="800" height="800" loading="lazy"></div>`:""}
      ${i.map(r=>{var l;return`<div class="tile tile--promise">${f((l=r.icon)!=null?l:"shield",26)}<b>${e(n(r.title))}</b><p class="muted">${e(n(r.text))}</p></div>`}).join("")}
    </div>
  </div>
</section>`:""}function He({site:a,t,L:n,lang:s}){let i=he(a,t,s,"btn btn--line"),o=me(a);return a.showReviews===!1||!o.length&&!i?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${fe(o,s,"reviews",r=>`<figure class="review">
      <p class="stars" aria-label="${e(r.rating)}/5">${Array.from({length:5},(l,d)=>`<span class="${d<r.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(r.text))}</blockquote>
      <figcaption>${e(r.name)}${n(r.bought)?`<small>${e(n(r.bought))}</small>`:""}${ge(r,s)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function Oe({site:a,t,L:n}){var i;let s=((i=a.faq)!=null?i:[]).filter(o=>n(o==null?void 0:o.q));return s.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${s.map((o,r)=>`<details${r===0?" open":""}><summary>${e(n(o.q))}</summary><p>${e(n(o.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ge(a){var c,M,S;let{site:t,t:n,L:s,channels:i,gform:o,market:r,jobs:l,money:d,afterHours:p}=a,h=n.book,x=(c=t.contact)!=null?c:{},v=n.orderText.replace(/\{\w+\}/g,"\u2026"),k=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",w=m=>i.map(($,D)=>{var u;return`<button type="submit" class="btn ${m!=null?m:D?"btn--line":"btn--accent"} btn--lg" data-channel="${e($)}" data-href="${e(R($,x,v))}">${f($,18)} ${e($==="phone"?h.call:h.send.replace("{channel}",(u=n.via[$])!=null?u:$))}</button>`}).join(""),y=((M=t.hours)!=null?M:[]).filter(m=>m==null?void 0:m.open);return`<section class="section" id="book" aria-labelledby="br-title">
  <div class="wrap bento bento--survey">
    <form class="tile tile--order" data-book${k} data-text="${e(n.orderText)}" data-market="${e(`${r.id.toUpperCase()} \xB7 ${r.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="kicker">${e(h.kicker)}</p>
        <h2 id="br-title" class="h2">${e(h.title)}</h2>
        <p class="muted">${e(h.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(h.newDoor)}</span><b data-cfg-text></b></p>
        <div class="fields">
          <label class="wide"><span>${e(h.job)}</span><select name="job" data-job>${l.map(m=>`<option>${e(s(m.name))}</option>`).join("")}<option value="door">${e(h.newDoor)}</option><option value="">${e(h.notSure)}</option></select></label>
          <label><span>${e(h.day)}</span><select name="day" data-day><option value="">${e(h.dayAsk)}</option></select><noscript><input name="date" type="date"></noscript></label>
          <label><span>${e(h.window)}</span><select name="window">${((S=t.windows)!=null?S:[]).map(m=>`<option>${e(m)}</option>`).join("")}</select></label>
          ${p?`<label class="chk wide"><input type="checkbox" name="urgent" data-urgent><span>${e(h.urgent)}</span><b>+${e(d(p))}</b></label>`:""}
          <label class="wide"><span>${e(h.address)} *</span><input name="address" autocomplete="street-address" required maxlength="160"></label>
          <label><span>${e(h.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(h.phone)} *</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
          <label class="wide"><span>${e(h.note)}</span><textarea name="note" rows="3" maxlength="1200" placeholder="${e(h.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(h.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-order-submit>${f("calendar",18)} ${e(h.submit)}</button>
        <noscript><p>${i.map(m=>{var $;return`<a href="${e(R(m,x,v))}" ${W(m)}>${e(($=n.via[m])!=null?$:m)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${o?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${f(o?"check":"arrow",22)} ${e(o?h.done:h.stepTitle)}</p>
        <p>${e(o?h.doneText:h.stepText)}</p>
        <div class="buy">${w(o?"btn--line":void 0)}</div>
        ${o?"":`<button type="button" class="link back" data-edit>${e(h.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <div class="tile tile--visit">
      <h3>${e(n.visit.title)}</h3>
      ${y.map(m=>{var $;return`<p class="addr">${f("clock",18)} ${e(I((($=m.days)!=null?$:[]).map(Number),n.days))} \xB7 ${e(m.open)}\u2013${e(m.close)}</p>`}).join("")}
      ${s(x.address)?`<p class="addr">${f("pin",18)} ${e(s(x.address))}</p>`:""}
      ${x.phone?`<p class="addr">${f("phone",18)} <a href="tel:${N(x.phone)}">${e(x.phone)}</a></p>`:""}
      <div class="actions">${i.map(m=>{var $;return`<a class="btn btn--line btn--sm" href="${e(R(m,x))}" ${W(m)}>${f(m,16)} ${e(($=n.via[m])!=null?$:m)}</a>`}).join("")}</div>
    </div>
  </div>
</section>`}function Ie({site:a,t,L:n,market:s}){var r,l;let i=(r=a.contact)!=null?r:{},o=Object.entries((l=a.social)!=null?l:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p>${n(a.license)?`<p class="small muted">${e(n(a.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${i.phone?`<li><a href="tel:${N(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${n(i.address)?`<li>${e(n(i.address))}</li>`:""}</ul></div>
    ${o.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${o.map(([d,p])=>`<li><a href="${e(p)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ve(a,t,s.lang)}</div>
</footer>`}function We({site:a,market:t,L:n,abs:s,jobs:i}){var r;let o=(r=a.contact)!=null?r:{};return{"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:a.name,url:s(`${t.id}/`),...a.heroImage?{image:s(E(a.heroImage))}:{},description:n(a.intro),telephone:o.phone,email:o.email,...n(o.address)?{address:n(o.address)}:{},areaServed:A(n(a.areas)),makesOffer:i.map(l=>({"@type":"Offer",name:n(l.name),price:l.price,priceCurrency:t.currency}))}}var Ue=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{Ce as doorQuote,ra as renderSite,Te as springLife};
