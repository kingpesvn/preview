var be={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,n=>be[n]);function F(a,n,t="vi"){var r,o,s;return a==null?"":typeof a!="object"?String(a):(s=(o=(r=a[n])!=null?r:a[t])!=null?o:Object.values(a)[0])!=null?s:""}var ye={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},T=a=>{var n;return(n=ye[a])!=null?n:"en-US"};function $e(a,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(a)-.01);let t=Number(n)||1;return Math.max(t,Math.round(a/t)*t)}function G(a,n){var r,o;if(n.default)return a.basePrice;let t=(o=(r=a.prices)==null?void 0:r[n.id])!=null?o:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:$e(a.basePrice*n.rate,n.rounding)}var xe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function ae(a,n){let t={style:"currency",currency:n.currency};return xe.has(n.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(T(n.lang),t).format(a)}function te(a="/"){let n=a.endsWith("/")?a:`${a}/`;return(t="")=>n+String(t).replace(/^\//,"")}var V=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,P=(a,n)=>{let t=V(n);return t==null?n:a(t)},N=(a="")=>String(a).replace(/\D/g,"");function H(a,n,t=""){switch(a){case"phone":return`tel:${N(n.phone)}`;case"zalo":return`https://zalo.me/${N(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${N(n.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var I=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,ke=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ne(a){if(!a||typeof a!="string")return null;let n;try{n=new URL(a.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let t=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let r={};for(let[o,s]of n.searchParams){if(!/^entry\.\d+$/.test(o))continue;let c=s.trim().replace(/^\{|\}$/g,"").toLowerCase();ke.includes(c)&&(r[c]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var E={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var Me={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},m=(a,n=20,t="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(r=Me[a])!=null?r:""}</svg>`},A=[1,2,3,4,5,6,0],we=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function oe(a,n){let t=a.map(o=>A.indexOf(o)).sort((o,s)=>o-s);return t.every((o,s)=>s===0||o===t[s-1]+1)&&t.length>2?`${n[A[t[0]]]} \u2013 ${n[A[t.at(-1)]]}`:t.map(o=>n[A[o]]).join(", ")}var se=a=>a.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(t=>we[t]),opens:n.open,closes:n.close}));function B(a){var t,r;return(r=(t=new Intl.NumberFormat(T(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:t.value)!=null?r:a.currency}var ie=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',le=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,ce=(a,n)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((t=a.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},re={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},De=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Se=a=>{var n;try{let t=new URL(String((n=a.googleReview)!=null?n:"").trim());return t.protocol==="https:"&&De.test(t.hostname)?t.href:""}catch{return""}},pe=(a,n,t,r="btn btn--line")=>{var c;let o=Se(a);if(!o)return"";let s=typeof n.reviews=="object"&&((c=n.reviews)==null?void 0:c.google)||re[t]||re.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${m("star",16)} ${e(s)}</a></p>`},O={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},de={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},he=a=>{var n;return((n=a.reviews)!=null?n:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ue(a,n){var s,c,i;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=a==null?void 0:a.date)!=null?s:"").trim());if(!t)return"";let r=new Date(Date.UTC(+t[1],+t[2]-1,+((c=t[3])!=null?c:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((i=de[n])!=null?i:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(a.date)}">${e(o)}</time>`}function ze(a,n){var c,i;let t=a.filter(d=>d.rating>=1&&d.rating<=5);if(t.length<2)return"";let r=t.reduce((d,u)=>d+Number(u.rating),0)/t.length,o=(c=O[n])!=null?c:O.en,s=new Intl.NumberFormat((i=de[n])!=null?i:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${m("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(a.length)))}</span></p>`}function me(a,n,t,r){var c;if(!a.length)return"";let o=(c=O[n])!=null?c:O.en,s=i=>`<button type="button" class="rv-btn" data-rv-${i} aria-label="${e(i==="prev"?o.prev:o.next)}">${m("arrow",18,i==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ze(a,n)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${t} rv-track" tabindex="0">${a.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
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
upd()}})()<\/script>`;var ge=(a,n,t)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function fe({site:a,markets:n,url:t,abs:r}){var c;let o=(c=n.find(i=>i.default))!=null?c:n[0],s=n.map(i=>({id:i.id,lang:i.lang,country:i.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${n.map(i=>`<link rel="alternate" hreflang="${e(i.lang)}-${e(i.country)}" href="${r(`${i.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(s)}, root = ${JSON.stringify(t(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(i=>`<a href="${t(`${i.id}/`)}">${e(i.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Pe="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;600&display=swap",je="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",Ce=a=>String(a!=null?a:"").split(`
`).map(n=>n.trim()).filter(Boolean);function Te(a,n){var t;return((t=a.products)!=null?t:[]).map(r=>{var o;return{...r,variants:((o=r.variants)!=null?o:[]).map(s=>({...s,price:G(s,n)})).filter(s=>s.price!=null&&s.device)}}).filter(r=>r.variants.length>0).map(r=>({...r,from:Math.min(...r.variants.map(o=>o.price))}))}function ia({site:a,catalog:n,i18n:t,template:r,basePath:o="/",siteUrl:s=a.domain}){let c=te(o),i=l=>new URL(c(l),s).href,d=n.markets,u=ne(a.bookingForm),f=u&&!u.error?u:null,h=d.map(l=>{var z,R,U,W,_,K,J,Z,Y,X,Q,ee;let b=l.lang,g=(R=(z=t[b])!=null?z:t.en)!=null?R:t.vi,x=$=>F($,b,"en"),j=(W=(U=a.bookingChannels)==null?void 0:U[l.id])!=null?W:["phone"],q=$=>Number.isInteger($)?new Intl.NumberFormat(T(b),{style:"currency",currency:l.currency,maximumFractionDigits:0}).format($):ae($,l),C=$=>{var L;return $&&Number($.basePrice)>0&&(L=G({basePrice:Number($.basePrice),prices:$.prices},l))!=null?L:0},M=Te(n,l),k=(K=(_=a.branches)==null?void 0:_[l.id])!=null?K:{},w={...(J=a.contact)!=null?J:{},...k},D=(Y=(Z=k.hours)!=null?Z:a.hours)!=null?Y:[],S=(Q=(X=k.timezone)!=null?X:a.timezone)!=null?Q:"America/New_York",v=((ee=a.devices)!=null?ee:[]).filter($=>($==null?void 0:$.id)&&M.some(L=>L.variants.some(ve=>ve.device===$.id))),y={site:a,catalog:n,market:l,markets:d,lang:b,t:g,L:x,url:c,abs:i,channels:j,money:q,conv:C,services:M,contact:w,hours:D,tz:S,devices:v,template:r,gform:f,rtl:b==="ar",branch:k};return{path:`${l.id}/index.html`,html:qe(y)}});return h.push({path:"index.html",html:fe({site:a,markets:d,url:c,abs:i})}),h}function qe(a){var C,M,k,w,D,S;let{site:n,market:t,markets:r,lang:o,t:s,L:c,url:i,abs:d,contact:u,tz:f,hours:h,rtl:l}=a,b=`${n.name} \xB7 ${c(n.tagline)}`,g=(C=n.theme)!=null?C:{},x=["primary","ink","bg","surface","soft","accent"].filter(v=>g[v]).map(v=>`--${v}:${g[v]}`).join(";"),j=(M=r.find(v=>v.default))!=null?M:r[0],q=r.map(v=>({id:v.id,lang:v.lang,country:v.country,currency:v.currency,href:i(`${v.id}/`)}));return`<!doctype html>
<html lang="${e(o)}"${l?' dir="rtl"':""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(b)}</title>
<meta name="description" content="${e(c(n.intro))}">
<link rel="canonical" href="${d(`${t.id}/`)}">
${r.map(v=>`<link rel="alternate" hreflang="${e(v.lang)}-${e(v.country)}" href="${d(`${v.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${j.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(b)}">
<meta property="og:description" content="${e(c(n.intro))}">
<meta property="og:url" content="${d(`${t.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(d(V(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((k=g.primary)!=null?k:"#1D4ED8")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${l?je:Pe}">
<link rel="stylesheet" href="${i("assets/style.css")}">
<style>:root{${x}}</style>
<noscript><style>.q-side .ticket,.worth-out,.plan-total{display:none}</style></noscript>
${I(_e(a))}${((w=n.faq)!=null?w:[]).length?I(Ke(a)):""}
<script src="${i("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(q))}' data-wa="${e(N((D=u.whatsapp)!=null?D:""))}" data-email="${e((S=u.email)!=null?S:"")}" data-copied="${e(s.copied)}" data-tz="${e(f)}"
  data-hours='${e(JSON.stringify(h))}' data-locale="${e(T(o))}" data-currency="${e(t.currency)}">
<a class="skip" href="#main">${e(s.skip)}</a>
${le(s)}
${Re(a)}
<main id="main">
${[Ee,Le,Ae,Oe,Be,Fe,Ge,He,Ie,Ue].map(v=>v(a)).join(`
`)}
</main>
${We(a)}
<a class="fab" href="#quote">${m("wrench",20)} <span>${e(s.nav.book)}</span></a>
</body>
</html>
`}function Re({site:a,market:n,markets:t,t:r,url:o,L:s,branch:c}){let i=[["#services",r.nav.services],["#quote",r.nav.quote],["#business",r.nav.business],["#contact",r.nav.contact]];return`<header class="header">
  ${s(c.kicker)?`<p class="branch">${e(s(c.kicker))}</p>`:""}
  <div class="wrap bar">
    <a class="brand" href="${o(`${n.id}/`)}">
      ${a.logo?`<img src="${e(P(o,a.logo))}" alt="" width="36" height="36">`:`<span class="brand-mark" aria-hidden="true">${m("laptop",20)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([d,u])=>`<a href="${d}">${e(u)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${m("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(B(n))}</span></span></summary>
        <ul>${t.map(d=>`<li><a href="${o(`${d.id}/`)}" hreflang="${e(d.lang)}"${d.id===n.id?' aria-current="true"':""}>${e(d.country)} \xB7 ${e(d.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#quote">${e(r.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(r.nav.openMenu)}">${m("menu",22)}</summary>
        <nav aria-label="Menu">${i.map(([d,u])=>`<a href="${d}">${e(u)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Ee({site:a,t:n,L:t,url:r,services:o,money:s,contact:c}){var u;let i=((u=a.trust)!=null?u:[]).filter(f=>t(f==null?void 0:f.text)),d=o.length?Math.min(...o.map(f=>f.from)):null;return`<section class="hero">
  <img class="hero-bg" src="${e(P(r,a.heroImage||"photos/hero.webp"))}" alt="" width="1600" height="1000" fetchpriority="high">
  <div class="wrap hero-in">
    ${t(a.heroKicker)?`<p class="kicker">${e(t(a.heroKicker))}</p>`:""}
    <h1>${e(t(a.tagline))}</h1>
    ${t(a.intro)?`<p class="lead">${e(t(a.intro))}</p>`:""}
    <div class="ctas">
      <a class="btn btn--accent btn--lg" href="#quote">${m("wrench",20)} ${e(n.hero.cta)}</a>
      ${c.phone?`<a class="btn btn--ghost btn--lg" href="tel:${N(c.phone)}">${m("phone",18)} <span dir="ltr">${e(c.phone)}</span></a>`:""}
    </div>
    ${d!=null?`<p class="from">${e(n.hero.from)} <b>${e(s(d))}</b> \xB7 ${e(n.hero.diag)}</p>`:""}
  </div>
</section>
${i.length?`<div class="trustbar"><ul class="wrap">${i.map(f=>{var h;return`<li>${m((h=f.icon)!=null?h:"check",20)} ${e(t(f.text))}</li>`}).join("")}</ul></div>`:""}`}function Le(a){var h;let{catalog:n,t,L:r,url:o,money:s,services:c,devices:i}=a;if(!c.length)return"";let d=((h=n.categories)!=null?h:[]).filter(l=>c.some(b=>b.category===l.id)),u=d.length?d:[{id:null,name:""}],f=l=>{var b;return r((b=i.find(g=>g.id===l))==null?void 0:b.name)||l};return`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.services.kicker)}</p><h2 id="sv-title" class="h2">${e(t.services.title)}</h2><p class="lead">${e(t.services.text)}</p></div>
    ${u.map(l=>{var b;return`<div class="svc-group">
      ${l.id?`<h3 class="h3">${m((b=l.icon)!=null?b:"wrench",22)} ${e(r(l.name))}</h3>`:""}
      <ul class="svc">${c.filter(g=>!l.id||g.category===l.id).map(g=>`<li class="svc-card">
        <img src="${e(P(o,g.image))}" alt="" width="1200" height="900" loading="lazy" sizes="${E.card}">
        <div class="svc-b">
          ${r(g.badge)?`<span class="tag">${e(r(g.badge))}</span>`:""}
          <h4>${e(r(g.name))}</h4>
          <p>${e(r(g.description))}</p>
          <p class="devs">${g.variants.map(x=>`<span>${e(f(x.device))}</span>`).join("")}</p>
          <p class="svc-meta"><b>${e(t.hero.from)} ${e(s(g.from))}</b>${g.parts?`<small>${e(t.services.parts)}</small>`:""}<span>${m("clock",14)} ${e(Ve(t,g.days))}</span></p>
          <a class="link" href="#quote" data-pick-svc="${e(g.id)}" data-pick-dev="${e(g.variants[0].device)}">${e(t.services.quote)} ${m("arrow",14)}</a>
        </div>
      </li>`).join("")}</ul>
    </div>`}).join("")}
  </div>
</section>`}var Ve=(a,n)=>Number(n)>0?Number(n)===1?a.services.day1:a.services.days.replace("{n}",n):a.services.same;function Ae(a){var D,S,v;let{site:n,t,L:r,services:o,money:s,conv:c,devices:i,channels:d,gform:u,market:f,contact:h}=a;if(!o.length||!i.length)return"";let l=t.quote,b=((D=n.where)!=null?D:[]).filter(p=>(p==null?void 0:p.id)&&r(p.name)).map(p=>({...p,p:c(p)})),g=((S=n.addons)!=null?S:[]).filter(p=>(p==null?void 0:p.id)&&r(p.name)).map(p=>({...p,p:c(p)})),x=c(n.rush),j=c(n.diagnostic),q={svc:o.map(p=>({id:p.id,n:r(p.name),d:Number(p.days)||0,parts:!!p.parts,v:Object.fromEntries(p.variants.map(y=>[y.device,y.price]))})),where:b.map(p=>({id:p.id,n:r(p.name),p:p.p})),addons:g.map(p=>({id:p.id,n:r(p.name),p:p.p})),rush:x},C=u?` data-gform="${e(u.action)}" data-gmap='${e(JSON.stringify(u.fields))}'`:"",M=t.orderText.replace(/\{\w+\}/g,"\u2026"),k=p=>d.map((y,z)=>{var R;return`<button type="submit" class="btn ${p!=null?p:z?"btn--line":"btn--accent"}" data-channel="${e(y)}" data-href="${e(H(y,h,M))}">${m(y,18)} ${e(y==="phone"?l.call:l.send.replace("{channel}",(R=t.via[y])!=null?R:y))}</button>`}).join(""),w=((v=n.slots)!=null?v:[]).filter(p=>/^\d{1,2}:\d{2}$/.test(p));return`<section class="section section--soft" id="quote" aria-labelledby="q-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(l.kicker)}</p><h2 id="q-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p></div>
    <form class="quote" data-quote novalidate${C} data-text="${e(t.orderText)}" data-market="${e(`${f.id.toUpperCase()} \xB7 ${f.currency}`)}" data-d='${e(JSON.stringify(q))}'
      data-l='${e(JSON.stringify({rushL:l.rushL,ready:l.readyOn,today:l.today,pick:l.pickIssue,parts:l.partsNote,closed:l.closedWarn}))}'>
      <div class="q-main">
        <fieldset class="field"><legend><b>1</b> ${e(l.device)}</legend>
          <div class="tabs tabs--dev">${i.map((p,y)=>{var z;return`<label class="tab"><input type="radio" name="device" value="${e(p.id)}" data-label="${e(r(p.name))}"${y?"":" checked"}><span>${m((z=p.icon)!=null?z:"laptop",22)}<b>${e(r(p.name))}</b></span></label>`}).join("")}</div>
        </fieldset>
        <fieldset class="field"><legend><b>2</b> ${e(l.issue)}</legend>
          <div class="issues">${o.map(p=>`<label class="issue" data-issue="${e(p.id)}"><input type="checkbox" name="svc" value="${e(p.id)}"><span><b>${e(r(p.name))}</b><em data-issue-price="${e(p.id)}">${e(s(p.from))}</em></span></label>`).join("")}</div>
          <p class="hint" data-issue-hint hidden>${e(l.pickIssue)}</p>
        </fieldset>
        <fieldset class="field"><legend><b>3</b> ${e(l.where)}</legend>
          <div class="tabs tabs--2">${b.map((p,y)=>`<label class="tab"><input type="radio" name="where" value="${e(p.id)}"${y?"":" checked"}><span><b>${e(r(p.name))}</b><small>${p.p?`+${e(s(p.p))}`:e(l.free)}${r(p.hint)?` \xB7 ${e(r(p.hint))}`:""}</small></span></label>`).join("")}</div>
          <label class="field" data-addr hidden><span>${e(l.address)} *</span><input name="address" maxlength="200" autocomplete="street-address"></label>
        </fieldset>
        <fieldset class="field"><legend><b>4</b> ${e(l.extras)}</legend>
          <div class="chips">
            ${x?`<label class="chip"><input type="checkbox" name="rush"><span>${m("bolt",16)} ${e(l.rush)} <small>+${e(s(x))}</small></span></label>`:""}
            ${g.map(p=>`<label class="chip"><input type="checkbox" name="addon" value="${e(p.id)}"><span>${e(r(p.name))} <small>+${e(s(p.p))}</small></span></label>`).join("")}
          </div>
        </fieldset>
        <fieldset class="field"><legend><b>5</b> ${e(l.when)}</legend>
          <div class="row2">
            <label class="field"><span>${e(l.date)}</span><input name="date" type="date" data-date></label>
            ${w.length?`<label class="field"><span>${e(l.slot)}</span><select name="slot">${w.map(p=>`<option>${e(p)}</option>`).join("")}</select></label>`:""}
          </div>
          <p class="hint" data-when-msg hidden></p>
        </fieldset>
      </div>
      <aside class="q-side">
        <div class="ticket">
          <p class="ticket-h">${e(l.estimate)}</p>
          <dl class="lines" data-lines></dl>
          <p class="total"><span>${e(l.total)}</span><b data-total>\u2014</b></p>
          <p class="ready">${m("clock",16)} <span data-ready>\u2014</span></p>
          <p class="fine">${j?`${e(l.diag.replace("{price}",s(j)))} `:""}${e(r(n.note))}</p>
        </div>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(l.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(l.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" dir="ltr"></label>
          </div>
          <label class="field"><span>${e(l.model)}</span><input name="model" maxlength="80" placeholder="${e(l.modelHint)}"></label>
          <label class="field"><span>${e(l.problem)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(l.problemHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(l.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${m("calendar",18)} ${e(l.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${m(u?"check":"arrow",22)} ${e(u?l.done:l.stepTitle)}</p>
          <p>${e(u?l.doneText:l.stepText)}</p>
          <div class="buy">${k(u?"btn--line":void 0)}</div>
          ${u?"":`<button type="button" class="link" data-edit>${e(l.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </aside>
    </form>
  </div>
</section>`}function Oe({site:a,t:n,L:t,devices:r,market:o}){let s=n.worth;return r.length?`<section class="section" id="worth" aria-labelledby="w-title">
  <div class="wrap worth">
    <div>
      <p class="kicker">${e(s.kicker)}</p>
      <h2 id="w-title" class="h2">${e(s.title)}</h2>
      <p class="lead">${e(s.text)}</p>
      <p class="muted small">${e(s.rule)}</p>
    </div>
    <form class="worth-calc" data-worth data-l='${e(JSON.stringify({repair:s.repair,consider:s.consider,replace:s.replace,ratio:s.ratio,years:s.years}))}' onsubmit="return false">
      <label class="field"><span>${e(s.device)}</span><select name="dev">${r.map(c=>`<option value="${e(c.id)}" data-life="${Number(c.life)||5}">${e(t(c.name))}</option>`).join("")}</select></label>
      <div class="row2">
        <label class="field"><span>${e(s.age)}</span><input name="age" type="number" min="0" max="20" step="0.5" value="3" inputmode="decimal"></label>
        <label class="field"><span>${e(s.newPrice)} (${e(B(o))})</span><input name="newPrice" type="number" min="50" max="20000" step="10" value="${o.default?900:Math.round(900*(o.rate||1)/10)*10}" inputmode="numeric"></label>
      </div>
      <label class="field"><span>${e(s.cost)} (${e(B(o))})</span><input name="cost" type="number" min="0" max="20000" step="1" value="" inputmode="numeric" placeholder="${e(s.costHint)}"></label>
      <div class="worth-out" aria-live="polite">
        <div class="meter"><i data-w-bar></i><span class="mark" aria-hidden="true"></span></div>
        <p class="w-ratio" data-w-ratio>\u2014</p>
        <p class="w-verdict" data-w-verdict>\u2014</p>
        <p class="small muted" data-w-life></p>
      </div>
    </form>
  </div>
</section>`:""}function Be({site:a,t:n,L:t,url:r,money:o,conv:s}){var f;let c=((f=a.plans)!=null?f:[]).filter(h=>(h==null?void 0:h.id)&&t(h.name)&&Number(h.basePrice)>0).map(h=>({...h,p:s(h)}));if(!c.length)return"";let i=n.business,d=s(a.onboarding),u=Number(a.annualOff)||0;return`<section class="section section--ink" id="business" aria-labelledby="b-title">
  <div class="wrap">
    <div class="biz-head">
      <div><p class="kicker">${e(i.kicker)}</p><h2 id="b-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
      <img src="${e(P(r,"photos/s-network.webp"))}" alt="" width="1200" height="900" loading="lazy" sizes="${E.wide}">
    </div>
    <form class="plans" data-plans data-onb="${d}" data-off="${u}" data-l='${e(JSON.stringify({mo:i.perMonth,yr:i.perYear,min:i.minNote,onb:i.onbLine}))}' onsubmit="return false">
      <div class="plan-ctl">
        <label class="field"><span>${e(i.devices)} <b data-n-out>10</b></span><input name="n" type="range" min="1" max="100" value="10"></label>
        ${u?`<label class="tick"><input type="checkbox" name="annual"> <span>${e(i.annual.replace("{off}",u))}</span></label>`:""}
      </div>
      <ul class="plan-list">${c.map(h=>`<li class="plan${t(h.badge)?" is-hot":""}" data-plan data-p="${h.p}" data-min="${Number(h.min)||1}">
        ${t(h.badge)?`<span class="tag">${e(t(h.badge))}</span>`:""}
        <h3>${e(t(h.name))}</h3>
        <p class="plan-unit">${e(i.perDevice.replace("{price}",o(h.p)))}</p>
        <p class="plan-total"><b data-plan-total>\u2014</b> <span data-plan-per>${e(i.perMonth)}</span></p>
        <p class="small" data-plan-min hidden></p>
        ${t(h.response)?`<p class="resp">${m("clock",16)} ${e(i.response)}: <b>${e(t(h.response))}</b></p>`:""}
        <ul class="incl">${Ce(t(h.includes)).map(l=>`<li>${m("check",16)} ${e(l)}</li>`).join("")}</ul>
        <a class="btn ${t(h.badge)?"btn--accent":"btn--ghost"} btn--full" href="#contact">${e(i.cta)}</a>
      </li>`).join("")}</ul>
      ${d?'<p class="small onb" data-onb-out></p>':""}
    </form>
  </div>
</section>`}function Fe({site:a,t:n,L:t,url:r}){var s;let o=((s=a.steps)!=null?s:[]).filter(c=>t(c==null?void 0:c.title));return!o.length&&!t(a.privacy)?"":`<section class="section" id="process" aria-labelledby="pc-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.process.kicker)}</p><h2 id="pc-title" class="h2">${e(n.process.title)}</h2></div>
    ${o.length?`<ol class="steps">${o.map((c,i)=>`<li><span class="num">${i+1}</span><b>${e(t(c.title))}</b><p>${e(t(c.text))}</p></li>`).join("")}</ol>`:""}
    ${t(a.privacy)?`<div class="privacy"><img src="${e(P(r,a.processImage||"photos/s-remote.webp"))}" alt="" width="1200" height="900" loading="lazy" sizes="${E.wide}"><div>${m("lock",26)}<h3 class="h3">${e(n.process.privacy)}</h3><p>${e(t(a.privacy))}</p></div></div>`:""}
  </div>
</section>`}function Ge({site:a,t:n,L:t,url:r}){var s;let o=((s=a.gallery)!=null?s:[]).filter(c=>c==null?void 0:c.image);return o.length?`<section class="section section--soft" id="gallery" aria-labelledby="gl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.gallery.kicker)}</p><h2 id="gl-title" class="h2">${e(n.gallery.title)}</h2></div>
    <ul class="gal">${o.map(c=>{var i;return`<li><img src="${e(P(r,c.image))}" alt="${e((i=t(c.caption))!=null?i:"")}" width="1200" height="900" loading="lazy" sizes="${E.card}">${t(c.caption)?`<span>${e(t(c.caption))}</span>`:""}</li>`}).join("")}</ul>
  </div>
</section>`:""}function He({site:a,t:n,L:t,lang:r,rtl:o}){let s=pe(a,n,r,"btn btn--line"),c=he(a);return a.showReviews===!1||!c.length&&!s?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    <div${o?' dir="ltr"':""}>${me(c,r,"reviews",i=>`<figure class="review"${o?' dir="rtl"':""}>
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(d,u)=>`<span class="${u<i.rating?"on":""}">${m("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(i.text))}</blockquote>
      <figcaption>${e(i.name)}${t(i.bought)?`<small>${e(t(i.bought))}</small>`:""}${ue(i,r)}</figcaption>
    </figure>`)}</div>${s}
  </div>
</section>`}function Ie({site:a,t:n,L:t}){var o;let r=((o=a.faq)!=null?o:[]).filter(s=>t(s==null?void 0:s.q));return r.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${r.map((s,c)=>`<details${c===0?" open":""}><summary>${e(t(s.q))}</summary><p>${e(t(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ue({site:a,t:n,L:t,channels:r,contact:o,hours:s,tz:c,branch:i}){var h;let d=encodeURIComponent((h=o.mapQuery)!=null?h:t(o.address)),u=l=>l.length===7?n.visit.everyDay:oe(l,n.days),f=t(i.area)||t(a.area);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div>
      <h2 id="ct-title" class="h2">${e(n.visit.title)}</h2>
      ${t(o.address)?`<p class="addr">${m("pin",18)} ${e(t(o.address))}</p>`:""}
      ${ce({...a,hours:s,timezone:c},n)}
      ${s.length?`<table class="hours"><tbody>${s.map(l=>`<tr><th scope="row">${e(u(l.days))}</th><td dir="ltr">${e(l.open)} \u2013 ${e(l.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${f?`<p class="areas">${m("truck",16)} ${e(f)}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#quote">${e(n.nav.book)}</a>
        ${r.map(l=>{var b;return`<a class="btn btn--ghost" href="${e(H(l,o))}" ${ie(l)}>${m(l,18)} ${e((b=n.via[l])!=null?b:l)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${d}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function We({site:a,t:n,L:t,market:r,contact:o}){var c;let s=Object.entries((c=a.social)!=null?c:{}).filter(([,i])=>i);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(t(a.tagline))}</p></div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${o.phone?`<li>${e(n.footer.hotline)}: <a href="tel:${N(o.phone)}" dir="ltr">${e(o.phone)}</a></li>`:""}
      ${o.email?`<li><a href="mailto:${e(o.email)}">${e(o.email)}</a></li>`:""}
      ${t(o.address)?`<li>${e(t(o.address))}</li>`:""}</ul></div>
    ${s.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${s.map(([i,d])=>`<li><a href="${e(d)}" target="_blank" rel="noopener">${e(i==="tiktok"?"TikTok":i==="youtube"?"YouTube":i[0].toUpperCase()+i.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ge(a,n,r.lang)}</div>
</footer>`}function _e({site:a,market:n,L:t,abs:r,services:o,contact:s,hours:c}){return{"@context":"https://schema.org","@type":"ComputerStore",additionalType:"https://schema.org/ProfessionalService",name:a.name,url:r(`${n.id}/`),description:t(a.intro),image:r(V(a.heroImage||"photos/hero.webp")),telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:t(s.address)},openingHoursSpecification:se(c),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:o.map(i=>({"@type":"Offer",itemOffered:{"@type":"Service",name:t(i.name)},priceSpecification:{"@type":"PriceSpecification",minPrice:i.from,maxPrice:Math.max(...i.variants.map(d=>d.price)),priceCurrency:n.currency}}))}}}var Ke=({site:a,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(t=>n(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:n(t.q),acceptedAnswer:{"@type":"Answer",text:n(t.a)}}))});export{ia as renderSite};
