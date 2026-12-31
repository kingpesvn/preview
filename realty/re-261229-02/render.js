var je={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>je[t]);function E(a,t,n="vi"){var c,s,r;return a==null?"":typeof a!="object"?String(a):(r=(s=(c=a[t])!=null?c:a[n])!=null?s:Object.values(a)[0])!=null?r:""}var Ce={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},A=a=>{var t;return(t=Ce[a])!=null?t:"en-US"};function Te(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function V(a,t){var c,s;if(t.default)return a.basePrice;let n=(s=(c=a.prices)==null?void 0:c[t.id])!=null?s:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:Te(a.basePrice*t.rate,t.rounding)}var Le=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function se(a,t){let n={style:"currency",currency:t.currency};return Le.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(A(t.lang),n).format(a)}function ie(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var L=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,j=(a,t)=>{let n=L(t);return n==null?t:a(n)},z=(a="")=>String(a).replace(/\D/g,"");function B(a,t,n=""){switch(a){case"phone":return`tel:${z(t.phone)}`;case"zalo":return`https://zalo.me/${z(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${z(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var O=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Re=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function le(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let c={};for(let[s,r]of t.searchParams){if(!/^entry\.\d+$/.test(s))continue;let l=r.trim().replace(/^\{|\}$/g,"").toLowerCase();Re.includes(l)&&(c[l]=s)}return Object.keys(c).length?c.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:c}:{error:"no-phone"}:{error:"no-fields"}}var qe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},M=(a,t=20,n="")=>{var c;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(c=qe[a])!=null?c:""}</svg>`},R=[1,2,3,4,5,6,0];function pe(a,t){let n=a.map(s=>R.indexOf(s)).sort((s,r)=>s-r);return n.every((s,r)=>r===0||s===n[r-1]+1)&&n.length>2?`${t[R[n[0]]]} \u2013 ${t[R[n.at(-1)]]}`:n.map(s=>t[R[s]]).join(", ")}function de(a){var n,c;return(c=(n=new Intl.NumberFormat(A(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:n.value)!=null?c:a.currency}var he=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',ue=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`;var ce={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ee=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Ae=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&Ee.test(n.hostname)?n.href:""}catch{return""}},me=(a,t,n,c="btn btn--line")=>{var l;let s=Ae(a);if(!s)return"";let r=typeof t.reviews=="object"&&((l=t.reviews)==null?void 0:l.google)||ce[n]||ce.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${c}" href="${e(s)}" target="_blank" rel="noopener">${M("star",16)} ${e(r)}</a></p>`},q={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ge={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},fe=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ve(a,t){var r,l,o;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((r=a==null?void 0:a.date)!=null?r:"").trim());if(!n)return"";let c=new Date(Date.UTC(+n[1],+n[2]-1,+((l=n[3])!=null?l:1)));if(Number.isNaN(c.getTime()))return"";let s=new Intl.DateTimeFormat((o=ge[t])!=null?o:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(c);return`<time class="rv-date" datetime="${e(a.date)}">${e(s)}</time>`}function Ve(a,t){var l,o;let n=a.filter(i=>i.rating>=1&&i.rating<=5);if(n.length<2)return"";let c=n.reduce((i,g)=>i+Number(g.rating),0)/n.length,s=(l=q[t])!=null?l:q.en,r=new Intl.NumberFormat((o=ge[t])!=null?o:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(c);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${M("star",18)}</span><strong>${r}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(a.length)))}</span></p>`}function be(a,t,n,c){var l;if(!a.length)return"";let s=(l=q[t])!=null?l:q.en,r=o=>`<button type="button" class="rv-btn" data-rv-${o} aria-label="${e(o==="prev"?s.prev:s.next)}">${M("arrow",18,o==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ve(a,t)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(c).join("")}</div>
      <div class="rv-nav" hidden>${r("prev")}${r("next")}</div>
    </div>${Be}`}var Be=`<style>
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
upd()}})()<\/script>`;var ye=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function $e({site:a,markets:t,url:n,abs:c}){var l;let s=(l=t.find(o=>o.default))!=null?l:t[0],r=t.map(o=>({id:o.id,lang:o.lang,country:o.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${c(`${s.id}/`)}">
${t.map(o=>`<link rel="alternate" hreflang="${e(o.lang)}-${e(o.country)}" href="${c(`${o.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(r)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(o=>`<a href="${n(`${o.id}/`)}">${e(o.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Oe="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700;800&family=Manrope:wght@400;600;700&family=Be+Vietnam+Pro:wght@400;600&display=swap",ke=a=>String(a!=null?a:"").split(`
`).map(t=>t.trim()).filter(Boolean),Fe=.09290304,Ie=a=>a.units==="m"?"m":"ft",xe=(a,t)=>Math.round(t==="m"?(Number(a)||0)*Fe:Number(a)||0);function Ge(a){var i;let t=Math.max(0,Number(a.base)||0),n=Math.round(t*((Number(a.factor)||1)-1)),c=Math.max(0,Number(a.garage)||0),s=Math.max(0,Number(a.land)||0),r=((i=a.upgrades)!=null?i:[]).reduce((g,d)=>g+(Number(d)||0),0),l=t?t+n+c+s+r:0,o=Number(a.area)||0;return{base:t,finish:n,garage:c,land:s,upgrades:r,total:l,perArea:o>0&&l?Math.round(l/o):0,months:t?(Number(a.months)||0)+(Number(a.finishMonths)||0):0}}var Me=(a,t)=>{let n=new Date(`${a}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),n.toISOString().slice(0,10)};function He(a,t,n=1){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a!=null?a:"")))return{rows:[],end:"",weeks:0};let c=a,s=0,r=(t!=null?t:[]).map(l=>{let o=Math.max(1,Math.ceil((Number(l.weeks)||1)*(Number(n)||1))),i=c,g=Me(c,o*7-1);return c=Me(g,1),s+=o,{id:l.id,weeks:o,from:i,to:g}});return{rows:r,end:r.length?r[r.length-1].to:"",weeks:s}}function ba({site:a,catalog:t,i18n:n,template:c,basePath:s="/",siteUrl:r=a.domain}){let l=ie(s),o=$=>new URL(l($),r).href,i=t.markets,g=le(a.orderForm),d=g&&!g.error?g:null,y=i.map($=>{var F,I,G,H,U,W,_,K,J,Z,Y,Q,X,ee,ae,te,ne,oe,re;let m=$.lang,w=(I=(F=n[m])!=null?F:n.en)!=null?I:n.vi,x=(H=(G=a.branches)==null?void 0:G[$.id])!=null?H:{},v={...a,contact:{...(U=a.contact)!=null?U:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(h=>x[h]).map(h=>[h,x[h]]))},timezone:(W=x.timezone)!=null?W:a.timezone,hours:(_=x.hours)!=null?_:a.hours,heroKicker:(K=x.kicker)!=null?K:a.heroKicker,issue:(J=x.issue)!=null?J:a.issue,lots:(Z=x.lots)!=null?Z:a.lots,license:(Y=x.license)!=null?Y:a.license},u=h=>E(h,m,"en"),b=h=>se(h,$).replace(/[.,]00(?=\D*$)/,""),k=Ie($),S=w.units[k==="m"?"m2":"sqft"],N=h=>new Intl.NumberFormat(m).format(h),D=h=>{var C;return h&&Number(h.basePrice)>0&&(C=V(h,$))!=null?C:0},P=((Q=t.products)!=null?Q:[]).map(h=>({...h,price:V(h,$),area:xe(h.sqft,k)})).filter(h=>h.price&&u(h.name)),p=(X=v.build)!=null?X:{},f=((ee=p.finishes)!=null?ee:[]).filter(h=>u(h.name)).map(h=>({id:h.id,n:u(h.name),factor:Number(h.factor)||1,months:Number(h.months)||0,text:u(h.text)})),T=((ae=p.upgrades)!=null?ae:[]).filter(h=>u(h.name)).map(h=>({id:h.id,n:u(h.name),price:D(h.rate)})),we=h=>k==="m"?`${N(xe(h,k))} ${w.units.m2}`:`${N(Math.round((Number(h)||0)/435.6)/100)} ${w.units.ac}`,De=((te=v.lots)!=null?te:[]).filter(h=>u(h.name)).map(h=>{var C;return{id:h.id,n:u(h.name),community:u(h.community),size:we(h.size),premium:D(h.premium),status:(C=h.status)!=null?C:"available"}}),Se={garage3:D(p.garage3),ownLand:D(p.ownLand)},Ne=((ne=v.phases)!=null?ne:[]).filter(h=>u(h.name)).map(h=>({id:h.id,n:u(h.name),weeks:Number(h.weeks)||1})),ze=(re=(oe=v.orderChannels)==null?void 0:oe[$.id])!=null?re:["phone"],Pe={site:v,catalog:t,market:$,markets:i,lang:m,t:w,L:u,url:l,abs:o,money:b,nf:N,units:k,u2:S,plans:P,finishes:f,upgrades:T,lots:De,buildData:Se,phases:Ne,channels:ze,gform:d,template:c};return{path:`${$.id}/index.html`,html:Ue(Pe)}});return y.push({path:"index.html",html:$e({site:a,markets:i,url:l,abs:o})}),y}function Ue(a){var v,u,b,k,S,N,D,P,p;let{site:t,market:n,markets:c,lang:s,t:r,L:l,url:o,abs:i}=a,g=`${t.name} \xB7 ${l(t.tagline)}`,d=(v=t.theme)!=null?v:{},y=["primary","ink","bg","surface","soft","accent"].filter(f=>d[f]).map(f=>`--${f}:${d[f]}`).join(";"),$=(u=c.find(f=>f.default))!=null?u:c[0],m=c.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:o(`${f.id}/`)})),w=(b=t.contact)!=null?b:{},x={tz:(k=t.timezone)!=null?k:"America/New_York",hours:((S=t.hours)!=null?S:[]).filter(f=>f==null?void 0:f.open).map(f=>{var T;return{days:((T=f.days)!=null?T:[]).map(Number),from:f.open,to:f.close}})};return`<!doctype html>
<html lang="${e(s)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(g)}</title>
<meta name="description" content="${e(l(t.intro))}">
<link rel="canonical" href="${i(`${n.id}/`)}">
${c.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${i(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${i(`${$.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(g)}">
<meta property="og:description" content="${e(l(t.intro))}">
<meta property="og:url" content="${i(`${n.id}/`)}">
${t.heroImage?`<meta property="og:image" content="${e(i(L(t.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(t.name)}">
<meta name="theme-color" content="${e((N=d.bg)!=null?N:"#F6F3EE")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Oe}">
<link rel="stylesheet" href="${o("assets/style.css")}">
<style>:root{${y}}</style>
${O(oa(a))}${((D=t.faq)!=null?D:[]).length?O(ra(a)):""}
<script src="${o("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(m))}' data-copied="${e(r.copied)}" data-wa="${e(z((P=w.whatsapp)!=null?P:""))}" data-email="${e((p=w.email)!=null?p:"")}" data-currency="${e(n.currency)}" data-lang="${e(s)}" data-time='${e(JSON.stringify(x))}'>
<a class="skip" href="#main">${e(r.skip)}</a>
${ue(r)}
${We(a)}
<main id="main">
${[_e,Ke,Je,Ze,Ye,Qe,Xe,ea,aa,ta].map(f=>f(a)).join(`
`)}
</main>
${na(a)}
<nav class="dock" aria-label="${e(r.nav.contact)}">
  ${w.phone?`<a href="tel:${z(w.phone)}">${M("phone",20)}<span>${e(r.nav.call)}</span></a>`:`<a href="#plans">${M("home",20)}<span>${e(r.nav.plans)}</span></a>`}
  <a class="primary" href="#book">${M("calendar",20)}<span>${e(r.nav.book)}</span></a>
</nav>
</body>
</html>
`}function We({site:a,market:t,markets:n,t:c,L:s,url:r}){let l=[["#plans",c.nav.plans],["#estimate",c.nav.estimate],["#lots",c.nav.lots],["#timeline",c.nav.timeline],["#book",c.nav.contact]];return`<header class="top">
  <div class="wrap top-strip">
    <span class="issue">${e(s(a.issue)||s(a.heroKicker)||"")}</span>
    <div class="top-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(c.market.label)}">${M("globe",15)}<span>${e(t.id.toUpperCase())} \xB7 ${e(de(t))}</span></summary>
        <ul>${n.map(o=>`<li><a href="${r(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===t.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--ink btn--sm hide-sm" href="#book">${e(c.nav.book)}</a>
      <details class="mnav"><summary aria-label="${e(c.nav.openMenu)}">${M("menu",22)}</summary><nav aria-label="Menu">${l.map(([o,i])=>`<a href="${o}">${e(i)}</a>`).join("")}</nav></details>
    </div>
  </div>
  <div class="wrap plate">
    <a class="brand" href="${r(`${t.id}/`)}">${a.logo?`<img src="${e(j(r,a.logo))}" alt="" width="40" height="40">`:""}<span>${e(a.name)}</span></a>
  </div>
  <nav class="wrap contents" aria-label="Menu">${l.map(([o,i])=>`<a href="${o}">${e(i)}</a>`).join("")}</nav>
</header>`}function _e({site:a,t,L:n,url:c}){var l,o;let s=((l=a.stats)!=null?l:[]).filter(i=>n(i==null?void 0:i.value)).slice(0,4),r=[["#plans",t.nav.plans,t.plans.title],["#estimate",t.nav.estimate,t.est.title],["#lots",t.nav.lots,t.lots.title],["#timeline",t.nav.timeline,t.tl.title]];return`<section class="cover">
  <div class="wrap cover-in">
    <div class="cover-text">
      ${n(a.heroKicker)?`<p class="eyebrow">${e(n(a.heroKicker))}</p>`:""}
      <h1 class="h1">${e(n(a.tagline))}</h1>
      ${n(a.intro)?`<p class="lead drop">${e(n(a.intro))}</p>`:""}
      <div class="actions">
        <a class="btn btn--ink" href="#plans">${M("home",18)} ${e(t.hero.plans)}</a>
        <a class="btn btn--line" href="#estimate">${M("layers",18)} ${e(t.hero.estimate)}</a>
      </div>
      <div class="inside"><p class="inside-h">${e(t.hero.inside)}</p><ol>${r.map(([i,g,d],y)=>`<li><a href="${i}"><span class="pg">${String(y+2).padStart(2,"0")}</span><b>${e(g)}</b><span>${e(d)}</span></a></li>`).join("")}</ol></div>
    </div>
    ${a.heroImage?`<figure class="cover-img"><img src="${e(j(c,a.heroImage))}" alt="${e((o=n(a.heroAlt))!=null?o:"")}" width="900" height="1125" fetchpriority="high">${n(a.heroCaption)?`<figcaption>${e(n(a.heroCaption))}</figcaption>`:""}</figure>`:""}
  </div>
  ${s.length?`<div class="wrap"><dl class="stats">${s.map(i=>`<div><dd>${e(n(i.value))}</dd><dt>${e(n(i.label))}</dt></div>`).join("")}</dl></div>`:""}
</section>`}function Ke({t:a,L:t,url:n,money:c,nf:s,plans:r,u2:l}){if(!r.length)return"";let o=a.plans,i=[...new Set(r.map(d=>Number(d.beds)||0))].sort((d,y)=>d-y).filter((d,y)=>y>0),g=[...new Set(r.map(d=>Number(d.stories)||1))].sort();return`<section class="section" id="plans" aria-labelledby="pl-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="pl-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="filters" data-plan-filter>
      <fieldset><legend>${e(o.filterBeds)}</legend><div class="chips"><label class="chip"><input type="radio" name="beds" value="0" checked><span>${e(o.any)}</span></label>${i.map(d=>`<label class="chip"><input type="radio" name="beds" value="${d}"><span>${e(o.bedsMin.replace("{n}",d))}</span></label>`).join("")}</div></fieldset>
      ${g.length>1?`<fieldset><legend>${e(o.filterStories)}</legend><div class="chips"><label class="chip"><input type="radio" name="stories" value="0" checked><span>${e(o.any)}</span></label>${g.map(d=>{var y;return`<label class="chip"><input type="radio" name="stories" value="${d}"><span>${e((y=o[`story${d}`])!=null?y:String(d))}</span></label>`}).join("")}</div></fieldset>`:""}
      <p class="small muted" data-plan-count data-t="${e(o.shown)}" aria-live="polite">${e(o.shown.replace("{n}",r.length))}</p>
    </div>
    <div class="cards">${r.map((d,y)=>{var $;return`<article class="card plan-card" data-plan="${e(d.id)}" data-beds="${Number(d.beds)||0}" data-stories="${Number(d.stories)||1}">
      ${d.image?`<img src="${e(j(n,d.image))}" alt="" width="600" height="450" loading="lazy">`:""}
      <div class="card-b">
        <p class="no">No. ${String(y+1).padStart(2,"0")}${t(d.badge)?` \xB7 <span class="tag">${e(t(d.badge))}</span>`:""}</p>
        <h3 class="h3">${e(t(d.name))}</h3>
        <ul class="specs">
          <li>${M("home",15)} ${e(o.beds.replace("{n}",s(d.beds)))}</li>
          <li>${e(o.baths.replace("{n}",s(d.baths)))}</li>
          <li>${e(`${s(d.area)} ${l}`)}</li>
          <li>${e(($=o[`story${d.stories}`])!=null?$:"")}</li>
          ${d.garage?`<li>${e(o.garage.replace("{n}",d.garage))}</li>`:""}
        </ul>
        ${ke(t(d.includes)).length?`<p class="muted small">${ke(t(d.includes)).map(e).join(" \xB7 ")}</p>`:""}
        <p class="price"><small>${e(o.from)}</small> ${e(c(d.price))}</p>
        <a class="link" href="#estimate" data-pick-plan="${e(d.id)}">${e(o.price)} \u2192</a>
      </div>
    </article>`}).join("")}</div>
    <p class="empty" data-plan-none hidden>${e(o.none)}</p>
  </div>
</section>`}function Je(a){var D,P;let{site:t,t:n,L:c,money:s,nf:r,plans:l,finishes:o,upgrades:i,lots:g,buildData:d,u2:y,units:$}=a;if(!l.length)return"";let m=n.est,w=l[0],x=(D=o[0])!=null?D:{id:"std",factor:1,months:0},v=g.filter(p=>p.status==="available"),u=!v.length,b=u?d.ownLand:v[0].premium,k=Ge({base:w.price,area:w.area,factor:x.factor,finishMonths:x.months,garage:0,land:b,upgrades:[],months:w.months}),S={plans:l.map(p=>({id:p.id,n:c(p.name),price:p.price,area:p.area,garage:Number(p.garage)||0,months:Number(p.months)||0,stories:Number(p.stories)||1})),finishes:o.map(p=>({id:p.id,n:p.n,factor:p.factor,months:p.months})),upgrades:i.map(p=>({id:p.id,n:p.n,price:p.price})),lots:g.map(p=>({id:p.id,n:p.n,premium:p.premium,status:p.status})),...d},N={u2:y,months:m.monthsN,own:m.ownLand,g3:m.garage3};return`<section class="section section--rule" id="estimate" aria-labelledby="es-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(m.kicker)}</p><h2 id="es-title" class="h2">${e(m.title)}</h2><p class="lead">${e(m.text)}</p></div>
    <form class="plan" data-est data-d='${e(JSON.stringify(S))}' data-l='${e(JSON.stringify(N))}' novalidate onsubmit="return false">
      <div class="plan-opts">
        <label><span>${e(m.plan)}</span><select name="plan" data-e-plan>${l.map((p,f)=>`<option value="${e(p.id)}"${f===0?" selected":""}>${e(c(p.name))} \xB7 ${e(`${r(p.area)} ${y}`)} \xB7 ${e(s(p.price))}</option>`).join("")}</select></label>
        ${o.length?`<fieldset><legend>${e(m.finish)}</legend><div class="mats">${o.map((p,f)=>`<label class="mat"><input type="radio" name="finish" value="${e(p.id)}"${f===0?" checked":""}><span><b>${e(p.n)}</b><small>${e(p.factor>1?`+${Math.round((p.factor-1)*100)}%`:m.included)}${p.text?` \xB7 ${e(p.text)}`:""}</small></span></label>`).join("")}</div></fieldset>`:""}
        ${d.garage3?`<label class="check" data-e-garage><input type="checkbox" name="garage3"><span>${e(m.garage3)} <small>${e(s(d.garage3))}</small></span></label>`:""}
        <fieldset><legend>${e(m.land)}</legend><div class="chips">
          <label class="chip"><input type="radio" name="land" value="lot"${u?" disabled":" checked"}><span>${e(m.ourLot)}</span></label>
          <label class="chip"><input type="radio" name="land" value="own"${u?" checked":""}><span>${e(m.ownLand)}</span></label>
        </div></fieldset>
        ${g.length?`<label data-e-lotrow${u?" hidden":""}><span>${e(m.lot)}</span><select name="lot" data-e-lot>${g.map(p=>{var f;return`<option value="${e(p.id)}"${p.status!=="available"?" disabled":""}${v[0]&&p.id===v[0].id?" selected":""}>${e(p.n)} \xB7 ${e(p.community)} \xB7 ${e(p.premium?`+${s(p.premium)}`:n.lots.noPremium)}${p.status!=="available"?` (${e((f=n.lots[p.status])!=null?f:"")})`:""}</option>`}).join("")}</select></label>`:""}
        <p class="small muted" data-e-ownrow${u?"":" hidden"}>${e(m.prep.replace("{price}",s(d.ownLand)))}</p>
        ${i.length?`<fieldset><legend>${e(m.upgrades)}</legend><div class="ups">${i.map(p=>`<label class="check"><input type="checkbox" name="up" value="${e(p.id)}"><span>${e(p.n)} <small>${e(s(p.price))}</small></span></label>`).join("")}</div></fieldset>`:""}
        <noscript><p class="small">${e(m.noJs)}</p></noscript>
      </div>
      <div class="receipt" aria-live="polite">
        <dl>
          <div><dt>${e(m.base)}</dt><dd data-e-base>${e(s(k.base))}</dd></div>
          <div><dt>${e(m.finishCost)}</dt><dd data-e-finish>${e(s(k.finish))}</dd></div>
          <div><dt>${e(m.garageCost)}</dt><dd data-e-garagec>${e(s(k.garage))}</dd></div>
          <div><dt>${e(m.landCost)}</dt><dd data-e-land>${e(s(k.land))}</dd></div>
          <div><dt>${e(m.upCost)}</dt><dd data-e-ups>${e(s(k.upgrades))}</dd></div>
          <div class="big"><dt>${e(m.total)}</dt><dd data-e-total>${e(s(k.total))}</dd></div>
          <div><dt>${e(m.perArea.replace("{u}",y))}</dt><dd data-e-per>${e(s(k.perArea))}</dd></div>
          <div><dt>${e(m.time)}</dt><dd data-e-months>${e(m.monthsN.replace("{n}",k.months))}</dd></div>
        </dl>
        <p class="small muted">${e(c((P=t.build)==null?void 0:P.note)||m.note)}</p>
        <a class="btn btn--ink btn--full" href="#book" data-use>${e(m.use)}</a>
      </div>
    </form>
  </div>
</section>`}function Ze({site:a,t,L:n,url:c,money:s,lots:r}){if(!r.length)return"";let l=t.lots;return`<section class="section section--paper" id="lots" aria-labelledby="lt-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(l.kicker)}</p><h2 id="lt-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p></div>
    ${a.lotImage?`<img class="lots-img" src="${e(j(c,a.lotImage))}" alt="" width="1200" height="500" loading="lazy">`:""}
    <label class="check"><input type="checkbox" data-lot-open><span>${e(l.onlyOpen)}</span></label>
    <div class="lots" role="list">${r.map(o=>{var i;return`<div class="lot lot--${e(o.status)}" role="listitem" data-lot="${e(o.id)}" data-status="${e(o.status)}">
      <p class="lot-n"><b>${e(o.n)}</b><span class="st st--${e(o.status)}">${e((i=l[o.status])!=null?i:o.status)}</span></p>
      <p class="muted">${e(o.community)}</p>
      <dl><div><dt>${e(l.size)}</dt><dd>${e(o.size)}</dd></div><div><dt>${e(l.premium)}</dt><dd>${e(o.premium?`+${s(o.premium)}`:l.noPremium)}</dd></div></dl>
      ${o.status==="available"?`<a class="link" href="#estimate" data-pick-lot="${e(o.id)}">${e(l.choose)} \u2192</a>`:""}
    </div>`}).join("")}</div>
  </div>
</section>`}function Ye({site:a,t,L:n,lang:c,plans:s,phases:r,finishes:l,nf:o}){var x;if(!r.length)return"";let i=t.tl,g=v=>new Intl.DateTimeFormat(c,{timeZone:"UTC",month:"short",day:"numeric",year:"numeric"}).format(new Date(`${v}T12:00:00Z`)),d=(x=a.sampleStart)!=null?x:"2027-03-01",y=s[0],$=Number(a.storyFactor)||1.15,m=He(d,r,y&&Number(y.stories)>1?$:1),w={phases:r.map(v=>({id:v.id,weeks:v.weeks})),storyFactor:$,lead:Number(a.startLead)||45,finishWeeks:Object.fromEntries(l.map(v=>[v.id,v.months*4]))};return`<section class="section section--rule" id="timeline" aria-labelledby="tl-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(i.kicker)}</p><h2 id="tl-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
    <form class="tl" data-tl data-d='${e(JSON.stringify(w))}' data-l='${e(JSON.stringify({weeks:i.weeksN}))}' novalidate onsubmit="return false">
      <div class="tl-in">
        <label><span>${e(i.start)}</span><input type="date" name="start" value="${e(d)}" data-tl-start></label>
        <label><span>${e(i.plan)}</span><select name="tlplan" data-tl-plan>${s.map((v,u)=>{var b,k;return`<option value="${e(v.id)}" data-stories="${Number(v.stories)||1}"${u===0?" selected":""}>${e(n(v.name))} \xB7 ${e((k=(b=i[`story${v.stories}`])!=null?b:t.plans[`story${v.stories}`])!=null?k:"")}</option>`}).join("")}</select></label>
      </div>
      <ol class="phases">${r.map((v,u)=>{let b=m.rows[u];return`<li data-ph="${e(v.id)}"><span class="pg">${String(u+1).padStart(2,"0")}</span><b>${e(v.n)}</b><span class="ph-w" data-ph-w>${e(i.weeksN.replace("{n}",o(b.weeks)))}</span><span class="ph-d" data-ph-d>${e(`${g(b.from)} \u2013 ${g(b.to)}`)}</span></li>`}).join("")}</ol>
      <p class="tl-end">${e(i.moveIn)} <b data-tl-end>${e(g(m.end))}</b> \xB7 <span data-tl-weeks>${e(i.weeksN.replace("{n}",o(m.weeks)))}</span></p>
      <p class="small muted">${e(n(a.timelineNote)||i.note)}</p>
    </form>
  </div>
</section>`}function Qe({site:a,t,L:n}){var s;let c=((s=a.steps)!=null?s:[]).filter(r=>n(r==null?void 0:r.title));return c.length?`<section class="section" id="process" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.steps.kicker)}</p><h2 id="st-title" class="h2">${e(t.steps.title)}</h2></div>
    <ol class="steps">${c.map((r,l)=>`<li><span class="pg">${String(l+1).padStart(2,"0")}</span><b>${e(n(r.title))}</b><p class="muted">${e(n(r.text))}</p></li>`).join("")}</ol>
  </div>
