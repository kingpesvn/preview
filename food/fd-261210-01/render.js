var ue={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>ue[t]);function H(a,t,n="vi"){var o,r,l;return a==null?"":typeof a!="object"?String(a):(l=(r=(o=a[t])!=null?o:a[n])!=null?r:Object.values(a)[0])!=null?l:""}var me={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},I=a=>{var t;return(t=me[a])!=null?t:"en-US"};function ge(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function j(a,t){var o,r;if(t.default)return a.basePrice;let n=(r=(o=a.prices)==null?void 0:o[t.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ge(a.basePrice*t.rate,t.rounding)}var fe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function J(a,t){let n={style:"currency",currency:t.currency};return fe.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(I(t.lang),n).format(a)}function Z(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var q=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,z=(a,t)=>{let n=q(t);return n==null?t:a(n)},T=(a="")=>String(a).replace(/\D/g,"");function R(a,t,n=""){switch(a){case"phone":return`tel:${T(t.phone)}`;case"zalo":return`https://zalo.me/${T(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${T(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var U=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,be=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Y(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,l]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let s=l.trim().replace(/^\{|\}$/g,"").toLowerCase();be.includes(s)&&(o[s]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var E={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ve={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(a,t=20,n="")=>{var o;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=ve[a])!=null?o:""}</svg>`},O=[1,2,3,4,5,6,0],ye=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function Q(a,t){let n=a.map(r=>O.indexOf(r)).sort((r,l)=>r-l);return n.every((r,l)=>l===0||r===n[l-1]+1)&&n.length>2?`${t[O[n[0]]]} \u2013 ${t[O[n.at(-1)]]}`:n.map(r=>t[O[r]]).join(", ")}var ee=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>ye[n]),opens:t.open,closes:t.close}));function te(a){var n,o;return(o=(n=new Intl.NumberFormat(I(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:a.currency}var G=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',ae=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,W=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},X={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},$e=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ke=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&$e.test(n.hostname)?n.href:""}catch{return""}},ne=(a,t,n,o="btn btn--line")=>{var s;let r=ke(a);if(!r)return"";let l=typeof t.reviews=="object"&&((s=t.reviews)==null?void 0:s.google)||X[n]||X.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${f("star",16)} ${e(l)}</a></p>`},F={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},oe=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ie(a,t){var l,s,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((l=a==null?void 0:a.date)!=null?l:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=re[t])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function xe(a,t){var s,c;let n=a.filter(h=>h.rating>=1&&h.rating<=5);if(n.length<2)return"";let o=n.reduce((h,m)=>h+Number(m.rating),0)/n.length,r=(s=F[t])!=null?s:F.en,l=new Intl.NumberFormat((c=re[t])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${l}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function se(a,t,n,o){var s;if(!a.length)return"";let r=(s=F[t])!=null?s:F.en,l=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?r.prev:r.next)}">${f("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${xe(a,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(o).join("")}</div>
      <div class="rv-nav" hidden>${l("prev")}${l("next")}</div>
    </div>${Me}`}var Me=`<style>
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
upd()}})()<\/script>`;var le=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function ce({site:a,markets:t,url:n,abs:o}){var s;let r=(s=t.find(c=>c.default))!=null?s:t[0],l=t.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${t.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(l)}, root = ${JSON.stringify(n(""))};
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
`}var we="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap",de=8,pe=["lowSugar","vegan","noPeanut"],De=()=>new Date().toISOString().slice(0,10),_=(a,t)=>Math.round((Date.parse(`${t}T00:00:00Z`)-Date.parse(`${a}T00:00:00Z`))/864e5);function Se(a,t){var n;return((n=a.products)!=null?n:[]).map(o=>{var r;return{...o,variants:((r=o.variants)!=null?r:[]).map(l=>({...l,price:j(l,t)})).filter(l=>l.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(r=>r.price))}))}function et({site:a,catalog:t,i18n:n,template:o,basePath:r="/",siteUrl:l=a.domain}){var v,u,M,w,p,b;let s=Z(r),c=$=>new URL(s($),l).href,h=t.markets,m=Y(a.orderForm),i=m&&!m.error?m:null,d=[];for(let $ of h){let g=$.lang,k=(u=(v=n[g])!=null?v:n.en)!=null?u:n.vi,D=y=>H(y,g,"en"),N=Se(t,$),P=(w=(M=a.orderChannels)==null?void 0:M[$.id])!=null?w:["phone"],V=y=>J(y,$),C=Number(a.trayPortion)||80,A=y=>{var L,K;let S=y.variants[0];return(K=j({basePrice:Math.round(((L=S.basePrice)!=null?L:0)*C/(Number(S.grams)||250)/1e3)*1e3},$))!=null?K:0},B=((p=a.trays)!=null?p:[]).filter(y=>y==null?void 0:y.id).map(y=>{var S;return{...y,price:(S=j(y,$))!=null?S:0}}),x=((b=a.shipping)!=null?b:[]).filter(y=>{var S;return(y==null?void 0:y.id)&&(!((S=y.markets)!=null&&S.length)||y.markets.includes($.id))}).map(y=>{var S,L;return{...y,price:(L=j((S=y.fee)!=null?S:{basePrice:0},$))!=null?L:0,free:y.freeOver?j(y.freeOver,$):null}}),he={site:a,catalog:t,market:$,markets:h,lang:g,t:k,L:D,url:s,abs:c,channels:P,money:V,items:N,template:o,gform:i,slotPrice:A,trays:B,ships:x,portion:C};d.push({path:`${$.id}/index.html`,html:ze(he)})}return d.push({path:"index.html",html:ce({site:a,markets:h,url:s,abs:c})}),d}function ze(a){var b,$,g,k,D,N,P,V,C,A,B;let{site:t,market:n,markets:o,lang:r,t:l,L:s,url:c,abs:h,channels:m}=a,i=`${t.name} \xB7 ${s(t.tagline)}`,d=(b=t.theme)!=null?b:{},v=["primary","ink","bg","surface","soft","accent"].filter(x=>d[x]).map(x=>`--${x}:${d[x]}`).join(";"),u=($=o.find(x=>x.default))!=null?$:o[0],M=o.map(x=>({id:x.id,lang:x.lang,country:x.country,currency:x.currency,href:c(`${x.id}/`)})),w=(g=t.contact)!=null?g:{},p=t.heroImage||((k=a.items[0])==null?void 0:k.image);return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(i)}</title>
<meta name="description" content="${e(s(t.intro))}">
<link rel="canonical" href="${h(`${n.id}/`)}">
${o.map(x=>`<link rel="alternate" hreflang="${e(x.lang)}-${e(x.country)}" href="${h(`${x.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${h(`${u.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(i)}">
<meta property="og:description" content="${e(s(t.intro))}">
<meta property="og:url" content="${h(`${n.id}/`)}">
${p?`<meta property="og:image" content="${e(h(q(p)))}">`:""}
<meta property="og:site_name" content="${e(t.name)}">
<meta name="theme-color" content="${e((D=d.primary)!=null?D:"#B3261E")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${we}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${v}}</style>
${U(Oe(a))}${((N=t.faq)!=null?N:[]).length?U(Fe(a)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(M))}' data-copied="${e(l.copied)}" data-wa="${e(T((P=w.whatsapp)!=null?P:""))}" data-email="${e((V=w.email)!=null?V:"")}" data-tz="${e((C=t.timezone)!=null?C:"Asia/Ho_Chi_Minh")}" data-store="kp-tet-${e(String((A=t.name)!=null?A:"").toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-"))}-${e(n.id)}">
<a class="skip" href="#main">${e(l.skip)}</a>
${ae(l)}
${s(t.announcement)?`<p class="announce">${e(s(t.announcement))}</p>`:""}
${Ne(a)}
<main id="main">
${[Pe,je,Te,Ce,Le,qe,Re,Ee,Ve,Ae].map(x=>x(a)).join(`
`)}
</main>
${Be(a)}
<nav class="dock" aria-label="${e(l.nav.cart)}">
  <a href="${e(R(m[0],w))}" ${G(m[0])}>${f(m[0],20)}<span>${e((B=l.via[m[0]])!=null?B:m[0])}</span></a>
  <a class="primary" href="#cart">${f("bag",20)}<span>${e(l.nav.cart)}</span><b class="count" data-count hidden>0</b></a>
</nav>
</body>
</html>
`}function Ne({site:a,market:t,markets:n,t:o,url:r}){let l=[["#shop",o.nav.shop],["#tray",o.nav.tray],["#bulk",o.nav.bulk],["#visit",o.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${r(`${t.id}/`)}">
      ${a.logo?`<img src="${e(z(r,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${f("flower",20)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${l.map(([s,c])=>`<a href="${s}">${e(c)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${f("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(te(t))}</span></span></summary>
        <ul>${n.map(s=>`<li><a href="${r(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===t.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--primary btn--sm" href="#cart" aria-label="${e(o.nav.cart)}">${f("bag",16)} <span class="hide-sm">${e(o.nav.cart)}</span> <b class="count" data-count hidden>0</b></a>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${l.map(([s,c])=>`<a href="${s}">${e(c)}</a>`).join("")}<a href="#cart">${e(o.nav.cart)}</a></nav>
      </details>
    </div>
  </div>
</header>`}function Pe(a){var v,u,M,w;let{site:t,market:n,t:o,L:r,url:l}=a,s=De(),c=((v=t.tet)!=null?v:[]).filter(p=>p==null?void 0:p.date).sort((p,b)=>p.date.localeCompare(b.date)),h=(u=c.find(p=>p.date>=s))!=null?u:c[c.length-1],m=(M=t.deadlines)==null?void 0:M[n.id],i=p=>new Intl.DateTimeFormat(n.lang,{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(`${p}T00:00:00Z`)),d=(p,b)=>p?`<div class="b-tile b-img ${b}"><img src="${e(z(l,p))}" alt="" width="1024" height="768"${b==="b-img1"?' fetchpriority="high"':' loading="lazy"'}></div>`:"";return`<section class="hero">
  <div class="wrap bento">
    <div class="b-tile b-main">
      ${r(t.heroKicker)?`<p class="kicker">${e(r(t.heroKicker))}</p>`:""}
      <h1>${e(r(t.tagline))}</h1>
      <p class="lead">${e(r(t.intro))}</p>
      <div class="actions"><a class="btn btn--primary btn--lg" href="#shop">${f("bag",18)} ${e(o.hero.shop)}</a><a class="btn btn--line btn--lg" href="#tray">${e(o.hero.tray)}</a></div>
    </div>
    ${h?`<div class="b-tile b-count" data-tet='${e(JSON.stringify(c.map(p=>({d:p.date,n:r(p.name)}))))}'>
      <p class="b-label">${e(o.hero.countLabel)}</p>
      <p class="b-big"><b data-tet-days>${Math.max(0,_(s,h.date))}</b> <span>${e(o.hero.days)}</span></p>
      <p class="b-sub" data-tet-name>${e(r(h.name))} \xB7 ${e(i(h.date))}</p>
    </div>`:""}
    ${m?`<div class="b-tile b-deadline" data-deadline="${e(m)}" data-tpl="${e(o.hero.deadline)}" data-late="${e(o.hero.late)}">
      <p class="b-label">${f("truck",16)} ${e(o.hero.deadlineLabel)}</p>
      <p class="b-big"><b>${e(i(m))}</b></p>
      <p class="b-sub" data-deadline-out>${e(_(s,m)>=0?o.hero.deadline.replace("{n}",_(s,m)):o.hero.late)}</p>
    </div>`:""}
    ${d(t.heroImage,"b-img1")}
    ${d(t.heroImage2,"b-img2")}
    <div class="b-tile b-open">
      ${W(t,o)}
      <ul class="ticks">${((w=t.promises)!=null?w:[]).slice(0,3).filter(p=>r(p==null?void 0:p.title)).map(p=>{var b;return`<li>${f((b=p.icon)!=null?b:"check",16)} ${e(r(p.title))}</li>`}).join("")}</ul>
    </div>
  </div>
</section>`}function je(a){var m;let{catalog:t,items:n,t:o,L:r,url:l,money:s}=a;if(!n.length)return"";let c=((m=t.categories)!=null?m:[]).filter(i=>n.some(d=>d.category===i.id)),h=(i,d)=>{var v,u;return d==="noPeanut"?!((v=i.tags)!=null?v:[]).includes("peanut"):((u=i.tags)!=null?u:[]).includes(d)};return`<section class="section" id="shop" aria-labelledby="shop-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(o.shop.kicker)}</p><h2 id="shop-title" class="h2">${e(o.shop.title)}</h2></div><p class="lead">${e(o.shop.text)}</p></div>
    <form class="chips" data-chips onsubmit="return false">
      <div class="chip-row" role="group" aria-label="${e(o.shop.type)}">
        <label class="chip"><input type="radio" name="cat" value="" checked><span>${e(o.shop.all)} <small>${n.length}</small></span></label>
        ${c.map(i=>`<label class="chip"><input type="radio" name="cat" value="${e(i.id)}"><span>${e(r(i.name))} <small>${n.filter(d=>d.category===i.id).length}</small></span></label>`).join("")}
      </div>
      <div class="chip-row chip-row--tags" role="group" aria-label="${e(o.shop.prefs)}">
        ${pe.map(i=>`<label class="chip chip--tag"><input type="checkbox" name="tag" value="${i}"><span>${e(o.tags[i])}</span></label>`).join("")}
      </div>
    </form>
    <ul class="pgrid" data-grid>${n.map(i=>{var d,v;return`<li class="pcard${i.feature?" is-feature":""}" id="p-${e(i.id)}" data-cat="${e(i.category)}" data-tags="${e(pe.filter(u=>h(i,u)).join(" "))}">
      <div class="pimg">${i.image?`<img sizes="${i.feature?(d=E.wide)!=null?d:E.card:E.card}" src="${e(z(l,i.image))}" alt="${e(r(i.name))}" width="600" height="450" loading="lazy">`:""}${r(i.badge)?`<span class="tag">${e(r(i.badge))}</span>`:""}</div>
      <div class="pbody">
        <h3>${e(r(i.name))}</h3>
        <p class="desc">${e(r(i.description))}</p>
        <ul class="ptags">${((v=i.tags)!=null?v:[]).filter(u=>o.tagShort[u]).map(u=>`<li class="t-${e(u)}">${e(o.tagShort[u])}</li>`).join("")}${r(i.keep)?`<li class="t-keep">${f("clock",12)} ${e(r(i.keep))}</li>`:""}</ul>
        <div class="buy-row" data-item="${e(i.id)}">
          ${i.variants.length>1?`<select class="var" data-var aria-label="${e(r(i.name))}">${i.variants.map((u,M)=>`<option value="${M}">${e(r(u.label))} \xB7 ${e(s(u.price))}</option>`).join("")}</select>`:`<p class="vlabel">${e(r(i.variants[0].label))}</p>`}
          <div class="row-end">
            <b class="price" data-price-out>${e(s(i.variants[0].price))}</b>
            <button type="button" class="btn btn--primary btn--sm" data-add>${f("plus",16)} <span data-add-label data-added="${e(o.shop.added)}">${e(o.shop.add)}</span></button>
          </div>
        </div>
      </div>
    </li>`}).join("")}</ul>
    <p class="empty" data-empty hidden>${e(o.shop.empty)}</p>
  </div>
</section>`}function Te(a){let{site:t,items:n,t:o,L:r,url:l,money:s,trays:c,slotPrice:h,portion:m}=a,i=n.filter(u=>u.tray);if(!c.length||i.length<3)return"";let d=o.tray,v={trays:c.map(u=>({id:u.id,label:r(u.label),ring:Number(u.ring)||6,center:!!u.center,p:u.price})),items:i.map(u=>({id:u.id,name:r(u.name),cat:u.category,p:h(u),img:u.image?z(l,u.image):""}))};return`<section class="section section--soft" id="tray" aria-labelledby="tray-title">
  <script type="application/json" id="kp-tray">${JSON.stringify(v).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(d.kicker)}</p><h2 id="tray-title" class="h2">${e(d.title)}</h2></div><p class="lead">${e(d.text.replace("{g}",m))}</p></div>
    <div class="tray" data-tray>
      <div class="tray-left b-tile">
        <fieldset class="opts"><legend>${e(d.pick)}</legend><div class="row">${c.map((u,M)=>`<label class="opt"><input type="radio" name="tray" value="${e(u.id)}"${M?"":" checked"}><span>${e(r(u.label))} \xB7 ${e(s(u.price))}</span></label>`).join("")}</div></fieldset>
        <div class="tray-svg" data-tray-svg aria-live="polite"></div>
        <p class="small muted">${e(d.hint)}</p>
      </div>
      <div class="tray-right b-tile">
        <p class="tray-h">${e(d.fill)}</p>
        <ul class="tray-pal" data-tray-pal>${i.map(u=>`<li><button type="button" data-fill="${e(u.id)}">${u.image?`<img src="${e(z(l,u.image))}" alt="" width="44" height="44" loading="lazy">`:""}<span>${e(r(u.name))}<small>${e(s(h(u)))} / ${m} g</small></span></button></li>`).join("")}</ul>
        <div class="tray-actions"><button type="button" class="link" data-tray-auto>${e(d.auto)}</button><button type="button" class="link" data-tray-clear>${e(d.clear)}</button></div>
        <dl class="sum">
          <div><dt>${e(d.trayPrice)}</dt><dd data-tray-base>${e(s(c[0].price))}</dd></div>
          <div><dt data-tray-count data-tpl="${e(d.filled)}">${e(d.filled.replace("{n}",0).replace("{m}",(Number(c[0].ring)||6)+(c[0].center?1:0)))}</dt><dd data-tray-fill>${e(s(0))}</dd></div>
          <div class="sum-total"><dt>${e(d.total)}</dt><dd data-tray-total>${e(s(c[0].price))}</dd></div>
        </dl>
        <p class="form-err" data-tray-err hidden>${e(d.needFull)}</p>
        <button type="button" class="btn btn--primary btn--lg btn--full" data-tray-add data-added="${e(o.shop.added)}">${f("bag",18)} <span>${e(d.add)}</span></button>
        <noscript><p class="small">${e(d.noJs)}</p></noscript>
      </div>
    </div>
  </div>
</section>`}function Ce(a){var v,u,M,w;let{site:t,items:n,t:o,L:r,money:l,market:s}=a,c=(v=t.bulk)!=null?v:{},h=n.filter(p=>{var b;return((b=c.products)!=null?b:[]).includes(p.id)});if(!h.length)return"";let m=((u=c.tiers)!=null?u:[]).filter(p=>Number(p==null?void 0:p.min)>0).sort((p,b)=>p.min-b.min),i=(w=j((M=c.logoFee)!=null?M:{basePrice:0},s))!=null?w:0,d=o.bulk;return`<section class="section" id="bulk" aria-labelledby="bulk-title">
  <div class="wrap bulk">
    <div class="b-tile bulk-copy">
      <p class="kicker">${e(d.kicker)}</p>
      <h2 id="bulk-title" class="h2">${e(d.title)}</h2>
      <p class="lead">${e(d.text)}</p>
      ${m.length?`<ul class="tiers">${m.map(p=>`<li><b>\u2212${Number(p.off)}%</b><span>${e(d.tier.replace("{n}",p.min))}</span></li>`).join("")}</ul>`:""}
      ${r(c.note)?`<p class="small muted">${e(r(c.note))}</p>`:""}
    </div>
    <form class="b-tile bulk-calc" data-bulk data-tiers='${e(JSON.stringify(m.map(p=>({min:Number(p.min),off:Number(p.off)}))))}' data-logo="${i}" onsubmit="return false">
      <label><span>${e(d.box)}</span><select name="box">${h.flatMap(p=>p.variants.map((b,$)=>`<option value="${e(p.id)}|${$}" data-price="${b.price}" data-name="${e(r(p.name))}${p.variants.length>1?` \xB7 ${e(r(b.label))}`:""}">${e(r(p.name))}${p.variants.length>1?` \xB7 ${e(r(b.label))}`:""} \xB7 ${e(l(b.price))}</option>`)).join("")}</select></label>
      <label><span>${e(d.qty)}</span><input type="number" name="qty" min="1" max="2000" value="30" inputmode="numeric"></label>
      ${i?`<label class="consent"><input type="checkbox" name="logo" checked> <span>${e(d.logo.replace("{price}",l(i)))}</span></label>`:""}
      <dl class="sum">
        <div><dt>${e(d.unit)}</dt><dd data-bulk-unit>\u2014</dd></div>
        <div><dt>${e(d.save)}</dt><dd data-bulk-save>\u2014</dd></div>
        <div class="sum-total"><dt>${e(d.total)}</dt><dd data-bulk-total>\u2014</dd></div>
      </dl>
      <button type="button" class="btn btn--primary btn--lg btn--full" data-bulk-add data-added="${e(o.shop.added)}">${f("bag",18)} <span>${e(d.add)}</span></button>
    </form>
  </div>
</section>`}function Le(a){var p,b,$;let{site:t,items:n,t:o,L:r,money:l,channels:s,gform:c,market:h,ships:m}=a,i=o.cart,d=o.book,v=n.map(g=>({id:g.id,name:r(g.name),v:g.variants.map(k=>({label:r(k.label),p:k.price}))})),u=o.orderText.replace(/\{\w+\}/g,"\u2026"),M=c?` data-gform="${e(c.action)}" data-gmap='${e(JSON.stringify(c.fields))}'`:"",w=g=>s.map((k,D)=>{var N,P;return`<button type="submit" class="btn ${g!=null?g:D?"btn--line":"btn--primary"} btn--lg" data-channel="${e(k)}" data-href="${e(R(k,(N=t.contact)!=null?N:{},u))}">${f(k,18)} ${e(k==="phone"?d.call:d.send.replace("{channel}",(P=o.via[k])!=null?P:k))}</button>`}).join("");return`<section class="section section--soft" id="cart" aria-labelledby="cart-title">
  <script type="application/json" id="kp-items">${JSON.stringify(v).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap quote">
    <div class="q-list">
      <p class="kicker">${e(i.kicker)}</p>
      <h2 id="cart-title" class="h2">${e(i.title)}</h2>
      <ul class="q-items" data-q-items></ul>
      <p class="q-empty" data-q-empty>${f("bag",18)} ${e(i.empty)} <a class="link" href="#shop">${e(i.browse)}</a></p>
      ${m.length?`<fieldset class="opts"><legend>${f("truck",16)} ${e(i.ship)}</legend><div class="col">${m.map((g,k)=>{var D;return`<label class="opt opt--wide"><input type="radio" name="ship" value="${e(g.id)}" form="order-form" data-fee="${g.price}" data-free="${(D=g.free)!=null?D:""}"${k?"":" checked"}><span><b>${e(r(g.label))}</b><em>${g.price?e(l(g.price)):e(i.freeShip)}${g.free!=null?` \xB7 ${e(i.freeOver.replace("{price}",l(g.free)))}`:""}${r(g.days)?` \xB7 ${e(r(g.days))}`:""}</em></span></label>`}).join("")}</div></fieldset>`:""}
      <dl class="sum">
        <div><dt>${e(i.subtotal)}</dt><dd data-sum-sub>${e(l(0))}</dd></div>
        <div><dt>${e(i.shipFee)}</dt><dd data-sum-ship>${e(l(0))}</dd></div>
        <div class="sum-total"><dt>${e(i.total)}</dt><dd data-sum-total>${e(l(0))}</dd></div>
      </dl>
      <p class="small muted" data-free-hint data-tpl="${e(i.moreForFree)}" hidden></p>
      ${r(t.taxNote)?`<p class="small muted">${e(r(t.taxNote))}</p>`:""}
    </div>
    <form class="order" id="order-form" data-order-form${M} data-text="${e(o.orderText)}" data-market="${e(`${h.id.toUpperCase()} \xB7 ${h.currency}`)}" data-currency="${e(h.currency)}" data-lang="${e(h.lang)}" data-lead="${Number((p=t.booking)==null?void 0:p.leadDays)||1}" data-deadline="${e(($=(b=t.deadlines)==null?void 0:b[h.id])!=null?$:"")}" novalidate>
      <div class="order-fields">
        <p class="order-title">${f("gift",20)} ${e(d.title)}</p>
        <fieldset class="opts"><legend>${e(i.wish)}</legend><div class="row">${i.wishes.map((g,k)=>`<label class="opt"><input type="radio" name="wish" value="${e(g)}"${k?"":" checked"}><span>${e(g)}</span></label>`).join("")}<label class="opt"><input type="radio" name="wish" value="" data-own><span>${e(i.ownWish)}</span></label></div>
          <input class="own" name="wishText" maxlength="80" placeholder="${e(i.ownHint)}" data-own-text hidden></fieldset>
        <div class="fields">
          <label><span>${e(d.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label class="wide"><span>${e(d.address)} *</span><input name="address" autocomplete="street-address" required></label>
          <label><span>${e(d.date)} *</span><input name="date" type="date" required data-date></label>
          <label><span>${e(d.note)}</span><input name="note" placeholder="${e(d.noteHint)}"></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="warn" data-late-warn hidden>${f("alert",16)} ${e(d.late)}</p>
        <p class="form-err" data-err hidden data-empty-msg="${e(d.needItems)}" data-req-msg="${e(d.required)}">${e(d.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${f("bag",18)} <span>${e(d.submit)}</span></button></div>
        <noscript><p>${s.map(g=>{var k,D;return`<a href="${e(R(g,(k=t.contact)!=null?k:{},u))}" ${G(g)}>${e((D=o.via[g])!=null?D:g)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${c?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${f(c?"check":"arrow",22)} ${e(c?d.done:d.stepTitle)}</p>
        <p>${e(c?d.doneText:d.stepText)}</p>
        <div class="buy">${w(c?"btn--line":void 0)}</div>
        ${c?"":`<button type="button" class="link back" data-edit>${e(d.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function qe({site:a,t,L:n,url:o}){var l;let r=((l=a.storage)!=null?l:[]).filter(s=>n(s==null?void 0:s.title));return r.length?`<section class="section" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(t.storage.kicker)}</p><h2 id="st-title" class="h2">${e(t.storage.title)}</h2></div></div>
    <ul class="store-bento">${r.map((s,c)=>{var h;return`<li class="b-tile${c===0?" is-wide":""}">${f((h=s.icon)!=null?h:"leaf",24)}<b>${e(n(s.title))}</b><p>${e(n(s.text))}</p></li>`}).join("")}
      ${a.heroImage3?`<li class="b-tile b-img"><img src="${e(z(o,a.heroImage3))}" alt="" width="1024" height="768" loading="lazy"></li>`:""}</ul>
  </div>
</section>`:""}function Re({site:a,t,url:n}){var r;let o=((r=a.album)!=null?r:[]).filter(l=>l==null?void 0:l.image);return o.length?`<section class="section section--soft" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(t.album.kicker)}</p><h2 id="album-title" class="h2">${e(t.album.title)}</h2></div></div>
    <ul class="album" data-album>${o.map((l,s)=>`<li${s>=de?' class="is-more"':""}><a href="${e(z(n,l.image))}" data-zoom="${s}"><img sizes="${E.card}" src="${e(z(n,l.image))}" alt="" width="600" height="450" loading="lazy"></a></li>`).join("")}</ul>
    ${o.length>de?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(t.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(t.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(t.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(t.album.prev)}">${f("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(t.album.next)}">${f("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function Ee({site:a,t,L:n,lang:o}){let r=ne(a,t,o,"btn btn--line"),l=oe(a);return a.showReviews===!1||!l.length&&!r?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><div><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div></div>
    ${se(l,o,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(c,h)=>`<span class="${h<s.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(s.text))}</blockquote>
      <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${ie(s,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ve({site:a,t,L:n}){var r;let o=((r=a.faq)!=null?r:[]).filter(l=>n(l==null?void 0:l.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${o.map((l,s)=>`<details${s===0?" open":""}><summary>${e(n(l.q))}</summary><p>${e(n(l.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ae({site:a,t,L:n,channels:o}){var c,h,m;let r=(c=a.contact)!=null?c:{},l=encodeURIComponent((h=r.mapQuery)!=null?h:n(r.address)),s=i=>i.length===7?t.visit.everyDay:Q(i,t.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(t.visit.title)}</h2>
      ${W(a,t)}
      ${((m=a.hours)!=null?m:[]).length?`<table class="hours"><tbody>${a.hours.map(i=>`<tr><th scope="row">${e(s(i.days))}</th><td>${e(i.open)} \u2013 ${e(i.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(r.address)?`<p class="addr">${f("pin",18)} ${e(n(r.address))}</p>`:""}
      <div class="actions">
        ${o.map((i,d)=>{var v;return`<a class="btn ${d?"btn--line":"btn--primary"}" href="${e(R(i,r))}" ${G(i)}>${f(i,18)} ${e((v=t.via[i])!=null?v:i)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${l}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Be({site:a,t,L:n,market:o}){var s,c;let r=(s=a.contact)!=null?s:{},l=Object.entries((c=a.social)!=null?c:{}).filter(([,h])=>h);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p></div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${T(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${l.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${l.map(([h,m])=>`<li><a href="${e(m)}" target="_blank" rel="noopener">${e(h==="tiktok"?"TikTok":h==="youtube"?"YouTube":h[0].toUpperCase()+h.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${le(a,t,o.lang)}</div>
</footer>`}function Oe({site:a,market:t,L:n,abs:o,items:r}){var c,h,m;let l=(c=a.contact)!=null?c:{},s=a.heroImage||((h=r[0])==null?void 0:h.image);return{"@context":"https://schema.org","@type":"ConfectioneryStore",name:a.name,url:o(`${t.id}/`),...s?{image:o(q(s))}:{},description:n(a.intro),telephone:l.phone,email:l.email,address:{"@type":"PostalAddress",streetAddress:n(l.address)},currenciesAccepted:t.currency,openingHoursSpecification:ee((m=a.hours)!=null?m:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:r.flatMap(i=>i.variants.map(d=>({"@type":"Offer",name:i.variants.length>1?`${n(i.name)} \xB7 ${n(d.label)}`:n(i.name),price:d.price,priceCurrency:t.currency,availability:"https://schema.org/InStock",itemOffered:{"@type":"Product",name:n(i.name),description:n(i.description),...i.image?{image:o(q(i.image))}:{}}})))}}}var Fe=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{et as renderSite};
