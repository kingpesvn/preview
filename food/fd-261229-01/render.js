var Ne={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>Ne[t]);function J(a,t,n="vi"){var o,s,i;return a==null?"":typeof a!="object"?String(a):(i=(s=(o=a[t])!=null?o:a[n])!=null?s:Object.values(a)[0])!=null?i:""}var Pe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},ee=a=>{var t;return(t=Pe[a])!=null?t:"en-US"};function je(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function H(a,t){var o,s;if(t.default)return a.basePrice;let n=(s=(o=a.prices)==null?void 0:o[t.id])!=null?s:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:je(a.basePrice*t.rate,t.rounding)}var Ce=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function ne(a,t){let n={style:"currency",currency:t.currency};return Ce.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(ee(t.lang),n).format(a)}function oe(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var U=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,C=(a,t)=>{let n=U(t);return n==null?t:a(n)},G=(a="")=>String(a).replace(/\D/g,"");function Z(a,t,n=""){switch(a){case"phone":return`tel:${G(t.phone)}`;case"zalo":return`https://zalo.me/${G(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${G(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var Y=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Te=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function re(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[s,i]of t.searchParams){if(!/^entry\.\d+$/.test(s))continue;let l=i.trim().replace(/^\{|\}$/g,"").toLowerCase();Te.includes(l)&&(o[l]=s)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var I={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var Le={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(a,t=20,n="")=>{var o;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=Le[a])!=null?o:""}</svg>`},Q=[1,2,3,4,5,6,0],qe=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function le(a,t){let n=a.map(s=>Q.indexOf(s)).sort((s,i)=>s-i);return n.every((s,i)=>i===0||s===n[i-1]+1)&&n.length>2?`${t[Q[n[0]]]} \u2013 ${t[Q[n.at(-1)]]}`:n.map(s=>t[Q[s]]).join(", ")}var ce=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>qe[n]),opens:t.open,closes:t.close}));function de(a){var n,o;return(o=(n=new Intl.NumberFormat(ee(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:n.value)!=null?o:a.currency}var te=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',pe=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,he=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},se={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Re=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Ee=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&Re.test(n.hostname)?n.href:""}catch{return""}},ue=(a,t,n,o="btn btn--line")=>{var l;let s=Ee(a);if(!s)return"";let i=typeof t.reviews=="object"&&((l=t.reviews)==null?void 0:l.google)||se[n]||se.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(s)}" target="_blank" rel="noopener">${g("star",16)} ${e(i)}</a></p>`},X={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},me={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ge=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function fe(a,t){var i,l,r;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=a==null?void 0:a.date)!=null?i:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((l=n[3])!=null?l:1)));if(Number.isNaN(o.getTime()))return"";let s=new Intl.DateTimeFormat((r=me[t])!=null?r:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(a.date)}">${e(s)}</time>`}function Be(a,t){var l,r;let n=a.filter(c=>c.rating>=1&&c.rating<=5);if(n.length<2)return"";let o=n.reduce((c,u)=>c+Number(u.rating),0)/n.length,s=(l=X[t])!=null?l:X.en,i=new Intl.NumberFormat((r=me[t])!=null?r:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(a.length)))}</span></p>`}function be(a,t,n,o){var l;if(!a.length)return"";let s=(l=X[t])!=null?l:X.en,i=r=>`<button type="button" class="rv-btn" data-rv-${r} aria-label="${e(r==="prev"?s.prev:s.next)}">${g("arrow",18,r==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Be(a,t)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${Ve}`}var Ve=`<style>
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
upd()}})()<\/script>`,ie={vi:{label:"Chia s\u1EBB",native:"G\u1EEDi qua Zalo, Messenger\u2026",copy:"Sao ch\xE9p link",copied:"\u0110\xE3 sao ch\xE9p"},en:{label:"Share",native:"Send via apps\u2026",copy:"Copy link",copied:"Copied"},ja:{label:"\u30B7\u30A7\u30A2",native:"\u30A2\u30D7\u30EA\u3067\u9001\u308B\u2026",copy:"\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F"},ko:{label:"\uACF5\uC720",native:"\uC571\uC73C\uB85C \uBCF4\uB0B4\uAE30\u2026",copy:"\uB9C1\uD06C \uBCF5\uC0AC",copied:"\uBCF5\uC0AC\uB428"},zh:{label:"\u5206\u4EAB",native:"\u901A\u8FC7\u5E94\u7528\u53D1\u9001\u2026",copy:"\u590D\u5236\u94FE\u63A5",copied:"\u5DF2\u590D\u5236"},th:{label:"\u0E41\u0E0A\u0E23\u0E4C",native:"\u0E2A\u0E48\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E41\u0E2D\u0E1B\u2026",copy:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C",copied:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27"},id:{label:"Bagikan",native:"Kirim lewat aplikasi\u2026",copy:"Salin tautan",copied:"Tersalin"},es:{label:"Compartir",native:"Enviar por apps\u2026",copy:"Copiar enlace",copied:"Copiado"},fr:{label:"Partager",native:"Envoyer via une app\u2026",copy:"Copier le lien",copied:"Copi\xE9"},de:{label:"Teilen",native:"Per App senden\u2026",copy:"Link kopieren",copied:"Kopiert"},pt:{label:"Compartilhar",native:"Enviar por apps\u2026",copy:"Copiar link",copied:"Copiado"},ru:{label:"\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F",native:"\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435\u2026",copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E"}};function ve(a){var o;let t=(o=ie[a])!=null?o:ie.en,n="display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;font:inherit;font-size:13px;text-decoration:none;cursor:pointer;opacity:.85";return`<div class="kp-share" data-share data-copied="${e(t.copied)}" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:18px;font-size:13px">
      <span style="opacity:.65">${e(t.label)}</span>
      <button type="button" data-share-native hidden style="${n}">${g("share",15)} ${e(t.native)}</button>
      <a data-share-fb href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener" style="${n}">${g("facebook",15)} Facebook</a>
      <button type="button" data-share-copy style="${n}">${g("link",15)} <span>${e(t.copy)}</span></button>
    </div>`}var ye=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function $e({site:a,markets:t,url:n,abs:o}){var l;let s=(l=t.find(r=>r.default))!=null?l:t[0],i=t.map(r=>({id:r.id,lang:r.lang,country:r.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${o(`${s.id}/`)}">
${t.map(r=>`<link rel="alternate" hreflang="${e(r.lang)}-${e(r.country)}" href="${o(`${r.id}/`)}">`).join(`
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
<body><p>${t.map(r=>`<a href="${n(`${r.id}/`)}">${e(r.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ae="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",Me=24;function we(a,t){var n;return((n=a.products)!=null?n:[]).map(o=>{var s;return{...o,variants:((s=o.variants)!=null?s:[]).map(i=>({...i,price:H(i,t)})).filter(i=>i.price!=null)}}).filter(o=>o.variants.length>0).map(o=>{let s=Math.min(...o.variants.map(l=>l.price)),i=o.was?H({basePrice:o.was,prices:o.wasPrices},t):null;return{...o,from:s,was:i&&i>s?i:null}})}var xe=a=>String(a).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase(),Fe=a=>{var t;return((t=a.units)!=null?t:a.country==="US"?"imperial":"metric")==="imperial"};function Oe(a){let t=10**Math.floor(Math.log10(a));return[1,2,2.5,5,10].map(n=>n*t).reduce((n,o)=>Math.abs(o-a)<Math.abs(n-a)?o:n)}function Ge(a){let t=a.map(o=>o.from).sort((o,s)=>o-s);if(t.length<5)return[];let n=[...new Set([.33,.66].map(o=>Oe(t[Math.floor(o*(t.length-1))])))];return n.map((o,s)=>[s?n[s-1]:0,o]).concat([[n[n.length-1],1/0]])}function kt({site:a,catalog:t,i18n:n,template:o,basePath:s="/",siteUrl:i=a.domain}){var v,m,y,h,k,M,z,S,P,q,R,j,E,T;let l=oe(s),r=p=>new URL(l(p),i).href,c=t.markets,u=(p,D)=>`${D.id}/${J(p.slug,D.lang,"en")}/`,f=re(a.orderForm),$=f&&!f.error?f:null,d=[],b=a;for(let p of c){let D=(m=(v=b.branches)==null?void 0:v[p.id])!=null?m:{};a={...b,...Object.fromEntries(["timezone","hours","heroKicker","announcement","trust"].filter(x=>D[x]).map(x=>[x,D[x]])),contact:{...(y=b.contact)!=null?y:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(x=>D[x]).map(x=>[x,D[x]]))}};let L=p.lang,N=(k=(h=n[L])!=null?h:n.en)!=null?k:n.vi,A=x=>J(x,L,"en"),F=we(t,p),W=(z=(M=a.orderChannels)==null?void 0:M[p.id])!=null?z:["phone"],_=x=>ne(x,p),w=(x,K)=>(x!=null?x:[]).find(Se=>Se.id===K),B=x=>{var K;return x&&Number(x.basePrice)&&(K=H(x,p))!=null?K:0},O=B(a.combo),V=(S=a.shipping)!=null?S:{},De={fee:(R=(q=(P=V.prices)==null?void 0:P[p.id])==null?void 0:q.fee)!=null?R:V.fee!=null?H({basePrice:V.fee},p):0,free:(T=(E=(j=V.prices)==null?void 0:j[p.id])==null?void 0:E.freeFrom)!=null?T:V.freeFrom!=null?H({basePrice:V.freeFrom},p):null,cold:0,months:[]},ae={site:a,catalog:t,market:p,markets:c,lang:L,t:N,L:A,url:l,abs:r,channels:W,money:_,items:F,productPath:u,template:o,gform:$,byId:w,ship:De,wrapPrice:O,conv:B,bands:Ge(F)};d.push({path:`${p.id}/index.html`,html:ke(ae,{kind:"home"})});for(let x of F)d.push({path:`${u(x,p)}index.html`,html:ke(ae,{kind:"product",product:x})})}return d.push({path:"index.html",html:$e({site:b,markets:c,url:l,abs:r})}),d}function ke(a,t){var p,D,L,N,A,F,W,_;let{site:n,market:o,markets:s,lang:i,t:l,L:r,url:c,abs:u,catalog:f,productPath:$,gform:d,money:b}=a,v=t.kind==="home",m=t.product,y=v?`${o.id}/`:$(m,o),h=v?`${n.name} \xB7 ${r(n.tagline)}`:`${r(m.name)} \xB7 ${n.name}`,k=v?r(n.intro):`${r(m.description)} ${b(m.from)}.`,M=s.map(w=>{var B;return v?{m:w,href:`${w.id}/`}:we({products:[((B=f.products)!=null?B:[]).find(O=>O.id===m.id)]},w).length?{m:w,href:$(m,w)}:null}).filter(Boolean),z=w=>{var B,O;return(O=(B=M.find(V=>V.m.id===w.id))==null?void 0:B.href)!=null?O:`${w.id}/`},S=(p=s.find(w=>w.default))!=null?p:s[0],P=(D=n.theme)!=null?D:{},q=["primary","ink","bg","surface","soft","accent"].filter(w=>P[w]).map(w=>`--${w}:${P[w]}`).join(";"),R=s.map(w=>({id:w.id,lang:w.lang,country:w.country,currency:w.currency,href:c(z(w))})),j=(L=n.contact)!=null?L:{},E=u(U(v||!m.image?n.heroImage:m.image)),T=d?` data-gform="${e(d.action)}" data-gmap='${e(JSON.stringify(d.fields))}'`:"";return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(h)}</title>
<meta name="description" content="${e(k)}">
<link rel="canonical" href="${u(y)}">
${M.map(({m:w,href:B})=>`<link rel="alternate" hreflang="${e(w.lang)}-${e(w.country)}" href="${u(B)}">`).join(`
`)}
${M.some(w=>w.m.id===S.id)?`<link rel="alternate" hreflang="x-default" href="${u(z(S))}">`:""}
<meta property="og:type" content="${v?"website":"product"}">
<meta property="og:title" content="${e(h)}">
<meta property="og:description" content="${e(k)}">
<meta property="og:url" content="${u(y)}">
<meta property="og:image" content="${e(E)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta name="theme-color" content="${e((N=P.bg)!=null?N:"#FBF5EE")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ae}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${q}}</style>
${v?Y(st(a))+(((A=n.faq)!=null?A:[]).length?Y(it(a)):""):Y(lt(a,m))}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(o.id)}" data-markets='${e(JSON.stringify(R))}' data-copied="${e(l.copied)}" data-wa="${e(G((F=j.whatsapp)!=null?F:""))}" data-email="${e((W=j.email)!=null?W:"")}" data-store="${e(`kp-deli-${xe(n.name).replace(/[^a-z0-9]+/g,"")}-${o.id}`)}" data-currency="${e(o.currency)}" data-lang="${e(i)}" data-tz="${e((_=n.timezone)!=null?_:"America/Los_Angeles")}">
<a class="skip" href="#main">${e(l.skip)}</a>
${pe(l)}
${r(n.announcement)?`<p class="announce">${e(r(n.announcement))}</p>`:""}
${He(a,v)}
<main id="main">
${v?[Ue,_e,Ke,Ze,Ye,Qe,Xe,et].map(w=>w(a)).join(`
`):at(a,m)}
</main>
${rt(a)}
${ot(a,T)}
<nav class="dock" aria-label="${e(l.bag.title)}">
  <a href="${e(Z(a.channels[0],j))}" ${te(a.channels[0])}>${g(a.channels[0],20)}<span>${e(l.nav.ask)}</span></a>
  <button type="button" class="primary" data-bag-open>${g("bag",20)}<span>${e(l.bag.title)}</span><b class="bag-n" data-bag-count hidden>0</b></button>
</nav>
</body>
</html>
`}function He({site:a,market:t,markets:n,t:o,url:s},i){let l=i?"":s(`${t.id}/`),r=[[`${l}#build`,o.nav.build],[`${l}#shop`,o.nav.shop],[`${l}#catering`,o.nav.catering],[`${l}#visit`,o.nav.contact]];return`<header class="header">
  <div class="bar">
    <a class="brand" href="${s(`${t.id}/`)}">
      ${a.logo?`<img src="${e(C(s,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${g("chef",18)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${r.map(([c,u])=>`<a href="${c}">${e(u)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${g("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(de(t))}</span></span></summary>
        <ul>${n.map(c=>`<li><a href="${s(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===t.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <button type="button" class="bagbtn" data-bag-open aria-label="${e(o.bag.title)}">${g("bag",20)}<b class="bag-n" data-bag-count hidden>0</b></button>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${g("menu",22)}</summary>
        <nav aria-label="Menu">${r.map(([c,u])=>`<a href="${c}">${e(u)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Ie({site:a}){var n;let t=((n=a.hours)!=null?n:[]).filter(o=>o==null?void 0:o.open).map(o=>{var s;return{days:((s=o.days)!=null?s:[]).map(Number),from:o.open,to:o.close}});return t.length?{prep:Number(a.prepMinutes)||15,hours:t}:null}function Ue(a){var f,$;let{site:t,t:n,L:o,url:s,items:i,catalog:l}=a,r=((f=l.categories)!=null?f:[]).filter(d=>i.some(b=>b.category===d.id)),c=String(($=o(t.trust))!=null?$:"").split(`
`).map(d=>d.trim()).filter(Boolean),u=Ie(a);return`<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      ${o(t.heroKicker)?`<p class="kicker">${e(o(t.heroKicker))}</p>`:""}
      <h1>${e(o(t.tagline))}</h1>
      <p class="lead">${e(o(t.intro))}</p>
      <a class="btn btn--accent btn--xl" href="#build">${e(n.hero.cta)} ${g("arrow",20)}</a>
      ${u?`<p class="deadline" data-ready data-d='${e(JSON.stringify(u))}' data-l='${e(JSON.stringify(n.ready))}' hidden>${g("clock",18)} <span data-ready-text></span></p>`:""}
      ${c.length?`<ul class="trust">${c.map(d=>`<li>${g("check",16)} ${e(d)}</li>`).join("")}</ul>`:""}
    </div>
    ${t.heroImage?`<figure class="arch"><img src="${e(C(s,t.heroImage))}" alt="" width="1000" height="1250" fetchpriority="high"></figure>`:""}
  </div>
  ${r.length?`<div class="wrap"><ul class="jump">${r.map(d=>{var b;return`<li><a href="?type=${e(d.id)}#shop" data-jump="type" data-value="${e(d.id)}">${g((b=d.icon)!=null?b:"bowl",18)} ${e(o(d.name))}</a></li>`}).join("")}</ul></div>`:""}
</section>`}function We(a){var o,s;let t=Math.max(0,((o=a.toppings)!=null?o:[]).length-(Number(a.free)||0)),n=((s=a.toppings)!=null?s:[]).slice().sort((i,l)=>i-l).slice(0,t).reduce((i,l)=>i+l,0);return Math.round(((Number(a.size)||0)+(Number(a.bread)||0)+(Number(a.protein)||0)+(Number(a.cheese)||0)+n)*100)/100}function _e(a){var P,q,R,j,E,T;let{site:t,t:n,L:o,url:s,money:i,conv:l}=a,r=(P=t.builder)!=null?P:{},c=p=>(p!=null?p:[]).filter(D=>o(D==null?void 0:D.name)).map(D=>({id:D.id,n:o(D.name),add:l(D.add)})),u=((q=r.sizes)!=null?q:[]).filter(p=>o(p==null?void 0:p.name)).map(p=>({id:p.id,n:o(p.name),price:l(p)})).filter(p=>p.price>0),f=c(r.breads),$=c(r.proteins),d=c(r.cheeses),b=c(r.toppings),v=((R=r.sauces)!=null?R:[]).filter(p=>o(p==null?void 0:p.name)).map(p=>({id:p.id,n:o(p.name)}));if(!u.length||!f.length||!$.length)return"";let m=n.build,y=Math.max(0,Number(r.freeToppings)||0),h=p=>p>0?`<em>+ ${e(i(p))}</em>`:"",k=(p,D,L)=>`<div class="fd-row">${D.map((N,A)=>`<label class="fd-opt"><input type="radio" name="${p}" value="${e(N.id)}" data-n="${e(N.n)}" data-price="${L==="size"?N.price:N.add}"${A===0?" checked":""}><span><b>${e(N.n)}</b>${L==="size"?`<em>${e(i(N.price))}</em>`:h(N.add)}</span></label>`).join("")}</div>`,M=We({size:u[0].price,bread:f[0].add,protein:$[0].add,cheese:(E=(j=d[0])==null?void 0:j.add)!=null?E:0,toppings:[],free:y}),z=(p,D,L,N="")=>`<fieldset class="fd-step"><legend><span>${p}</span> ${e(D)}${N}</legend>${L}</fieldset>`,S=0;return`<section class="section box-sec" id="build" aria-labelledby="build-title">
  <div class="wrap box">
    <div class="sec-head">
      <p class="kicker">${e(m.kicker)}</p><h2 id="build-title" class="h2">${e(m.title)}</h2><p class="lead">${e(m.text)}</p>
      ${r.image?`<img class="box-img" src="${e(C(s,r.image))}" alt="" width="1000" height="750" loading="lazy" sizes="${I.wide}">`:""}
    </div>
    <form class="bx-card" data-builder onsubmit="return false" data-free="${y}" data-l='${e(JSON.stringify({name:m.itemName,freeLeft:m.freeLeft,extra:m.extra}))}' data-img="${e(r.image?C(s,r.image):"")}">
      ${z(++S,m.size,k("sb-size",u,"size"))}
      ${z(++S,m.bread,k("sb-bread",f))}
      ${z(++S,m.protein,k("sb-protein",$))}
      ${d.length?z(++S,m.cheese,k("sb-cheese",d)):""}
      ${b.length?z(++S,m.toppings,`<div class="fd-row fd-row--chips">${b.map(p=>`<label class="fd-chip"><input type="checkbox" name="sb-top" value="${e(p.id)}" data-n="${e(p.n)}" data-price="${p.add}"><span>${e(p.n)}</span></label>`).join("")}</div><p class="muted small" data-sb-free>${e(m.freeLeft.replace("{n}",y))}</p>`):""}
      ${v.length?z(++S,m.sauce,`<div class="fd-row fd-row--chips">${v.map(p=>`<label class="fd-chip"><input type="checkbox" name="sb-sauce" value="${e(p.id)}" data-n="${e(p.n)}"><span>${e(p.n)}</span></label>`).join("")}</div>`):""}
      <div class="bx-sum">
        <p class="bx-left" data-sb-sum aria-live="polite">${e([u[0].n,f[0].n,$[0].n,(T=d[0])==null?void 0:T.n].filter(Boolean).join(" \xB7 "))}</p>
        <p class="bx-price"><span>${e(m.price)}</span><b data-sb-price>${e(i(M))}</b></p>
        <button type="button" class="btn btn--accent btn--lg btn--full" data-sb-add>${g("bag",18)} ${e(m.add)}</button>
        <p class="added" data-sb-added hidden>${g("check",16)} ${e(n.product.added)} <button type="button" class="link" data-bag-open>${e(n.product.viewBag)}</button></p>
      </div>
    </form>
  </div>
</section>`}function ze(a,t,n=0){var y,h,k,M,z,S,P,q,R,j,E;let{L:o,url:s,money:i,productPath:l,market:r,catalog:c,byId:u,bands:f,t:$}=a,d=u(c.temps,t.temp),b=[o(t.name),(y=t.name)==null?void 0:y.vi,(h=t.name)==null?void 0:h.en,o((k=u(c.categories,t.category))==null?void 0:k.name),o(d==null?void 0:d.name),...((M=t.diet)!=null?M:[]).map(T=>{var p;return o((p=u(c.diets,T))==null?void 0:p.name)})].filter(Boolean).join(" "),v=f.findIndex(([T,p])=>t.from>=T&&t.from<p),m=(z=t.images)==null?void 0:z[0];return`<li class="card${n>=Me?" is-more":""}" data-type="${e(t.category)}" data-temp="${e((S=t.temp)!=null?S:"")}" data-diet="${e(((P=t.diet)!=null?P:[]).join(" "))}" data-band="${v}" data-price="${t.from}" data-name="${e(xe(b))}">
  <a class="card-link" href="${s(l(t,r))}">
    <div class="card-img${m?" has-alt":""}${t.image?"":" is-empty"}">
      ${t.image?`<img sizes="${I.card}" src="${e(C(s,t.image))}" alt="${e(o(t.name))}" width="800" height="1000" loading="lazy">`:g((R=(q=u(c.categories,t.category))==null?void 0:q.icon)!=null?R:"bowl",48)}
      ${m?`<img sizes="${I.card}" class="alt" src="${e(C(s,m))}" alt="" width="800" height="1000" loading="lazy">`:""}
      ${t.was?`<span class="tag tag--sale">-${Math.round((1-t.from/t.was)*100)}%</span>`:o(t.badge)?`<span class="tag">${e(o(t.badge))}</span>`:""}
    </div>
    <p class="card-cat">${e(o((j=u(c.categories,t.category))==null?void 0:j.name))}${d?` \xB7 <i class="cc" style="background:${e((E=d.hex)!=null?E:"#5B3A29")}"></i>${e(o(d.name))}`:""}</p>
    <h3>${e(o(t.name))}</h3>
    <p class="card-price"><b>${e(i(t.from))}</b>${t.was?` <s>${e(i(t.was))}</s>`:""}${o(t.variants[0].label)?`<span class="sz">${e(o(t.variants[0].label))}</span>`:""}</p>
  </a>
</li>`}function Ke(a){var f,$,d;let{items:t,catalog:n,t:o,L:s,money:i,bands:l}=a,r=o.shop,c=(b,v,m,y)=>{let h=m.map(k=>({...k,n:t.filter(M=>y(M).includes(String(k.id))).length})).filter(k=>k.n);return h.length<2?"":`<fieldset class="fgroup" data-group="${b}"><legend>${e(v)}</legend>${h.map(k=>`<label class="fopt"><input type="checkbox" value="${e(k.id)}" data-f="${b}"> <span>${k.hex?`<i class="cc" style="background:${e(k.hex)}"></i>`:""}${e(typeof k.name=="string"?k.name:s(k.name))}</span><small>${k.n}</small></label>`).join("")}</fieldset>`},u=l.map(([b,v],m)=>({id:String(m),name:v===1/0?r.over.replace("{a}",i(b)):b===0?r.under.replace("{b}",i(v)):`${i(b)} \u2013 ${i(v)}`}));return`<section class="section shop-sec" id="shop" aria-labelledby="shop-title">
  <div class="wrap shop">
    <aside class="side" id="filters" data-side aria-label="${e(r.filters)}">
      <div class="side-head"><p class="side-title">${g("filter",18)} ${e(r.filters)}</p><button type="button" class="side-x" data-side-close aria-label="${e(r.close)}">\u2715</button></div>
      ${c("type",r.type,(f=n.categories)!=null?f:[],b=>[b.category])}
      ${c("temp",r.temp,($=n.temps)!=null?$:[],b=>{var v;return[(v=b.temp)!=null?v:""]})}
      ${c("diet",r.diet,(d=n.diets)!=null?d:[],b=>{var v;return(v=b.diet)!=null?v:[]})}
      ${c("band",r.price,u,b=>[String(l.findIndex(([v,m])=>b.from>=v&&b.from<m))])}
      <div class="side-foot"><button type="button" class="link" data-reset>${e(r.reset)}</button><button type="button" class="btn btn--primary" data-side-close data-show-tpl="${e(r.show)}">${e(r.show.replace("{n}",t.length))}</button></div>
    </aside>
    <div class="shop-main">
      <div class="shop-head">
        <h2 id="shop-title" class="h2">${e(r.title)}</h2>
        <p class="muted" data-count="${e(r.count)}">${e(r.count.replace("{n}",t.length))}</p>
      </div>
      <div class="toolbar">
        <button type="button" class="btn btn--line filter-btn" data-side-open aria-controls="filters">${g("filter",18)} ${e(r.filters)} <b data-nsel hidden></b></button>
        <label class="search">${g("search",18)}<input type="search" placeholder="${e(o.search)}" aria-label="${e(o.search)}" data-search></label>
        <label class="select"><span>${e(r.sort)}</span><select data-sort>
          <option value="">${e(r.sortPop)}</option><option value="asc">${e(r.sortLow)}</option><option value="desc">${e(r.sortHigh)}</option>
        </select></label>
      </div>
      <ul class="chosen" data-chosen hidden></ul>
      <ul class="grid" data-grid>${t.map((b,v)=>ze(a,b,v)).join("")}</ul>
      <p class="empty muted" data-empty hidden>${e(r.empty)} <button type="button" class="link" data-reset>${e(r.reset)}</button></p>
      ${t.length>Me?`<div class="more"><button type="button" class="btn btn--line btn--lg" data-more hidden>${e(r.more)}</button></div>`:""}
      ${s(o.shop.allergyNote)?`<p class="allergy">${g("alert",16)} ${e(s(a.site.allergyNote)||o.shop.allergyNote)}</p>`:""}
    </div>
  </div>
</section>`}function Je({guests:a=0,pp:t=0,serves:n=10,min:o=0,addons:s=[]}){let i=Math.max(0,Math.floor(Number(a)||0)),l=(Number(t)||0)+s.reduce((c,u)=>c+(Number(u)||0),0),r=Math.round(i*l*100)/100;return{guests:i,trays:i?Math.ceil(i/(Number(n)||10)):0,per:Math.round(l*100)/100,total:r,short:i<(Number(o)||0)}}function Ze(a){var v,m,y;let{site:t,t:n,L:o,url:s,money:i,conv:l}=a,r=(v=t.catering)!=null?v:{},c=((m=r.packages)!=null?m:[]).filter(h=>o(h==null?void 0:h.name)).map(h=>({id:h.id,n:o(h.name),inc:o(h.includes),pp:l(h.perPerson),serves:Number(h.serves)||10,min:Number(h.min)||0})).filter(h=>h.pp>0);if(!c.length)return"";let u=((y=r.addons)!=null?y:[]).filter(h=>o(h==null?void 0:h.name)).map(h=>({id:h.id,n:o(h.name),pp:l(h.perPerson)})).filter(h=>h.pp>0),f=n.catering,$=Math.max(c[0].min,Number(r.guests)||20),d=Je({guests:$,pp:c[0].pp,serves:c[0].serves,min:c[0].min}),b={trays:f.traysN,short:f.short,name:f.itemName,per:f.perN};return`<section class="section section--ink" id="catering" aria-labelledby="cat-title">
  <div class="wrap cat">
    <div class="sec-head"><p class="kicker">${e(f.kicker)}</p><h2 id="cat-title" class="h2">${e(f.title)}</h2><p class="lead">${e(f.text)}</p>
      ${r.image?`<img class="cat-img" src="${e(C(s,r.image))}" alt="" width="1000" height="750" loading="lazy" sizes="${I.wide}">`:""}</div>
    <form class="cat-card" data-catering onsubmit="return false" data-l='${e(JSON.stringify(b))}' data-img="${e(r.image?C(s,r.image):"")}">
      <label class="cat-guests"><span>${e(f.guests)}</span><span class="qty"><button type="button" data-g="-5" aria-label="\u22125">${g("minus",16)}</button><input type="number" name="guests" min="1" max="500" value="${$}" inputmode="numeric" data-guests aria-label="${e(f.guests)}"><button type="button" data-g="5" aria-label="+5">${g("plus",16)}</button></span></label>
      <fieldset><legend>${e(f.pack)}</legend><div class="packs">${c.map((h,k)=>`<label class="pack"><input type="radio" name="pack" value="${e(h.id)}" data-n="${e(h.n)}" data-pp="${h.pp}" data-serves="${h.serves}" data-min="${h.min}"${k===0?" checked":""}><span><b>${e(h.n)}</b><em>${e(f.perN.replace("{price}",i(h.pp)))}</em>${h.inc?`<small>${e(h.inc)}</small>`:""}${h.min?`<small>${e(f.min.replace("{n}",h.min))}</small>`:""}</span></label>`).join("")}</div></fieldset>
      ${u.length?`<fieldset><legend>${e(f.addons)}</legend><div class="fd-row fd-row--chips">${u.map(h=>`<label class="fd-chip"><input type="checkbox" name="addon" value="${e(h.id)}" data-n="${e(h.n)}" data-pp="${h.pp}"><span>${e(h.n)} <em>+ ${e(i(h.pp))}</em></span></label>`).join("")}</div></fieldset>`:""}
      <dl class="cat-sum" aria-live="polite">
        <div><dt>${e(f.trays)}</dt><dd data-c-trays>${e(f.traysN.replace("{n}",d.trays))}</dd></div>
        <div><dt>${e(f.per)}</dt><dd data-c-per>${e(i(d.per))}</dd></div>
        <div class="big"><dt>${e(f.total)}</dt><dd data-c-total>${e(i(d.total))}</dd></div>
      </dl>
      <p class="warn" data-c-short hidden></p>
      <p class="muted small">${g("clock",14)} ${e(f.lead.replace("{n}",Number(r.lead)||24))}${o(r.note)?` ${e(o(r.note))}`:""}</p>
      <button type="button" class="btn btn--accent btn--lg btn--full" data-c-add>${g("bag",18)} ${e(f.add)}</button>
      <p class="added" data-c-added hidden>${g("check",16)} ${e(n.product.added)} <button type="button" class="link" data-bag-open>${e(n.product.viewBag)}</button></p>
    </form>
  </div>
</section>`}function Ye({site:a,L:t}){var o;let n=((o=a.perks)!=null?o:[]).filter(s=>t(s==null?void 0:s.title));return n.length?`<section class="perks" aria-label="${e(a.name)}"><ul class="wrap perk-list">${n.map(s=>{var i;return`<li>${g((i=s.icon)!=null?i:"check",22)}<div><b>${e(t(s.title))}</b>${t(s.text)?`<span>${e(t(s.text))}</span>`:""}</div></li>`}).join("")}</ul></section>`:""}function Qe({site:a,t,L:n,lang:o}){let s=ue(a,t,o,"btn btn--line"),i=ge(a);return a.showReviews===!1||!i.length&&!s?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${be(i,o,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(r,c)=>`<span class="${c<l.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(l.text))}</blockquote>
      <figcaption>${e(l.name)}${n(l.bought)?`<small>${e(n(l.bought))}</small>`:""}${fe(l,o)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}function Xe({site:a,t,L:n}){var s;let o=((s=a.faq)!=null?s:[]).filter(i=>n(i==null?void 0:i.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${o.map((i,l)=>`<details${l===0?" open":""}><summary>${e(n(i.q))}</summary><p>${e(n(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function et({site:a,t,L:n,channels:o}){var r,c,u,f,$;let s=(r=a.contact)!=null?r:{},i=encodeURIComponent((c=s.mapQuery)!=null?c:n(s.address)),l=d=>d.length===7?t.visit.everyDay:le(d,t.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(t.visit.title)}</h2>
      ${he(a,t)}
      ${((u=a.hours)!=null?u:[]).length?`<table class="hours"><tbody>${a.hours.map(d=>`<tr><th scope="row">${e(l(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(s.address)?`<p class="addr">${g("pin",18)} ${e(n(s.address))}</p>`:""}
      ${((f=a.pickup)==null?void 0:f.enabled)!==!1&&n(($=a.pickup)==null?void 0:$.note)?`<p class="muted">${g("bag",16)} ${e(n(a.pickup.note))}</p>`:""}
      <div class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${i}" target="_blank" rel="noopener">${e(t.visit.directions)} ${g("arrow",16)}</a>
        ${o.map(d=>{var b;return`<a class="btn btn--line" href="${e(Z(d,s))}" ${te(d)}>${g(d,18)} ${e((b=t.via[d])!=null?b:d)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function tt({t:a,L:t,market:n,catalog:o,byId:s},i){var $,d,b;let l=($=i.specs)!=null?$:{},r=a.specs,c=Number(l.grams)||0,u=c?Fe(n)?`${(c/28.3495).toFixed(1)} oz (${c} g)`:`${c} g`:"",f=((d=i.allergens)!=null?d:[]).map(v=>{var m;return(m=a.allergens[v])!=null?m:v});return[s(o.temps,i.temp)?[r.temp,t(s(o.temps,i.temp).name)]:null,t(l.bread)?[r.bread,t(l.bread)]:null,u?[r.weight,u]:null,((b=i.diet)!=null?b:[]).length?[r.diet,i.diet.map(v=>{var m,y;return(y=t((m=s(o.diets,v))==null?void 0:m.name))!=null?y:v}).join(", ")]:null,[r.contains,f.length?f.join(", "):r.none]].filter(Boolean)}function at(a,t){var k;let{site:n,t:o,L:s,url:i,money:l,market:r,items:c,catalog:u,byId:f,wrapPrice:$}=a,d=f(u.categories,t.category),b=[...c.filter(M=>M.id!==t.id&&M.category===t.category),...c.filter(M=>M.id!==t.id&&M.category!==t.category&&M.temp===t.temp)].slice(0,8),v=i(`${r.id}/`),m=t.variants[0],y=o.product,h=tt(a,t);return`<div class="wrap crumbs"><a href="${v}">${e(o.nav.home)}</a>${g("chevron",14)}<a href="${v}?type=${e(t.category)}#shop">${e(s(d==null?void 0:d.name))}</a>${g("chevron",14)}<span aria-current="page">${e(s(t.name))}</span></div>
<section class="wrap pdp-grid">
  ${nt(a,t)}
  <div class="pdp" data-product data-id="${e(t.id)}" data-name="${e(s(t.name))}" data-price="${m.price}" data-img="${e(t.image?C(i,t.image):"")}" data-href="${e(i(a.productPath(t,r)))}">
    <p class="kicker">${e(s(d==null?void 0:d.name))}</p>
    <h1 class="pdp-title">${e(s(t.name))}</h1>
    <p class="pdp-price"><strong data-pdp-total>${e(l(m.price))}</strong>${t.was?` <s>${e(l(t.was))}</s>`:""}</p>
    <p class="lead">${e(s(t.description))}</p>
    ${t.variants.length>1?`<fieldset class="opts"><legend>${e(y.size)}</legend><div class="sizes">${t.variants.map((M,z)=>`<label class="sopt"><input type="radio" name="size" value="${e(s(M.label))}" data-price="${M.price}"${z?"":" checked"}><span><b>${e(s(M.label))}</b><em>${e(l(M.price))}</em></span></label>`).join("")}</div></fieldset>`:""}
    ${$>0&&t.combo!==!1?`<label class="wrapopt"><input type="checkbox" name="wrap" value="${e(y.wrap)}" data-add="${$}"><span>${g("cup",18)} <b>${e(y.wrap)}</b> <em>+ ${e(l($))}</em><small>${e(y.wrapText)}</small></span></label>`:""}
    <div class="buyrow">
      <div class="qty" data-qty><button type="button" data-d="-1" aria-label="\u2212">${g("minus",16)}</button><input type="number" name="qty" min="1" max="50" value="1" inputmode="numeric" aria-label="${e(y.qty)}"><button type="button" data-d="1" aria-label="+">${g("plus",16)}</button></div>
      <button type="button" class="btn btn--accent btn--lg" data-add-bag>${g("bag",18)} ${e(y.add)}</button>
    </div>
    <p class="added" data-added hidden>${g("check",16)} ${e(y.added)} <button type="button" class="link" data-bag-open>${e(y.viewBag)}</button></p>
    ${((k=n.promises)!=null?k:[]).length?`<ul class="promises">${n.promises.map(M=>{var z;return`<li>${g((z=M.icon)!=null?z:"check",18)} ${e(s(M.text))}</li>`}).join("")}</ul>`:""}
    ${h.length?`<div class="specs"><h2 class="h4">${e(y.specs)}</h2><table><tbody>${h.map(([M,z])=>`<tr><th scope="row">${e(M)}</th><td>${e(z)}</td></tr>`).join("")}</tbody></table><p class="muted small">${e(s(n.allergyNote)||o.shop.allergyNote)}</p></div>`:""}
    ${ve(r.lang)}
  </div>
</section>
${b.length?`<section class="section section--soft"><div class="wrap"><h2 class="h3">${e(y.related)}</h2><ul class="grid grid--related">${b.map(M=>ze(a,M)).join("")}</ul></div></section>`:""}`}function nt({t:a,L:t,url:n},o){var r;let s=[o.image,...(r=o.images)!=null?r:[]].filter(Boolean),i=a.gallery,l=t(o.name);return s.length?`<div class="pdp-gallery" data-gallery>
  <ul class="g-track" tabindex="0" aria-label="${e(i.label)}">${s.map((c,u)=>`<li><a href="${e(C(n,c))}" data-zoom="${u}" aria-label="${e(i.zoom)}: ${e(i.photo.replace("{i}",u+1).replace("{n}",s.length))}"><img sizes="${I.wide}" src="${e(C(n,c))}" alt="${e(u?`${l} \u2013 ${i.photo.replace("{i}",u+1).replace("{n}",s.length)}`:l)}" width="800" height="1000"${u?' loading="lazy"':' fetchpriority="high"'}></a></li>`).join("")}</ul>
  ${s.length>1?`<p class="g-dots" aria-hidden="true">${s.map((c,u)=>`<i${u?"":' class="on"'}></i>`).join("")}</p>`:""}
  <dialog class="lightbox" data-lightbox aria-label="${e(l)}">
    <img src="" alt="${e(l)}" data-lb-img>
    <button type="button" class="lb-close" data-lb-close aria-label="${e(i.close)}">\u2715</button>
    ${s.length>1?`<button type="button" class="g-nav g-prev" data-lb-step="-1" aria-label="${e(i.prev)}">${g("chevron",26)}</button><button type="button" class="g-nav g-next" data-lb-step="1" aria-label="${e(i.next)}">${g("chevron",26)}</button>`:""}
  </dialog>
</div>`:`<div class="pdp-gallery pdp-empty">${g("bowl",64)}</div>`}function ot({site:a,t,L:n,channels:o,ship:s,market:i},l){var d,b,v;let r=t.bag,c=(d=a.contact)!=null?d:{},u=t.orderText.replace(/\{\w+\}/g,"\u2026"),f=((b=a.pickup)==null?void 0:b.enabled)!==!1,$=m=>o.map((y,h)=>{var k;return`<button type="submit" class="btn ${m!=null?m:h?"btn--line":"btn--accent"} btn--full" data-channel="${e(y)}" data-href="${e(Z(y,c,u))}">${g(y,18)} ${e(y==="phone"?r.call:r.send.replace("{channel}",(k=t.via[y])!=null?k:y))}</button>`}).join("");return`<dialog class="bag" data-bag aria-labelledby="bag-title" data-fee="${s.fee}" data-free="${(v=s.free)!=null?v:""}" data-cold="${s.cold}" data-months="${e(s.months.join(","))}" data-free-tpl="${e(r.freeLeft)}" data-free-ok="${e(r.freeOk)}">
  <form class="bag-in" data-checkout novalidate${l} data-text="${e(t.orderText)}" data-market="${e(`${i.id.toUpperCase()} \xB7 ${i.currency}`)}" data-l='${e(JSON.stringify({ship:r.ship,pickup:r.pickup,cold:r.coldLine}))}'>
    <header class="bag-head"><h2 id="bag-title" class="h3">${g("bag",22)} ${e(r.title)}</h2><button type="button" class="bag-x" data-bag-close aria-label="${e(t.gallery.close)}">\u2715</button></header>
    <p class="bag-empty muted" data-bag-empty>${e(r.empty)}</p>
    <ul class="bag-list" data-bag-list data-remove="${e(r.remove)}"></ul>
    <div class="bag-body" data-bag-body hidden>
      ${f?`<div class="intents" role="radiogroup" aria-label="${e(r.how)}">
        <label class="intent"><input type="radio" name="method" value="ship" checked><span>${g("truck",16)} ${e(r.ship)}</span></label>
        <label class="intent"><input type="radio" name="method" value="pickup"><span>${g("bag",16)} ${e(r.pickup)}</span></label>
      </div>`:""}
      <p class="freebar" data-freebar hidden><span data-freebar-text></span><i><b data-freebar-fill></b></i></p>
      <dl class="sum">
        <div><dt>${e(r.subtotal)}</dt><dd data-s-sub>\u2014</dd></div>
        <div><dt>${e(r.shipping)}</dt><dd data-s-ship data-free-label="${e(r.free)}">\u2014</dd></div>
        <div data-s-cold-row hidden><dt>${e(r.coldLine)}</dt><dd data-s-cold>\u2014</dd></div>
        <div class="sum-total"><dt>${e(r.total)}</dt><dd data-s-total>\u2014</dd></div>
      </dl>
      <p class="muted small" data-cold-note hidden>${g("thermo",14)} ${e(r.coldNote)}</p>
      <div class="order-fields">
        <label class="field"><span>${e(r.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(r.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        <label class="field" data-ship-only><span>${e(r.address)} *</span><input name="address" autocomplete="street-address" maxlength="200"></label>
        <label class="field"><span>${e(r.when)}</span><input name="date" type="date"></label>
        <label class="field"><span>${e(r.note)}</span><input name="note" maxlength="300" placeholder="${e(r.noteHint)}"></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(r.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-submit>${g("check",18)} ${e(r.submit)}</button>
        <p class="muted small">${e(n(a.returns)||r.reply)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${g("check",22)} ${e(r.doneTitle)}</p>
        <p>${e(r.doneText)}</p>
        <div class="buy">${$()}</div>
        <button type="button" class="link back" data-edit>${e(r.edit)}</button>
      </div>
      <p class="form-msg" role="status" hidden></p>
    </div>
  </form>
</dialog>`}function rt({site:a,t,L:n,market:o}){var l,r;let s=(l=a.contact)!=null?l:{},i=Object.entries((r=a.social)!=null?r:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p></div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${s.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${G(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${n(s.address)?`<li>${e(n(s.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${i.map(([c,u])=>`<li><a href="${e(u)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ye(a,t,o.lang)}</div>
</footer>`}function st({site:a,market:t,L:n,abs:o,items:s}){var l,r,c;let i=(l=a.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"Store",name:a.name,url:o(`${t.id}/`),image:o(U(a.heroImage||((r=s[0])==null?void 0:r.image))),description:n(a.intro),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:n(i.address)},currenciesAccepted:t.currency,openingHoursSpecification:ce((c=a.hours)!=null?c:[])}}var it=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});function lt({site:a,market:t,L:n,abs:o,productPath:s,catalog:i,byId:l},r){var u,f,$;let c=Number((u=r.specs)==null?void 0:u.grams)||0;return{"@context":"https://schema.org","@type":"Product",name:n(r.name),description:n(r.description),image:[r.image,...(f=r.images)!=null?f:[]].filter(Boolean).map(d=>o(U(d))),url:o(s(r,t)),category:n(($=l(i.categories,r.category))==null?void 0:$.name),...n(r.variants[0].label)?{size:n(r.variants[0].label)}:{},...c?{weight:{"@type":"QuantitativeValue",value:c,unitCode:"GRM"}}:{},offers:{"@type":"Offer",price:r.variants[0].price,priceCurrency:t.currency,availability:"https://schema.org/InStock",itemCondition:"https://schema.org/NewCondition",seller:{"@type":"Organization",name:a.name}}}}export{Je as cateringQuote,kt as renderSite,We as sandwichPrice};