</section>`:""}function Xe({site:a,t,L:n,url:c}){var r;let s=((r=a.promises)!=null?r:[]).filter(l=>n(l==null?void 0:l.title));return s.length?`<section class="section section--ink" id="promise" aria-labelledby="pr-title">
  <div class="wrap promise">
    <div><p class="eyebrow">${e(t.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(t.promises.title)}</h2>
      ${a.promiseImage?`<img src="${e(j(c,a.promiseImage))}" alt="" width="800" height="600" loading="lazy">`:""}</div>
    <ul class="plain">${s.map(l=>{var o;return`<li>${M((o=l.icon)!=null?o:"shield",22)}<div><b>${e(n(l.title))}</b><p>${e(n(l.text))}</p></div></li>`}).join("")}</ul>
  </div>
</section>`:""}function ea({site:a,t,L:n,lang:c}){let s=me(a,t,c,"btn btn--line"),r=fe(a);return a.showReviews===!1||!r.length&&!s?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${be(r,c,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(o,i)=>`<span class="${i<l.rating?"on":""}">${M("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(l.text))}</blockquote>
      <figcaption>${e(l.name)}${n(l.bought)?`<small>${e(n(l.bought))}</small>`:""}${ve(l,c)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}function aa({site:a,t,L:n}){var s;let c=((s=a.faq)!=null?s:[]).filter(r=>n(r==null?void 0:r.q));return c.length?`<section class="section section--rule" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${c.map((r,l)=>`<details${l===0?" open":""}><summary>${e(n(r.q))}</summary><p>${e(n(r.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function ta(a){var w,x,v;let{site:t,t:n,L:c,channels:s,gform:r,market:l,plans:o}=a,i=n.book,g=(w=t.contact)!=null?w:{},d=n.orderText.replace(/\{\w+\}/g,"\u2026"),y=r?` data-gform="${e(r.action)}" data-gmap='${e(JSON.stringify(r.fields))}'`:"",$=u=>s.map((b,k)=>{var S;return`<button type="submit" class="btn ${u!=null?u:k?"btn--line":"btn--ink"}" data-channel="${e(b)}" data-href="${e(B(b,g,d))}">${M(b,18)} ${e(b==="phone"?i.call:i.send.replace("{channel}",(S=n.via[b])!=null?S:b))}</button>`}).join(""),m=((x=t.hours)!=null?x:[]).filter(u=>u==null?void 0:u.open);return`<section class="section" id="book" aria-labelledby="br-title">
  <div class="wrap book">
    <form class="book-form" data-book${y} data-text="${e(n.orderText)}" data-market="${e(`${l.id.toUpperCase()} \xB7 ${l.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="eyebrow">${e(i.kicker)}</p>
        <h2 id="br-title" class="h2">${e(i.title)}</h2>
        <p class="lead">${e(i.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(i.plan)}</span><b data-cfg-text></b></p>
        <div class="fields">
          <label><span>${e(i.home)}</span><select name="home" data-home><option value="">${e(i.homeAny)}</option>${o.map(u=>`<option value="${e(u.id)}">${e(c(u.name))}</option>`).join("")}</select></label>
          <label><span>${e(i.land)}</span><select name="land" data-land><option value="unsure">${e(i.landUnsure)}</option><option value="lot">${e(i.landLot)}</option><option value="own">${e(i.landOwn)}</option></select></label>
          <label><span>${e(i.day)}</span><select name="day" data-day><option value="">${e(i.dayAsk)}</option></select><noscript><input name="date" type="date"></noscript></label>
          <label><span>${e(i.window)}</span><select name="window">${((v=t.windows)!=null?v:[]).map(u=>`<option>${e(u)}</option>`).join("")}</select></label>
          <label class="wide"><span>${e(i.address)} *</span><input name="site" maxlength="120" required placeholder="${e(i.addressHint)}"></label>
          <label><span>${e(i.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(i.phone)} *</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
          <label class="wide"><span>${e(i.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="wide"><span>${e(i.note)}</span><textarea name="note" rows="3" maxlength="1200" placeholder="${e(i.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(i.required)}</p>
        <button type="submit" class="btn btn--ink btn--full" data-order-submit>${M("calendar",18)} ${e(i.submit)}</button>
        <noscript><p>${s.map(u=>{var b;return`<a href="${e(B(u,g,d))}" ${he(u)}>${e((b=n.via[u])!=null?b:u)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${r?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${M(r?"check":"arrow",22)} ${e(r?i.done:i.stepTitle)}</p>
        <p>${e(r?i.doneText:i.stepText)}</p>
        <div class="buy">${$(r?"btn--line":void 0)}</div>
        ${r?"":`<button type="button" class="link back" data-edit>${e(i.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      <h3 class="h3">${e(n.visit.title)}</h3>
      <p class="mono" data-open data-l='${e(JSON.stringify({open:n.hero.openNow,closed:n.hero.closedNow,at:n.hero.opensAt}))}'></p>
      <ul class="hrs">${m.map(u=>{var b;return`<li><span>${e(pe(((b=u.days)!=null?b:[]).map(Number),n.days))}</span><b>${e(u.open)}\u2013${e(u.close)}</b></li>`}).join("")}</ul>
      ${c(g.address)?`<p>${M("pin",18)} ${e(c(g.address))}</p>`:""}
      ${g.phone?`<p>${M("phone",18)} <a href="tel:${z(g.phone)}">${e(g.phone)}</a></p>`:""}
      ${g.mapQuery?`<a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.mapQuery)}" target="_blank" rel="noopener">${e(n.visit.directions)} \u2192</a>`:""}
    </aside>
  </div>
</section>`}function na({site:a,t,L:n,market:c}){var l,o;let s=(l=a.contact)!=null?l:{},r=Object.entries((o=a.social)!=null?o:{}).filter(([,i])=>i);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p>${n(a.license)?`<p class="small muted">${e(n(a.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${s.phone?`<li><a href="tel:${z(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${n(s.address)?`<li>${e(n(s.address))}</li>`:""}</ul></div>
    ${r.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${r.map(([i,g])=>`<li><a href="${e(g)}" target="_blank" rel="noopener">${e(i==="tiktok"?"TikTok":i==="youtube"?"YouTube":i[0].toUpperCase()+i.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ye(a,t,c.lang)}</div>
</footer>`}function oa({site:a,market:t,L:n,abs:c,plans:s}){var l;let r=(l=a.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"GeneralContractor",name:a.name,url:c(`${t.id}/`),...a.heroImage?{image:c(L(a.heroImage))}:{},description:n(a.intro),telephone:r.phone,email:r.email,...n(r.address)?{address:n(r.address)}:{},makesOffer:s.map(o=>({"@type":"Offer",name:n(o.name),price:o.price,priceCurrency:t.currency}))}}var ra=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{xe as areaIn,He as buildTimeline,Ge as homeQuote,ba as renderSite,Ie as unitOf};
