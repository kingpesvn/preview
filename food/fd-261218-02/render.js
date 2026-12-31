var Pe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>Pe[t]);function E(a,t,n="vi"){var r,s,o;return a==null?"":typeof a!="object"?String(a):(o=(s=(r=a[t])!=null?r:a[n])!=null?s:Object.values(a)[0])!=null?o:""}var je={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},z=a=>{var t;return(t=je[a])!=null?t:"en-US"};function A(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function L(a,t){var r,s;if(t.default)return a.basePrice;let n=(s=(r=a.prices)==null?void 0:r[t.id])!=null?s:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:A(a.basePrice*t.rate,t.rounding)}var Ce=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function se(a,t){let n={style:"currency",currency:t.currency};return Ce.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(z(t.lang),n).format(a)}function ie(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var C=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,P=(a,t)=>{let n=C(t);return n==null?t:a(n)},D=(a="")=>String(a).replace(/\D/g,"");function V(a,t,n=""){switch(a){case"phone":return`tel:${D(t.phone)}`;case"zalo":return`https://zalo.me/${D(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${D(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var B=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Te=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function le(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[s,o]of t.searchParams){if(!/^entry\.\d+$/.test(s))continue;let i=o.trim().replace(/^\{|\}$/g,"").toLowerCase();Te.includes(i)&&(r[i]=s)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var O={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var qe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},$=(a,t=20,n="")=>{var r;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=qe[a])!=null?r:""}</svg>`},T=[1,2,3,4,5,6,0],Re=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function pe(a,t){let n=a.map(s=>T.indexOf(s)).sort((s,o)=>s-o);return n.every((s,o)=>o===0||s===n[o-1]+1)&&n.length>2?`${t[T[n[0]]]} \u2013 ${t[T[n.at(-1)]]}`:n.map(s=>t[T[s]]).join(", ")}var de=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>Re[n]),opens:t.open,closes:t.close}));function he(a){var n,r;return(r=(n=new Intl.NumberFormat(z(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:n.value)!=null?r:a.currency}var ue=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',me=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`;var ce={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ee=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Ae=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&Ee.test(n.hostname)?n.href:""}catch{return""}},ge=(a,t,n,r="btn btn--line")=>{var i;let s=Ae(a);if(!s)return"";let o=typeof t.reviews=="object"&&((i=t.reviews)==null?void 0:i.google)||ce[n]||ce.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(s)}" target="_blank" rel="noopener">${$("star",16)} ${e(o)}</a></p>`},q={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},fe={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ve=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function be(a,t){var o,i,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((o=a==null?void 0:a.date)!=null?o:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(r.getTime()))return"";let s=new Intl.DateTimeFormat((c=fe[t])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(a.date)}">${e(s)}</time>`}function Le(a,t){var i,c;let n=a.filter(l=>l.rating>=1&&l.rating<=5);if(n.length<2)return"";let r=n.reduce((l,p)=>l+Number(p.rating),0)/n.length,s=(i=q[t])!=null?i:q.en,o=new Intl.NumberFormat((c=fe[t])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${$("star",18)}</span><strong>${o}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(a.length)))}</span></p>`}function ye(a,t,n,r){var i;if(!a.length)return"";let s=(i=q[t])!=null?i:q.en,o=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?s.prev:s.next)}">${$("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Le(a,t)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(r).join("")}</div>
      <div class="rv-nav" hidden>${o("prev")}${o("next")}</div>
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
upd()}})()<\/script>`;var $e=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function ke({site:a,markets:t,url:n,abs:r}){var i;let s=(i=t.find(c=>c.default))!=null?i:t[0],o=t.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${r(`${s.id}/`)}">
${t.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${r(`${c.id}/`)}">`).join(`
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
<body><p>${t.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Be="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap",Me=2.20462,Oe=["board","menu","catering","preorder","smoke","reviews","visit"],xe=(a,t)=>!Array.isArray(a==null?void 0:a.only)||!a.only.length||a.only.includes(t.id);function gt({guests:a=0,perGuest:t=.5,meats:n=[],sides:r=0,side:s=0,rolls:o=0,kit:i=0,delivery:c=0,step:l=.5}){let p=Math.max(0,Math.round(a)),d=n.length?p*t/n.length:0,u=n.map(b=>{let g=Math.ceil(d/l-1e-9)*l;return{id:b.id,qty:g,total:Math.round(g*b.price*100)/100}}),f=u.reduce((b,g)=>b+g.total,0),m=p*r*s,y=p*(o+i)+c,k=Math.round((f+m+y)*100)/100;return{lines:u,meat:f,sides:Math.round(m*100)/100,extras:Math.round(y*100)/100,total:k,perHead:p?Math.round(k/p*100)/100:0,weight:u.reduce((b,g)=>b+g.qty,0)}}function Ge(a,t){var s,o,i;let n=t.weight==="kg"&&a.unit==="lb";if(t.default&&!n)return a.basePrice;let r=(s=a.prices)==null?void 0:s[t.id];return(r==null?void 0:r.mode)==="hidden"?null:(r==null?void 0:r.mode)==="manual"?r.amount:n?A(a.basePrice*(t.default?1:(o=t.rate)!=null?o:1)*Me,(i=t.rounding)!=null?i:"1"):L(a,t)}var R=(a,t)=>{var n;return t.default?a:Math.round(a*((n=t.rate)!=null?n:1)*100)/100};function ft({site:a,catalog:t,i18n:n,template:r,basePath:s="/",siteUrl:o=a.domain}){let i=ie(s),c=f=>new URL(i(f),o).href,l=t.markets,p=le(a.bookingForm),d=p&&!p.error?p:null,u=l.map(f=>{var G,F,H,I,U,W,_,K,J,Z,Y,Q,X,ee,te,ae,ne,oe,re;let m=f.lang,y=(F=(G=n[m])!=null?G:n.en)!=null?F:n.vi,k=h=>E(h,m,"en"),b=z(m),g=f.weight==="kg",M=h=>Number.isInteger(h)?new Intl.NumberFormat(b,{style:"currency",currency:f.currency,maximumFractionDigits:0}).format(h):se(h,f),S=h=>new Intl.NumberFormat(b,{maximumFractionDigits:1}).format(h),w=g?y.units.kg:y.units.lb,N=((H=t.products)!=null?H:[]).filter(h=>(h==null?void 0:h.id)&&k(h.name)&&xe(h,f)).map(h=>({...h,price:Ge(h,f)})).filter(h=>h.price!=null),j=((I=t.categories)!=null?I:[]).filter(h=>N.some(ze=>ze.category===h.id)),x=(U=a.catering)!=null?U:{},v=(_=(W=x.prices)==null?void 0:W[f.id])!=null?_:{},we={minGuests:Number(x.minGuests)||0,leadDays:Number(x.leadDays)||0,appetites:((K=x.appetites)!=null?K:[]).filter(h=>k(h==null?void 0:h.name)&&Number(h.lb)>0).map(h=>({...h,per:g?Math.round(Number(h.lb)/Me*100)/100:Number(h.lb)})),side:(J=v.side)!=null?J:R(Number(x.side)||0,f),rolls:(Z=v.rolls)!=null?Z:R(Number(x.rolls)||0,f),kit:(Y=v.kit)!=null?Y:R(Number(x.kit)||0,f),delivery:(Q=v.delivery)!=null?Q:R(Number(x.delivery)||0,f),sides:((X=x.sides)!=null?X:[]).filter(h=>k(h==null?void 0:h.name)),meats:N.filter(h=>h.cater&&h.unit==="lb")},De=((ee=a.preorder)!=null?ee:[]).filter(h=>(h==null?void 0:h.id)&&k(h.name)&&xe(h,f)).map(h=>({...h,price:L(h,f),lead:Number(h.lead)||0})).filter(h=>h.price!=null),Se=(ae=(te=a.bookingChannels)==null?void 0:te[f.id])!=null?ae:["phone"],Ne={contact:{...(ne=a.contact)!=null?ne:{},...(re=(oe=a.branches)==null?void 0:oe[f.id])!=null?re:{}},site:a,catalog:t,market:f,markets:l,lang:m,t:y,L:k,url:i,abs:c,money:M,num:S,kg:g,wunit:w,items:N,cats:j,catering:we,preorder:De,channels:Se,template:r,gform:d,locale:b};return{path:`${f.id}/index.html`,html:Fe(Ne)}});return u.push({path:"index.html",html:ke({site:a,markets:l,url:i,abs:c})}),u}function Fe(a){var g,M,S,w,N,j,x;let{site:t,market:n,markets:r,lang:s,t:o,L:i,url:c,abs:l,locale:p,contact:d}=a,u=`${t.name} \xB7 ${i(t.tagline)}`,f=(g=t.theme)!=null?g:{},m=["primary","ink","bg","surface","soft","accent"].filter(v=>f[v]).map(v=>`--${v}:${f[v]}`).join(";"),y=(M=r.find(v=>v.default))!=null?M:r[0],k=r.map(v=>({id:v.id,lang:v.lang,country:v.country,currency:v.currency,href:c(`${v.id}/`)})),b=d;return`<!doctype html>
<html lang="${e(s)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(u)}</title>
<meta name="description" content="${e(i(t.intro))}">
<link rel="canonical" href="${l(`${n.id}/`)}">
${r.map(v=>`<link rel="alternate" hreflang="${e(v.lang)}-${e(v.country)}" href="${l(`${v.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${y.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(u)}">
<meta property="og:description" content="${e(i(t.intro))}">
<meta property="og:url" content="${l(`${n.id}/`)}">
<meta property="og:site_name" content="${e(t.name)}">
<meta property="og:image" content="${e(l(C(t.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((S=f.ink)!=null?S:"#1E1A17")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Be}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${m}}</style>
${B(et(a))}${((w=t.faq)!=null?w:[]).length?B(tt(a)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(k))}' data-wa="${e(D((N=b.whatsapp)!=null?N:""))}" data-email="${e((j=b.email)!=null?j:"")}" data-copied="${e(o.copied)}" data-currency="${e(n.currency)}" data-lang="${e(s)}" data-locale="${e(p)}" data-tz="${e((x=t.timezone)!=null?x:"")}">
<a class="skip" href="#main">${e(o.skip)}</a>
${me(o)}
${He(a)}
<main id="main">
  ${Ie(a)}
  ${Ue(a)}
  ${We(a)}
  ${_e(a)}
  ${Ke(a)}
  ${Je(a)}
  ${Ze(a)}
  ${Ye(a)}
  ${Qe(a)}
</main>
${Xe(a)}
</body>
</html>
`}function He({contact:a,site:t,market:n,markets:r,t:s,url:o}){let i=a;return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${o(`${n.id}/`)}">
      ${t.logo?`<img src="${e(P(o,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${$("flame",22)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="${e(s.nav.label)}">${Oe.map(c=>`<a href="#${c}">${e(s.nav[c])}</a>`).join("")}</nav>
    <div class="top-act">
      ${r.length>1?`<details class="market">
        <summary aria-label="${e(s.market.label)}">${$("globe",16)}<span>${e(n.id.toUpperCase())}</span></summary>
        <ul>${r.map(c=>`<li><a href="${o(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===n.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)} ${e(he(c))}</a></li>`).join("")}</ul>
      </details>`:""}
      ${i.phone?`<a class="top-call" href="tel:${D(i.phone)}">${$("phone",18)}<span>${e(i.phone)}</span></a>`:""}
      <a class="btn btn--accent top-cta" href="#preorder">${e(s.nav.cta)}</a>
    </div>
  </div>
</header>`}function Ie({contact:a,site:t,t:n,L:r,url:s}){var c;let o=((c=t.stats)!=null?c:[]).filter(l=>r(l==null?void 0:l.value)&&r(l==null?void 0:l.label)),i=r(a.kicker)||r(t.heroKicker);return`<section class="hero" aria-labelledby="hero-title">
  <img class="hero-img" src="${e(P(s,t.heroImage||"photos/hero.webp"))}" alt="" width="1920" height="1080" fetchpriority="high">
  <div class="wrap hero-in">
    ${i?`<p class="kicker">${e(i)}</p>`:""}
    <h1 id="hero-title">${e(r(t.tagline))}</h1>
    ${r(t.intro)?`<p class="hero-lead">${e(r(t.intro))}</p>`:""}
    <p class="open" data-open hidden></p>
    <p class="actions"><a class="btn btn--accent btn--lg" href="#menu">${e(n.hero.menu)}</a><a class="btn btn--ghost btn--lg" href="#catering">${e(n.hero.catering)}</a></p>
  </div>
  ${o.length?`<div class="stats"><ul class="wrap stats-in">${o.map(l=>`<li><b>${e(r(l.value))}</b><span>${e(r(l.label))}</span></li>`).join("")}</ul></div>`:""}
</section>`}function Ue({site:a,t,L:n}){var i,c;let r=(i=a.board)!=null?i:{},s=((c=r.items)!=null?c:[]).filter(l=>n(l==null?void 0:l.name));if(!s.length)return"";let o=l=>l==="out"?"out":l==="low"?"low":"plenty";return`<section class="board" id="board" aria-labelledby="bd-title">
  <div class="wrap board-in">
    <div class="board-head">
      <p class="eyebrow">${e(t.board.kicker)}</p>
      <h2 id="bd-title" class="h2">${e(t.board.title)}</h2>
      ${n(r.updated)?`<p class="board-upd">${$("clock",16)} ${e(t.board.updated.replace("{time}",n(r.updated)))}</p>`:""}
      ${n(r.note)?`<p class="muted">${e(n(r.note))}</p>`:""}
    </div>
    <ul class="board-list">${s.map(l=>`<li class="st-${o(l.status)}"><span>${e(n(l.name))}</span><b>${e(t.board[o(l.status)])}</b></li>`).join("")}</ul>
  </div>
</section>`}function We({t:a,L:t,url:n,items:r,cats:s,money:o,wunit:i}){if(!r.length)return"";let c=a.menu,l=p=>{var d;return`<span class="tag tag--${e(p)}">${e((d=c.tags[p])!=null?d:p)}</span>`};return`<section class="sec" id="menu" aria-labelledby="mn-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(c.kicker)}</p><h2 id="mn-title" class="h2">${e(c.title)}</h2><p class="lead">${e(c.text)}</p></div>
    ${s.length>1?`<div class="tabs" role="group" aria-label="${e(c.filter)}"><button type="button" class="chip is-on" data-cat="" aria-pressed="true">${e(c.all)}</button>${s.map(p=>`<button type="button" class="chip" data-cat="${e(p.id)}" aria-pressed="false">${e(t(p.name))}</button>`).join("")}</div>`:""}
    ${s.map(p=>`<div class="menu-group" data-group="${e(p.id)}">
      <h3 class="h3 menu-cat">${e(t(p.name))}</h3>
      <ul class="menu-list">${r.filter(d=>d.category===p.id).map(d=>{var u;return`<li class="dish${d.image?"":" dish--text"}">
        ${d.image?`<img src="${e(P(n,d.image))}" alt="${e(t(d.name))}" width="400" height="300" loading="lazy" sizes="${O.thumb}">`:""}
        <div class="dish-body">
          <p class="dish-top"><b>${e(t(d.name))}</b><span class="dots" aria-hidden="true"></span><span class="price">${e(o(d.price))}${d.unit==="lb"?`<small> / ${e(i)}</small>`:""}</span></p>
          ${t(d.description)?`<p class="muted">${e(t(d.description))}</p>`:""}
          ${((u=d.tags)!=null?u:[]).length?`<p class="tags">${d.tags.map(l).join("")}</p>`:""}
        </div>
      </li>`}).join("")}</ul>
    </div>`).join("")}
  </div>
</section>`}function _e(a){let{t,L:n,money:r,wunit:s,catering:o,kg:i,locale:c}=a,l=m=>new Intl.NumberFormat(c,{maximumFractionDigits:2}).format(m);if(!o.meats.length||!o.appetites.length)return"";let p=t.catering,d=Math.max(o.minGuests,30),u={min:o.minGuests,lead:o.leadDays,side:o.side,rolls:o.rolls,kit:o.kit,delivery:o.delivery,step:.5,meats:o.meats.map(m=>({id:m.id,name:n(m.name),price:m.price})),appetites:o.appetites.map(m=>({id:m.id,per:m.per}))},f={unit:s,guests:p.guestsShort,perHead:p.perHead,min:p.minWarn.replace("{n}",o.minGuests),pickMeat:p.pickMeat,sides:p.sidesLine,extras:p.extrasLine,earliest:p.earliest};return`<section class="sec sec--soft" id="catering" aria-labelledby="ct-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(p.kicker)}</p><h2 id="ct-title" class="h2">${e(p.title)}</h2><p class="lead">${e(p.text)}</p></div>
    <div class="est" data-cater data-q='${e(JSON.stringify(u))}' data-l='${e(JSON.stringify(f))}'>
      <form class="est-form card" data-cater-form>
        <label class="field"><span>${e(p.guests)}</span><input type="number" name="guests" min="1" max="1000" step="1" value="${d}" inputmode="numeric" data-guests>
          ${o.minGuests?`<small class="hint">${e(p.minHint.replace("{n}",o.minGuests))}</small>`:""}</label>
        <fieldset class="field"><legend>${e(p.appetite)}</legend><div class="freqs">${o.appetites.map((m,y)=>`<label class="opt opt--card"><input type="radio" name="appetite" value="${e(m.id)}"${y===1||y===0&&o.appetites.length===1?" checked":""}><span><b>${e(n(m.name))}</b><small>${e(p.perGuest.replace("{qty}",`${l(m.per)} ${s}`))}</small></span></label>`).join("")}</div></fieldset>
        <fieldset class="field"><legend>${e(p.meats)}</legend><div class="treats">${o.meats.map((m,y)=>`<label class="check"><input type="checkbox" name="meat" value="${e(m.id)}"${y<2?" checked":""} data-meat><span>${e(n(m.name))} <small>${e(r(m.price))} / ${e(s)}</small></span></label>`).join("")}</div></fieldset>
        ${o.side?`<label class="field"><span>${e(p.sides)}</span><select name="sides" data-sides>${[0,1,2,3,4].map(m=>`<option value="${m}"${m===2?" selected":""}>${e(p.sidesOpt.replace("{n}",m).replace("{price}",r(o.side)))}</option>`).join("")}</select>${o.sides.length?`<small class="hint">${e(p.sidesHint.replace("{list}",o.sides.map(m=>n(m.name)).join(", ")))}</small>`:""}</label>`:""}
        <fieldset class="field"><legend>${e(p.extras)}</legend>
          ${o.rolls?`<label class="check"><input type="checkbox" data-rolls checked><span>${e(p.rolls)} <small>${e(p.each.replace("{price}",r(o.rolls)))}</small></span></label>`:""}
          ${o.kit?`<label class="check"><input type="checkbox" data-kit checked><span>${e(p.kit)} <small>${e(p.each.replace("{price}",r(o.kit)))}</small></span></label>`:""}
          ${o.delivery?`<label class="check"><input type="checkbox" data-delivery><span>${e(p.delivery)} <small>+${e(r(o.delivery))}</small></span></label>`:""}
        </fieldset>
      </form>
      <div class="est-out card" aria-live="polite">
        <p class="eyebrow">${e(p.result)}</p>
        <p class="est-price"><span data-c-total>\u2014</span></p>
        <p class="hint" data-c-per></p>
        <ul class="c-lines" data-c-lines></ul>
        <p class="warn" data-c-warn hidden></p>
        <p class="hint" data-c-date></p>
        <p class="hint">${e(p.note)}</p>
        <a class="btn btn--accent btn--lg btn--full" href="#preorder" data-cater-send>${e(p.send)}</a>
      </div>
    </div>
  </div>
</section>`}function Ke(a){var b;let{t,L:n,money:r,preorder:s,site:o,market:i,channels:c,gform:l,contact:p}=a;if(!s.length)return"";let d=t.preorder,u=t.form,f=p,m=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",y=t.orderText.replace(/\{\w+\}/g,"\u2026"),k=g=>c.map((M,S)=>{var w;return`<button type="submit" class="btn btn--lg btn--full ${g!=null?g:S?"btn--line":"btn--accent"}" data-channel="${e(M)}" data-href="${e(V(M,f,y))}">${$(M,18)} ${e(M==="phone"?u.callBtn:u.send.replace("{channel}",(w=t.via[M])!=null?w:M))}</button>`}).join("");return`<section class="sec" id="preorder" aria-labelledby="po-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(d.kicker)}</p><h2 id="po-title" class="h2">${e(d.title)}</h2><p class="lead">${e(d.text)}</p></div>
    <form class="card form po" data-req novalidate${m} data-text="${e(t.orderText)}" data-market="${e(`${i.id.toUpperCase()} \xB7 ${i.currency}`)}"
      data-closed='${e(JSON.stringify((b=o.closedDays)!=null?b:[]))}' data-l='${e(JSON.stringify({closed:d.closed,lead:d.leadMsg,empty:d.empty,pickup:d.pickup,cater:d.cater}))}'>
      <div class="order-fields">
        <ul class="po-list">${s.map(g=>`<li class="po-item" data-po="${e(g.id)}" data-price="${g.price}" data-lead="${g.lead}" data-name="${e(n(g.name))}">
          <div><b>${e(n(g.name))}</b><small>${e([n(g.size),n(g.note),g.lead?d.leadDays.replace("{n}",g.lead):""].filter(Boolean).join(" \xB7 "))}</small></div>
          <span class="price">${e(r(g.price))}</span>
          <div class="qty"><button type="button" class="qbtn" data-minus aria-label="${e(d.less)}">\u2212</button><input type="number" min="0" max="50" value="0" inputmode="numeric" aria-label="${e(d.qty)} ${e(n(g.name))}" data-qty><button type="button" class="qbtn" data-plus aria-label="${e(d.more)}">+</button></div>
        </li>`).join("")}</ul>
        <p class="chosen" data-chosen hidden></p>
        <div class="po-sum"><span>${e(d.subtotal)}</span><b data-po-total>${e(r(0))}</b></div>
        <div class="row2">
          <label class="field"><span>${e(d.date)}</span><input name="date" type="date" data-date></label>
          <label class="field"><span>${e(d.how)}</span><select name="how" data-how>${d.howOpts.map(g=>`<option>${e(g)}</option>`).join("")}</select></label>
        </div>
        <p class="hint warn" data-date-msg hidden></p>
        <div class="row2">
          <label class="field"><span>${e(u.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(u.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${e(u.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${e(d.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
        </div>
        <label class="field"><span>${e(u.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(u.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(u.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${e(u.submit)}</button>
        <p class="hint">${e(u.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${$(l?"check":"arrow",22)} ${e(l?u.done:u.stepTitle)}</p>
        <p>${e(l?u.doneText:u.stepText)}</p>
        <div class="buy">${k(l?"btn--line":void 0)}</div>
        ${l?"":`<button type="button" class="link back" data-edit>${e(u.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Je({site:a,t,L:n,url:r}){var o;let s=((o=a.smoke)!=null?o:[]).filter(i=>n(i==null?void 0:i.title));return s.length?`<section class="sec sec--dark" id="smoke" aria-labelledby="sm-title">
  <div class="wrap smoke">
    <div>
      <div class="sec-head"><p class="eyebrow">${e(t.smoke.kicker)}</p><h2 id="sm-title" class="h2">${e(t.smoke.title)}</h2><p class="lead">${e(t.smoke.text)}</p></div>
      ${a.smokeImage?`<img class="smoke-img" src="${e(P(r,a.smokeImage))}" alt="" width="900" height="640" loading="lazy" sizes="${O.wide}">`:""}
    </div>
    <ol class="smoke-list">${s.map(i=>`<li><span class="time">${e(n(i.time))}</span><div><b>${e(n(i.title))}</b>${n(i.text)?`<p>${e(n(i.text))}</p>`:""}</div></li>`).join("")}</ol>
  </div>
</section>`:""}function Ze({site:a,t,L:n,lang:r}){let s=ge(a,t,r,"btn btn--line"),o=ve(a);return a.showReviews===!1||!o.length&&!s?"":`<section class="sec" id="reviews" aria-labelledby="rv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.reviews.kicker)}</p><h2 id="rv-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${ye(o,r,"reviews",i=>`<figure class="review">
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(c,l)=>`<span class="${l<i.rating?"on":""}">${$("star",16)}</span>`).join("")}</p>
      <blockquote>${e(n(i.text))}</blockquote>
      <figcaption>${e(i.name)}${n(i.bought)?`<small>${e(n(i.bought))}</small>`:""}${be(i,r)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}function Ye({site:a,t,L:n}){var s;let r=((s=a.faq)!=null?s:[]).filter(o=>n(o==null?void 0:o.q));return r.length?`<section class="sec sec--soft" id="faq" aria-labelledby="fq-title">
  <div class="wrap faq-wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.faq.kicker)}</p><h2 id="fq-title" class="h2">${e(t.faq.title)}</h2></div>
    <div class="faq">${r.map((o,i)=>`<details${i===0?" open":""}><summary>${e(n(o.q))}</summary><p>${e(n(o.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Qe({site:a,t,L:n,channels:r,contact:s}){var l,p;let o=s,i=encodeURIComponent((l=o.mapQuery)!=null?l:n(o.address)),c=d=>d.length===7?t.visit.everyDay:pe(d,t.days);return`<section class="sec" id="visit" aria-labelledby="vs-title">
  <div class="wrap inspect">
    <div class="card visit-card">
      <p class="eyebrow">${e(t.visit.kicker)}</p>
      <h2 id="vs-title" class="h2">${e(t.visit.title)}</h2>
      ${n(o.address)?`<p class="addr">${$("pin",18)} <span>${e(n(o.address))}</span></p>`:""}
      ${((p=a.hours)!=null?p:[]).length?`<table class="hours" data-hours='${e(JSON.stringify(a.hours))}' data-l='${e(JSON.stringify({open:t.visit.openNow,closed:t.visit.closedNow,opens:t.visit.opensAt}))}'><tbody>${a.hours.map(d=>`<tr><th scope="row">${e(c(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(a.soldOutNote)?`<p class="hint">${e(n(a.soldOutNote))}</p>`:""}
      <div class="actions">${r.map(d=>{var u;return`<a class="btn btn--line" href="${e(V(d,o))}" ${ue(d)}>${$(d,18)} ${e((u=t.via[d])!=null?u:d)}</a>`}).join("")}</div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Xe({contact:a,site:t,t:n,L:r,market:s}){var c;let o=a,i=Object.entries((c=t.social)!=null?c:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap foot-in">
    <div>
      <p class="foot-name">${e(t.name)}</p>
      ${r(o.address)?`<p>${e(r(o.address))}</p>`:""}
      <p>${o.phone?`${e(n.footer.hotline)}: <a href="tel:${D(o.phone)}">${e(o.phone)}</a>`:""}${o.email?` \xB7 <a href="mailto:${e(o.email)}">${e(o.email)}</a>`:""}</p>
      ${i.length?`<p class="social">${i.map(([l,p])=>`<a href="${e(p)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l[0].toUpperCase()+l.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    </div>
    ${r(t.disclaimer)?`<p class="disclaimer">${e(r(t.disclaimer))}</p>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${$e(t,n,s.lang)}</div>
</footer>`}function et({contact:a,site:t,market:n,L:r,abs:s,items:o,cats:i,money:c}){var p;let l=a;return{"@context":"https://schema.org","@type":"Restaurant",name:t.name,url:s(`${n.id}/`),description:r(t.intro),image:s(C(t.heroImage||"photos/hero.webp")),telephone:l.phone,email:l.email,servesCuisine:["Barbecue","American"],priceRange:r(t.priceRange)||void 0,address:{"@type":"PostalAddress",streetAddress:r(l.address)},openingHoursSpecification:de((p=t.hours)!=null?p:[]),hasMenu:{"@type":"Menu",hasMenuSection:i.map(d=>({"@type":"MenuSection",name:r(d.name),hasMenuItem:o.filter(u=>u.category===d.id).map(u=>({"@type":"MenuItem",name:r(u.name),offers:{"@type":"Offer",price:u.price,priceCurrency:n.currency}}))}))}}}var tt=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{gt as cateringQuote,Ge as itemPrice,ft as renderSite};
