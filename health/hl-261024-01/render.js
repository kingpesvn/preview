var ge={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>ge[t]);function I(a,t,n="vi"){var r,o,i;return a==null?"":typeof a!="object"?String(a):(i=(o=(r=a[t])!=null?r:a[n])!=null?o:Object.values(a)[0])!=null?i:""}var fe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},U=a=>{var t;return(t=fe[a])!=null?t:"en-US"};function ve(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function W(a,t){var r,o;if(t.default)return a.basePrice;let n=(o=(r=a.prices)==null?void 0:r[t.id])!=null?o:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ve(a.basePrice*t.rate,t.rounding)}var be=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Z(a,t){let n={style:"currency",currency:t.currency};return be.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(U(t.lang),n).format(a)}function Y(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var F=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,L=(a,t)=>{let n=F(t);return n==null?t:a(n)},T=(a="")=>String(a).replace(/\D/g,"");function A(a,t,n=""){switch(a){case"phone":return`tel:${T(t.phone)}`;case"zalo":return`https://zalo.me/${T(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${T(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var _=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,ye=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function X(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[o,i]of t.searchParams){if(!/^entry\.\d+$/.test(o))continue;let s=i.trim().replace(/^\{|\}$/g,"").toLowerCase();ye.includes(s)&&(r[s]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var K={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var $e={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(a,t=20,n="")=>{var r;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=$e[a])!=null?r:""}</svg>`},O=[1,2,3,4,5,6,0],ke=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ee(a,t){let n=a.map(o=>O.indexOf(o)).sort((o,i)=>o-i);return n.every((o,i)=>i===0||o===n[i-1]+1)&&n.length>2?`${t[O[n[0]]]} \u2013 ${t[O[n.at(-1)]]}`:n.map(o=>t[O[o]]).join(", ")}var te=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>ke[n]),opens:t.open,closes:t.close}));function ae(a){var n,r;return(r=(n=new Intl.NumberFormat(U(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:n.value)!=null?r:a.currency}var H=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',ne=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,J=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},Q={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},xe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Me=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&xe.test(n.hostname)?n.href:""}catch{return""}},oe=(a,t,n,r="btn btn--line")=>{var s;let o=Me(a);if(!o)return"";let i=typeof t.reviews=="object"&&((s=t.reviews)==null?void 0:s.google)||Q[n]||Q.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${g("star",16)} ${e(i)}</a></p>`},G={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ie=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function se(a,t){var i,s,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=a==null?void 0:a.date)!=null?i:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((c=re[t])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(a.date)}">${e(o)}</time>`}function we(a,t){var s,c;let n=a.filter(d=>d.rating>=1&&d.rating<=5);if(n.length<2)return"";let r=n.reduce((d,u)=>d+Number(u.rating),0)/n.length,o=(s=G[t])!=null?s:G.en,i=new Intl.NumberFormat((c=re[t])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(a.length)))}</span></p>`}function le(a,t,n,r){var s;if(!a.length)return"";let o=(s=G[t])!=null?s:G.en,i=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?o.prev:o.next)}">${g("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${we(a,t)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(r).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${De}`}var De=`<style>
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
upd()}})()<\/script>`;var ce=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function pe({site:a,markets:t,url:n,abs:r}){var s;let o=(s=t.find(c=>c.default))!=null?s:t[0],i=t.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${t.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${r(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(i)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Se="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&family=Be+Vietnam+Pro:wght@400;500;600&display=swap",de=6,he=30;function ze(a,t){var n;return((n=a.products)!=null?n:[]).map(r=>{var o;return{...r,variants:((o=r.variants)!=null?o:[]).map(i=>({...i,price:W(i,t)})).filter(i=>i.price!=null)}}).filter(r=>r.variants.length>0).map(r=>({...r,from:Math.min(...r.variants.map(o=>o.price))}))}var Pe=a=>String(a).replace(/^((BS|ThS|TS|PGS|CKI|CKII|Dr|Mr|Ms)\.?\s+)+/i,"").split(/\s+/).filter(Boolean).slice(-2).map(t=>t[0]).join("").toUpperCase(),R=a=>{let t=/^(\d{1,2}):(\d{2})$/.exec(String(a!=null?a:""));return t?+t[1]*60+ +t[2]:null},Ne=a=>`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`,ue=a=>String(a!=null?a:"").split(`
`).map(t=>t.trim()).filter(Boolean);function ot({site:a,catalog:t,i18n:n,template:r,basePath:o="/",siteUrl:i=a.domain}){var m,v,$,k;let s=Y(o),c=b=>new URL(s(b),i).href,d=t.markets,u=X(a.orderForm),l=u&&!u.error?u:null,h=[];for(let b of d){let x=b.lang,w=(v=(m=n[x])!=null?m:n.en)!=null?v:n.vi,z=M=>I(M,x,"en"),P=ze(t,b),D=(k=($=a.orderChannels)==null?void 0:$[b.id])!=null?k:["phone"],N=M=>Z(M,b),j=a.examFee?W(a.examFee,b):null,S={site:a,catalog:t,market:b,markets:d,lang:x,t:w,L:z,url:s,abs:c,channels:D,money:N,items:P,template:r,gform:l,fee:j};h.push({path:`${b.id}/index.html`,html:je(S)})}return h.push({path:"index.html",html:pe({site:a,markets:d,url:s,abs:c})}),h}function je(a){var x,w,z,P,D,N,j,S,M,q,E;let{site:t,market:n,markets:r,lang:o,t:i,L:s,url:c,abs:d,channels:u}=a,l=`${t.name} \xB7 ${s(t.tagline)}`,h=(x=t.theme)!=null?x:{},m=["primary","ink","bg","surface","soft","accent"].filter(f=>h[f]).map(f=>`--${f}:${h[f]}`).join(";"),v=(w=r.find(f=>f.default))!=null?w:r[0],$=r.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:c(`${f.id}/`)})),k=(z=t.contact)!=null?z:{},b=t.heroImage||((D=(P=a.catalog.categories)==null?void 0:P.find(f=>f.image))==null?void 0:D.image);return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(l)}</title>
<meta name="description" content="${e(s(t.intro))}">
<link rel="canonical" href="${d(`${n.id}/`)}">
${r.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${d(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${v.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(l)}">
<meta property="og:description" content="${e(s(t.intro))}">
<meta property="og:url" content="${d(`${n.id}/`)}">
${b?`<meta property="og:image" content="${e(d(F(b)))}">`:""}
<meta property="og:site_name" content="${e(t.name)}">
<meta name="theme-color" content="${e((N=h.bg)!=null?N:"#FAFAF7")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Se}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${m}}</style>
${_(Ie(a))}${((j=t.faq)!=null?j:[]).length?_(Ue(a)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify($))}' data-copied="${e(i.copied)}" data-wa="${e(T((S=k.whatsapp)!=null?S:""))}" data-email="${e((M=k.email)!=null?M:"")}" data-tz="${e((q=t.timezone)!=null?q:"Asia/Ho_Chi_Minh")}">
<a class="skip" href="#main">${e(i.skip)}</a>
${ne(i)}
${s(t.announcement)?`<p class="announce">${e(s(t.announcement))}</p>`:""}
${Ce(a)}
<main id="main">
${[Te,Le,Re,qe,Ee,Ae,Ve,Be,Fe,Oe,Ge].map(f=>f(a)).join(`
`)}
</main>
${He(a)}
<nav class="dock" aria-label="${e(i.nav.book)}">
  <a href="${e(A(u[0],k))}" ${H(u[0])}>${g(u[0],20)}<span>${e((E=i.via[u[0]])!=null?E:u[0])}</span></a>
  <a class="primary" href="#book">${g("calendar",20)}<span>${e(i.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Ce({site:a,market:t,markets:n,t:r,url:o}){let i=[["#concerns",r.nav.concerns],["#services",r.nav.services],["#team",r.nav.team],["#visit",r.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${o(`${t.id}/`)}">
      ${a.logo?`<img src="${e(L(o,a.logo))}" alt="" width="36" height="36">`:'<span class="brand-mark" aria-hidden="true"></span>'}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([s,c])=>`<a href="${s}">${e(c)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${g("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(ae(t))}</span></span></summary>
        <ul>${n.map(s=>`<li><a href="${o(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===t.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--primary btn--sm hide-sm" href="#book">${e(r.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(r.nav.openMenu)}">${g("menu",22)}</summary>
        <nav aria-label="Menu">${i.map(([s,c])=>`<a href="${s}">${e(c)}</a>`).join("")}<a href="#book">${e(r.nav.book)}</a></nav>
      </details>
    </div>
  </div>
</header>`}function Te(a){var u;let{site:t,t:n,L:r,url:o,money:i,fee:s}=a,c=t.heroImage,d=((u=t.stats)!=null?u:[]).filter(l=>l==null?void 0:l.value);return`<section class="hero">
  <div class="wrap hero-copy">
    ${r(t.heroKicker)?`<p class="kicker">${e(r(t.heroKicker))}</p>`:""}
    <h1>${e(r(t.tagline))}</h1>
    <div class="hero-side">
      <p class="lead">${e(r(t.intro))}</p>
      <div class="actions">
        <a class="btn btn--primary btn--lg" href="#book">${e(n.hero.book)} ${g("arrow",18)}</a>
        <a class="btn btn--line btn--lg" href="#services">${e(n.hero.menu)}</a>
      </div>
      <div class="hero-meta">${s!=null?`<span>${e(n.hero.fee.replace("{price}",i(s)))}</span>`:""}${J(t,n)}</div>
    </div>
  </div>
  ${c?`<div class="wrap"><img class="hero-img" src="${e(L(o,c))}" alt="" width="1600" height="680" fetchpriority="high"></div>`:""}
  ${d.length?`<ul class="wrap stats">${d.map(l=>`<li><b>${e(r(l.value))}</b><span>${e(r(l.label))}</span></li>`).join("")}</ul>`:""}
</section>`}function Le({site:a,t,L:n,items:r}){var i;let o=((i=a.concerns)!=null?i:[]).filter(s=>(s==null?void 0:s.id)&&n(s.label));return o.length?`<section class="section" id="concerns" aria-labelledby="con-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.concerns.kicker)}</p><h2 id="con-title" class="h2">${e(t.concerns.title)}</h2></div>
    <ol class="con">${o.map((s,c)=>{let d=r.filter(l=>{var h;return((h=l.concerns)!=null?h:[]).includes(s.id)}),u=ue(n(s.signs));return`<li><details>
      <summary><span class="n">${String(c+1).padStart(2,"0")}</span><span class="con-label">${e(n(s.label))}</span><span class="plus" aria-hidden="true"></span></summary>
      <div class="con-body">
        <p>${e(n(s.text))}</p>
        ${u.length?`<div><p class="mini">${e(t.concerns.signs)}</p><ul class="signs">${u.map(l=>`<li>${e(l)}</li>`).join("")}</ul></div>`:""}
        ${d.length?`<div><p class="mini">${e(t.concerns.related)}</p><p class="rel">${d.map(l=>`<a href="#s-${e(l.id)}">${e(n(l.name))}</a>`).join("")}</p></div>`:""}
        <a class="link" href="#book" data-concern="${e(s.id)}">${e(t.concerns.book)} ${g("arrow",16)}</a>
      </div>
    </details></li>`}).join("")}</ol>
  </div>
</section>`:""}function Re(a){var l;let{catalog:t,items:n,t:r,L:o,url:i,money:s}=a;if(!n.length)return"";let c=((l=t.categories)!=null?l:[]).filter(h=>n.some(m=>m.category===h.id)),d=n.filter(h=>!c.some(m=>m.id===h.category)),u=(h,m)=>`<div class="grp" id="g-${e(h.id)}">
      <div class="grp-head">
        <h3>${e(o(h.name))}</h3>
        ${h.image?`<img sizes="${K.wide}" src="${e(L(i,h.image))}" alt="" width="800" height="500" loading="lazy">`:""}
      </div>
      <ul class="rows">${m.map(v=>`<li class="srow" id="s-${e(v.id)}">
        <div class="row-main">
          <h4>${e(o(v.name))}${o(v.badge)?` <span class="tag">${e(o(v.badge))}</span>`:""}</h4>
          <p>${e(o(v.description))}</p>
          ${o(v.sessions)?`<p class="sess">${g("calendar",15)} ${e(o(v.sessions))}</p>`:""}
        </div>
        <dl class="row-price">${v.variants.map($=>`<div><dt>${e(o($.label))}</dt><dd>${e(s($.price))}</dd></div>`).join("")}</dl>
        <a class="link" href="#book" data-book="${e(v.id)}">${e(r.services.book)} ${g("arrow",16)}</a>
      </li>`).join("")}</ul>
    </div>`;return`<section class="section section--soft" id="services" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(r.services.kicker)}</p><h2 id="svc-title" class="h2">${e(r.services.title)}</h2><p class="lead">${e(r.services.text)}</p></div>
    ${c.length>1?`<nav class="jump" aria-label="${e(r.services.title)}">${c.map(h=>`<a href="#g-${e(h.id)}">${e(o(h.name))}</a>`).join("")}</nav>`:""}
    ${c.map(h=>u(h,n.filter(m=>m.category===h.id))).join("")}
    ${d.length?u({id:"other",name:r.services.other},d):""}
  </div>
</section>`}function qe({site:a,t,L:n}){var o;let r=((o=a.steps)!=null?o:[]).filter(i=>n(i==null?void 0:i.title));return r.length?`<section class="section" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.steps.kicker)}</p><h2 id="steps-title" class="h2">${e(t.steps.title)}</h2></div>
    <ol class="steps">${r.map((i,s)=>`<li><span class="n">${s+1}</span><b>${e(n(i.title))}</b>${n(i.text)?`<p>${e(n(i.text))}</p>`:""}</li>`).join("")}</ol>
  </div>
</section>`:""}function Ee({site:a,t,L:n}){var o;let r=((o=a.team)!=null?o:[]).filter(i=>i==null?void 0:i.name);return r.length?`<section class="section section--soft" id="team" aria-labelledby="team-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.team.kicker)}</p><h2 id="team-title" class="h2">${e(t.team.title)}</h2></div>
    <ul class="team">${r.map(i=>`<li><span class="ava" aria-hidden="true">${e(Pe(i.name))}</span><div><b>${e(i.name)}</b><span>${e(n(i.role))}</span>${i.years?`<span class="yrs">${e(t.team.years.replace("{n}",i.years))}</span>`:""}${n(i.skills)?`<small>${e(n(i.skills))}</small>`:""}</div><a class="link" href="#book" data-doctor="${e(i.name)}">${e(t.team.book)} ${g("arrow",16)}</a></li>`).join("")}</ul>
  </div>
</section>`:""}function Ae({site:a,t,L:n}){let r=ue(n(a.aftercare));return r.length?`<section class="section" aria-labelledby="care-title">
  <div class="wrap care">
    <h2 id="care-title" class="h2">${e(t.care.title)}</h2>
    <ol>${r.map(o=>`<li>${e(o)}</li>`).join("")}</ol>
  </div>
</section>`:""}function Ve(a){var S,M,q,E,f;let{site:t,items:n,t:r,L:o,money:i,channels:s,gform:c,market:d,fee:u}=a,l=r.book,h=Number((S=t.booking)==null?void 0:S.step)||20,m=((M=t.hours)!=null?M:[]).filter(p=>R(p.open)!=null&&R(p.close)!=null),v=m.length?Math.min(...m.map(p=>R(p.open))):480,$=m.length?Math.max(...m.map(p=>R(p.close))):1200,k=[];for(let p=v;p+he<=$;p+=h)k.push(Ne(p));let b=((q=t.concerns)!=null?q:[]).filter(p=>(p==null?void 0:p.id)&&o(p.label)),x=((E=t.team)!=null?E:[]).filter(p=>p==null?void 0:p.name),w=r.orderText.replace(/\{\w+\}/g,"\u2026"),z=c?` data-gform="${e(c.action)}" data-gmap='${e(JSON.stringify(c.fields))}'`:"",P=p=>s.map((y,C)=>{var V,B;return`<button type="submit" class="btn ${p!=null?p:C?"btn--line":"btn--primary"} btn--lg" data-channel="${e(y)}" data-href="${e(A(y,(V=t.contact)!=null?V:{},w))}">${g(y,18)} ${e(y==="phone"?l.call:l.send.replace("{channel}",(B=r.via[y])!=null?B:y))}</button>`}).join(""),D=(p,y,C=0)=>y.map(([V,B],me)=>`<label class="opt"><input type="radio" name="${p}" value="${e(V)}"${me===C?" checked":""}><span>${e(B)}</span></label>`).join(""),N=m.map(p=>({d:p.days,o:R(p.open),c:R(p.close)})),j=n.map(p=>{var y;return{id:p.id,name:o(p.name),concerns:(y=p.concerns)!=null?y:[]}});return`<section class="section section--dark" id="book" aria-labelledby="book-title">
  <div class="wrap book">
    <div class="book-intro">
      <p class="kicker">${e(l.kicker)}</p>
      <h2 id="book-title" class="h2">${e(l.title)}</h2>
      <p class="lead">${e(l.text)}</p>
      <ul class="book-points">${l.points.map(p=>`<li>${g("check",18)} ${e(p)}</li>`).join("")}</ul>
      ${u!=null?`<p class="fee"><span>${e(l.fee)}</span><b>${e(i(u))}</b></p>`:""}
    </div>
    <form class="order" data-book-form${z} data-svc='${e(JSON.stringify(j))}' data-hours='${e(JSON.stringify(N))}' data-step="${h}" data-exam="${he}" data-lead="${Number((f=t.booking)==null?void 0:f.lead)||60}" data-text="${e(r.orderText)}" data-market="${e(`${d.id.toUpperCase()} \xB7 ${d.currency}`)}" data-fee="${e(u!=null?i(u):"")}" novalidate>
      <div class="order-fields">
        <div class="fields">
          ${b.length?`<label><span>${e(l.concern)}</span><select name="concern" data-concern-sel><option value="">${e(l.notSure)}</option>${b.map(p=>`<option value="${e(p.id)}">${e(o(p.label))}</option>`).join("")}</select></label>`:""}
          <label><span>${e(l.service)}</span><select name="service" data-service-sel><option value="">${e(l.examFirst)}</option>${n.map(p=>`<option value="${e(p.id)}">${e(o(p.name))}</option>`).join("")}</select></label>
        </div>
        <fieldset class="opts"><legend>${e(l.visit)}</legend><div class="row">${D("visit",[[l.first,l.first],[l.followUp,l.followUp]])}</div></fieldset>
        ${x.length?`<fieldset class="opts"><legend>${e(l.doctor)}</legend><div class="row">${D("doctor",[[l.anyDoctor,l.anyDoctor],...x.map(p=>[p.name,p.name])])}</div></fieldset>`:""}
        <div class="fields">
          <label><span>${e(l.date)} *</span><input name="date" type="date" required data-date></label>
          <label><span>${e(l.time)} *</span><select name="time" required data-time>${k.map(p=>`<option>${p}</option>`).join("")}</select></label>
        </div>
        <p class="small" data-time-note data-none="${e(l.noTime)}" data-closed="${e(l.closedDay)}" hidden></p>
        <div class="fields">
          <label><span>${e(l.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(l.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label><span>${e(l.age)}</span><input name="age" type="number" inputmode="numeric" min="0" max="120"></label>
          <label class="wide"><span>${e(l.note)}</span><textarea name="note" rows="3" placeholder="${e(l.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(l.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${e(l.submit)} ${g("arrow",18)}</button></div>
        <noscript><p>${s.map(p=>{var y,C;return`<a href="${e(A(p,(y=t.contact)!=null?y:{},w))}" ${H(p)}>${e((C=r.via[p])!=null?C:p)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${c?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${g(c?"check":"arrow",22)} ${e(c?l.done:l.stepTitle)}</p>
        <p>${e(c?l.doneText:l.stepText)}</p>
        <div class="buy">${P(c?"btn--line":void 0)}</div>
        ${c?"":`<button type="button" class="link back" data-edit>${e(l.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
  ${o(t.disclaimer)?`<p class="wrap disclaimer">${g("shield",16)} ${e(o(t.disclaimer))}</p>`:""}
</section>`}function Be({site:a,t,url:n}){var o;let r=((o=a.album)!=null?o:[]).filter(i=>i==null?void 0:i.image);return r.length?`<section class="section" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.album.kicker)}</p><h2 id="album-title" class="h2">${e(t.album.title)}</h2></div>
    <ul class="album" data-album>${r.map((i,s)=>`<li${s>=de?' class="is-more"':""}><a href="${e(L(n,i.image))}" data-zoom="${s}"><img sizes="${K.card}" src="${e(L(n,i.image))}" alt="" width="800" height="600" loading="lazy"></a></li>`).join("")}</ul>
    ${r.length>de?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(t.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(t.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(t.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(t.album.prev)}">${g("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(t.album.next)}">${g("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function Fe({site:a,t,L:n,lang:r}){let o=oe(a,t,r,"btn btn--line"),i=ie(a);return a.showReviews===!1||!i.length&&!o?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${le(i,r,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(c,d)=>`<span class="${d<s.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(s.text))}</blockquote>
      <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${se(s,r)}</figcaption>
    </figure>`)}${o}
  </div>
</section>`}function Oe({site:a,t,L:n}){var o;let r=((o=a.faq)!=null?o:[]).filter(i=>n(i==null?void 0:i.q));return r.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${r.map((i,s)=>`<details${s===0?" open":""}><summary>${e(n(i.q))}</summary><p>${e(n(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ge({site:a,t,L:n,channels:r}){var c,d,u;let o=(c=a.contact)!=null?c:{},i=encodeURIComponent((d=o.mapQuery)!=null?d:n(o.address)),s=l=>l.length===7?t.visit.everyDay:ee(l,t.days);return`<section class="section section--soft" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(t.visit.title)}</h2>
      ${J(a,t)}
      ${((u=a.hours)!=null?u:[]).length?`<table class="hours"><tbody>${a.hours.map(l=>`<tr><th scope="row">${e(s(l.days))}</th><td>${e(l.open)} \u2013 ${e(l.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(o.address)?`<p class="addr">${g("pin",18)} ${e(n(o.address))}</p>`:""}
      <div class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${i}" target="_blank" rel="noopener">${e(t.visit.directions)} ${g("arrow",16)}</a>
        ${r.map(l=>{var h;return`<a class="btn btn--line" href="${e(A(l,o))}" ${H(l)}>${g(l,18)} ${e((h=t.via[l])!=null?h:l)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function He({site:a,t,L:n,market:r}){var s,c;let o=(s=a.contact)!=null?s:{},i=Object.entries((c=a.social)!=null?c:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p>${n(a.license)?`<p class="muted small">${e(n(a.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${o.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${T(o.phone)}">${e(o.phone)}</a></li>`:""}
      ${o.email?`<li><a href="mailto:${e(o.email)}">${e(o.email)}</a></li>`:""}
      ${n(o.address)?`<li>${e(n(o.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${i.map(([d,u])=>`<li><a href="${e(u)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ce(a,t,r.lang)}</div>
</footer>`}function Ie({site:a,market:t,L:n,abs:r,items:o,catalog:i}){var d,u,l,h;let s=(d=a.contact)!=null?d:{},c=a.heroImage||((l=(u=i.categories)==null?void 0:u.find(m=>m.image))==null?void 0:l.image);return{"@context":"https://schema.org","@type":"MedicalClinic",medicalSpecialty:"Dermatology",name:a.name,url:r(`${t.id}/`),...c?{image:r(F(c))}:{},description:n(a.intro),telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:n(s.address)},currenciesAccepted:t.currency,openingHoursSpecification:te((h=a.hours)!=null?h:[]),availableService:o.map(m=>({"@type":"MedicalProcedure",name:n(m.name),description:n(m.description)})),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:o.flatMap(m=>m.variants.map(v=>({"@type":"Offer",name:`${n(m.name)} \xB7 ${n(v.label)}`,price:v.price,priceCurrency:t.currency})))}}}var Ue=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{ot as renderSite};
