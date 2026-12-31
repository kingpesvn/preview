var ye={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},t=(e="")=>String(e).replace(/[&<>"']/g,n=>ye[n]);function G(e,n,a="vi"){var r,i,s;return e==null?"":typeof e!="object"?String(e):(s=(i=(r=e[n])!=null?r:e[a])!=null?i:Object.values(e)[0])!=null?s:""}var $e={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},E=e=>{var n;return(n=$e[e])!=null?n:"en-US"};function xe(e,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(e)-.01);let a=Number(n)||1;return Math.max(a,Math.round(e/a)*a)}function ee(e,n){var r,i;if(n.default)return e.basePrice;let a=(i=(r=e.prices)==null?void 0:r[n.id])!=null?i:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:xe(e.basePrice*n.rate,n.rounding)}var ke=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function te(e,n){let a={style:"currency",currency:n.currency};return ke.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(E(n.lang),a).format(e)}function ae(e="/"){let n=e.endsWith("/")?e:`${e}/`;return(a="")=>n+String(a).replace(/^\//,"")}var H=(e="")=>e.startsWith("uploads/")?e:/^([a-z]+:|\/)/i.test(e)?null:`assets/${e}`,B=(e,n)=>{let a=H(n);return a==null?n:e(a)},z=(e="")=>String(e).replace(/\D/g,"");function I(e,n,a=""){switch(e){case"phone":return`tel:${z(n.phone)}`;case"zalo":return`https://zalo.me/${z(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${z(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var U=e=>`<script type="application/ld+json">${JSON.stringify(e).replace(/</g,"\\u003c")}<\/script>`,Me=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ne(e){if(!e||typeof e!="string")return null;let n;try{n=new URL(e.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let r={};for(let[i,s]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let o=s.trim().replace(/^\{|\}$/g,"").toLowerCase();Me.includes(o)&&(r[o]=i)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var we={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},m=(e,n=20,a="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(r=we[e])!=null?r:""}</svg>`},O=[1,2,3,4,5,6,0],De=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function oe(e,n){let a=e.map(i=>O.indexOf(i)).sort((i,s)=>i-s);return a.every((i,s)=>s===0||i===a[s-1]+1)&&a.length>2?`${n[O[a[0]]]} \u2013 ${n[O[a.at(-1)]]}`:a.map(i=>n[O[i]]).join(", ")}var ie=e=>e.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>De[a]),opens:n.open,closes:n.close}));function se(e){var a,r;return(r=(a=new Intl.NumberFormat(E(e.lang),{style:"currency",currency:e.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:a.value)!=null?r:e.currency}var ce=e=>e==="phone"||e==="email"?"":'target="_blank" rel="noopener"',le=e=>`<div class="suggest" id="market-suggest" data-suggest="${t(e.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${t(e.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${t(e.market.dismiss)}">\xD7</button>
</div>`,pe=(e,n)=>{var a;return`<p class="status" data-open-status data-hours='${t(JSON.stringify(e.hours))}' data-tz="${t((a=e.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${t(n.visit.open)}" data-closed="${t(n.visit.closed)}" hidden></p>`},re={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Se=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Ne=e=>{var n;try{let a=new URL(String((n=e.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&Se.test(a.hostname)?a.href:""}catch{return""}},de=(e,n,a,r="btn btn--line")=>{var o;let i=Ne(e);if(!i)return"";let s=typeof n.reviews=="object"&&((o=n.reviews)==null?void 0:o.google)||re[a]||re.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${t(i)}" target="_blank" rel="noopener">${m("star",16)} ${t(s)}</a></p>`},F={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},he={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ue=e=>{var n;return((n=e.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function me(e,n){var s,o,p;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=e==null?void 0:e.date)!=null?s:"").trim());if(!a)return"";let r=new Date(Date.UTC(+a[1],+a[2]-1,+((o=a[3])!=null?o:1)));if(Number.isNaN(r.getTime()))return"";let i=new Intl.DateTimeFormat((p=he[n])!=null?p:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${t(e.date)}">${t(i)}</time>`}function ze(e,n){var o,p;let a=e.filter(l=>l.rating>=1&&l.rating<=5);if(a.length<2)return"";let r=a.reduce((l,d)=>l+Number(d.rating),0)/a.length,i=(o=F[n])!=null?o:F.en,s=new Intl.NumberFormat((p=he[n])!=null?p:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${m("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${t(i.count.replace("{n}",String(e.length)))}</span></p>`}function ge(e,n,a,r){var o;if(!e.length)return"";let i=(o=F[n])!=null?o:F.en,s=p=>`<button type="button" class="rv-btn" data-rv-${p} aria-label="${t(p==="prev"?i.prev:i.next)}">${m("arrow",18,p==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ze(e,n)}<div class="rv" data-rv data-rv-more="${t(i.more)}" data-rv-less="${t(i.less)}">
      <div class="${a} rv-track" tabindex="0">${e.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${Pe}`}var Pe=`<style>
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
upd()}})()<\/script>`;var fe=(e,n,a)=>e.badge===!1?"":`<a class="made" href="https://kingpes.net/${t(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${t(n.footer.madeWith)}</a>`;function ve({site:e,markets:n,url:a,abs:r}){var o;let i=(o=n.find(p=>p.default))!=null?o:n[0],s=n.map(p=>({id:p.id,lang:p.lang,country:p.country}));return`<!doctype html>
<html lang="${t(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(e.name)}</title>
<link rel="canonical" href="${r(`${i.id}/`)}">
${n.map(p=>`<link rel="alternate" hreflang="${t(p.lang)}-${t(p.country)}" href="${r(`${p.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(s)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(p=>`<a href="${a(`${p.id}/`)}">${t(p.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ce="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap",P=e=>Math.round(e*100)/100,V=e=>{let n=/^(\d{1,2}):(\d{2})$/.exec(e!=null?e:"");return n?+n[1]*60+ +n[2]:null},be=(e,n)=>{let a=V(e),r=V(n);return a==null||r==null?0:((r-a+1440)%1440||1440)/60},Te=(e,n,a="22:00",r="06:00")=>{let i=V(e),s=be(e,n)*60,o=V(a),p=V(r);if(i==null||!s||o==null||p==null)return 0;let l=c=>{let b=c%1440;return o>p?b>=o||b<p:b>=o&&b<p},d=0;for(let c=i;c<i+s;c+=15)l(c)&&(d+=15);return d/60};function rt({rate:e=0,guards:n=1,start:a="18:00",end:r="06:00",days:i=[],q:s={},armedPct:o=0,patrol:p={},once:l=!1}){let d=be(a,r),c=Math.min(d,Te(a,r,s.nightFrom,s.nightTo)),b=Math.max(d,Number(s.minHours)||0),g=Math.max(0,Number(n)||0),x=0,M=0,y=0,k=0,f=0;for(let $ of i){let N=b*e*g,S=c*e*g*(Number(s.nightPct)||0)/100;x+=N,M+=S,k+=b*g,f+=c*g,($===0||$===6)&&(y+=(N+S)*(Number(s.weekendPct)||0)/100)}let D=(x+M+y)*(Number(o)||0)/100,w=(Number(p.price)||0)*(Number(p.perNight)||0)*(l?1:Number(p.nights)||0),h=P(x+M+y+D+w);return{hoursPerShift:d,billed:b,guardHours:k,nightGuardHours:f,base:P(x),night:P(M),weekend:P(y),armed:P(D),patrol:P(w),total:h,monthly:l?h:Math.round(h*52/12),roster:l?g:Math.ceil(k/(Number(s.fte)||40))}}function ot({site:e,catalog:n,i18n:a,template:r,basePath:i="/",siteUrl:s=e.domain}){let o=ae(i),p=g=>new URL(o(g),s).href,l=n.markets,d=ne(e.bookingForm),c=d&&!d.error?d:null,b=l.map(g=>{var C,T,j,q,R,L,u,W,_,K,J,Z,Y,Q;let x=g.lang,M=(T=(C=a[x])!=null?C:a.en)!=null?T:a.vi,y=(q=(j=e.branches)==null?void 0:j[g.id])!=null?q:{},k={...e,contact:{...(R=e.contact)!=null?R:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery","dispatch"].filter(v=>y[v]).map(v=>[v,y[v]]))},hours:(L=y.hours)!=null?L:e.hours,heroKicker:(u=y.kicker)!=null?u:e.heroKicker,timezone:(W=y.timezone)!=null?W:e.timezone,areas:(_=y.areas)!=null?_:e.areas},f=v=>G(v,x,"en"),D=E(x),w=v=>{var X;return v&&Number(v.basePrice)&&(X=ee(v,g))!=null?X:0},h=v=>Number.isInteger(v)?new Intl.NumberFormat(D,{style:"currency",currency:g.currency,maximumFractionDigits:0}).format(v):te(v,g),$=((K=k.services)!=null?K:[]).filter(v=>(v==null?void 0:v.id)&&f(v.name)).map(v=>({...v,price:w(v)})),N=Number((Z=(J=k.quote)==null?void 0:J.armedPct)==null?void 0:Z[g.id])||0,S=(Q=(Y=k.bookingChannels)==null?void 0:Y[g.id])!=null?Q:["phone"],A={site:k,catalog:n,market:g,markets:l,lang:x,t:M,L:f,url:o,abs:p,locale:D,conv:w,money:h,services:$,armedPct:N,channels:S,template:r,gform:c};return{path:`${g.id}/index.html`,html:je(A)}});return b.push({path:"index.html",html:ve({site:e,markets:l,url:o,abs:p})}),b}function je(e){var $,N,S,A,C,T,j,q,R,L;let{site:n,market:a,markets:r,lang:i,t:s,L:o,url:p,abs:l,locale:d,conv:c,services:b,armedPct:g}=e,x=`${n.name} \xB7 ${o(n.tagline)}`,M=($=n.theme)!=null?$:{},y=["primary","ink","bg","surface","soft","accent"].filter(u=>M[u]).map(u=>`--${u}:${M[u]}`).join(";"),k=(N=r.find(u=>u.default))!=null?N:r[0],f=r.map(u=>({id:u.id,lang:u.lang,country:u.country,currency:u.currency,href:p(`${u.id}/`)})),D=(S=n.contact)!=null?S:{},w=(A=n.quote)!=null?A:{},h={svc:b.filter(u=>u.kind==="hour"&&u.price).map(u=>({id:u.id,n:o(u.name),p:u.price})),q:{nightFrom:(C=w.nightFrom)!=null?C:"22:00",nightTo:(T=w.nightTo)!=null?T:"06:00",nightPct:Number(w.nightPct)||0,weekendPct:Number(w.weekendPct)||0,minHours:Number(w.minHours)||0,fte:Number(w.fte)||40},armed:g,patrol:c(n.patrol)};return`<!doctype html>
<html lang="${t(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(x)}</title>
<meta name="description" content="${t(o(n.intro))}">
<link rel="canonical" href="${l(`${a.id}/`)}">
${r.map(u=>`<link rel="alternate" hreflang="${t(u.lang)}-${t(u.country)}" href="${l(`${u.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${k.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t(x)}">
<meta property="og:description" content="${t(o(n.intro))}">
<meta property="og:url" content="${l(`${a.id}/`)}">
<meta property="og:site_name" content="${t(n.name)}">
<meta property="og:image" content="${t(l(H(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${t((j=M.primary)!=null?j:"#0E1B2E")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ce}">
<link rel="stylesheet" href="${p("assets/style.css")}">
<style>:root{${y}}</style>
${U(Ie(e))}${((q=n.faq)!=null?q:[]).length?U(Ue(e)):""}
<script src="${p("assets/site.js")}" defer><\/script>
</head>
<body data-market="${t(a.id)}" data-markets='${t(JSON.stringify(f))}' data-wa="${t(z((R=D.whatsapp)!=null?R:""))}" data-email="${t((L=D.email)!=null?L:"")}" data-copied="${t(s.copied)}" data-currency="${t(a.currency)}" data-locale="${t(d)}" data-d='${t(JSON.stringify(h))}'>
<a class="skip" href="#main">${t(s.skip)}</a>
${le(s)}
${qe(e)}
<main id="main">
  ${Re(e)}
  ${Le(e)}
  ${Ee(e)}
  ${Be(e)}
  ${Ve(e)}
  ${Ae(e)}
  ${He(e)}
  ${Oe(e)}
  ${Fe(e)}
</main>
${Ge(e)}
</body>
</html>
`}function qe({site:e,market:n,markets:a,t:r,url:i}){var p;let s=(p=e.contact)!=null?p:{},o=[["services",r.nav.services],["quote",r.nav.quote],["industries",r.nav.industries],["careers",r.nav.careers],["contact",r.nav.contact]];return`<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="${i(`${n.id}/`)}">${e.logo?`<img src="${t(B(i,e.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${m("badge",22)}</span>`}<span>${t(e.name)}</span></a>
    <nav class="nav" aria-label="${t(r.nav.label)}">${o.map(([l,d])=>`<a href="#${l}">${t(d)}</a>`).join("")}</nav>
    ${a.length>1?`<details class="market">
      <summary aria-label="${t(r.market.label)}">${m("globe",16)}<span>${t(n.id.toUpperCase())}</span></summary>
      <ul>${a.map(l=>`<li><a href="${i(`${l.id}/`)}" hreflang="${t(l.lang)}"${l.id===n.id?' aria-current="true"':""}>${t(l.country)} \xB7 ${t(l.currency)} ${t(se(l))}</a></li>`).join("")}</ul>
    </details>`:""}
    ${s.dispatch||s.phone?`<a class="btn btn--accent btn--sm call" href="tel:${z(s.dispatch||s.phone)}">${m("phone",16)} <span>${t(r.hero.dispatch)}</span></a>`:""}
  </div>
</header>`}function Re({site:e,t:n,L:a,url:r}){var o,p;let i=(o=e.contact)!=null?o:{},s=((p=e.stats)!=null?p:[]).filter(l=>a(l==null?void 0:l.label));return`<section class="hero" aria-labelledby="hero-title">
  <img class="hero-bg" src="${t(B(r,e.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="800" fetchpriority="high">
  <div class="wrap hero-in">
    ${a(e.heroKicker)?`<p class="kicker">${m("shield",16)} ${t(a(e.heroKicker))}</p>`:""}
    <h1 id="hero-title">${t(a(e.tagline))}</h1>
    ${a(e.intro)?`<p class="lead">${t(a(e.intro))}</p>`:""}
    <p class="actions"><a class="btn btn--accent" href="#quote">${m("ruler",18)} ${t(n.hero.quote)}</a>${i.dispatch||i.phone?`<a class="btn btn--ghost" href="tel:${z(i.dispatch||i.phone)}">${m("phone",18)} ${t(n.hero.call)} ${t(i.dispatch||i.phone)}</a>`:""}</p>
    ${s.length?`<ul class="stats">${s.map(l=>`<li><b>${t(a(l.value)||l.value)}</b><span>${t(a(l.label))}</span></li>`).join("")}</ul>`:""}
  </div>
</section>`}function Le({t:e,L:n,url:a,services:r,money:i}){if(!r.length)return"";let s={hour:e.services.perHour,visit:e.services.perVisit,call:e.services.perCall,month:e.services.perMonth};return`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${t(e.services.eyebrow)}</p><h2 id="sv-title">${t(e.services.title)}</h2><p class="muted">${t(e.services.text)}</p></div>
    <ul class="cards">${r.map(o=>{var p;return`<li class="card">
      ${o.image?`<img src="${t(B(a,o.image))}" alt="" width="600" height="400" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 380px">`:""}
      <div class="card-b">
        <h3>${m(o.icon||"shield",20)} ${t(n(o.name))}</h3>
        ${n(o.text)?`<p>${t(n(o.text))}</p>`:""}
        ${o.price?`<p class="price">${t(e.services.from)} <b>${t(i(o.price))}</b> ${t((p=s[o.kind])!=null?p:"")}</p>`:""}
        ${o.kind==="hour"?`<a class="link" href="#quote" data-pick-svc="${t(o.id)}">${t(e.services.estimate)} \u2192</a>`:""}
      </div>
    </li>`}).join("")}</ul>
  </div>
</section>`}function Ee(e){var M,y,k;let{site:n,market:a,t:r,L:i,services:s,money:o,conv:p,armedPct:l}=e,d=s.filter(f=>f.kind==="hour"&&f.price);if(!d.length)return"";let c=r.quote,b=(M=n.quote)!=null?M:{},g=p(n.patrol),x=[1,2,3,4,5,6,0];return`<section class="section section--soft" id="quote" aria-labelledby="qt-title">
  <div class="wrap quote">
    <div class="head"><p class="eyebrow">${t(c.eyebrow)}</p><h2 id="qt-title">${t(c.title)}</h2><p class="muted">${t(c.text)}</p></div>
    <form class="calc" data-calc novalidate data-l='${t(JSON.stringify({hours:c.hoursLine,night:c.nightLine,weekend:c.weekendLine,armed:c.armedLine,patrol:c.patrolLine,min:c.minNote,perWeek:c.perWeek,once:c.onceTotal,roster:c.roster,rosterOnce:c.rosterOnce,noDays:c.noDays,summary:c.summary,summaryOnce:c.summaryOnce,overnight:c.overnight}))}'>
      <div class="calc-in">
        <label class="field"><span>${t(c.service)}</span><select name="svc" data-svc>${d.map(f=>`<option value="${t(f.id)}">${t(i(f.name))} \xB7 ${t(o(f.price))} ${t(r.services.perHour)}</option>`).join("")}</select></label>
        <div class="row2">
          <label class="field"><span>${t(c.guards)}</span><input type="number" name="guards" min="1" max="20" step="1" value="1" inputmode="numeric" data-guards></label>
          <fieldset class="field"><legend>${t(c.term)}</legend><div class="seg"><label><input type="radio" name="term" value="weekly" checked><span>${t(c.weekly)}</span></label><label><input type="radio" name="term" value="once"><span>${t(c.once)}</span></label></div></fieldset>
        </div>
        <div class="row2">
          <label class="field"><span>${t(c.start)}</span><input type="time" name="start" value="18:00" step="900" data-start></label>
          <label class="field"><span>${t(c.end)}</span><input type="time" name="end" value="06:00" step="900" data-end></label>
        </div>
        <p class="hint" data-shift-note></p>
        <fieldset class="field" data-days-box><legend>${t(c.days)}</legend><div class="days">${x.map(f=>{var D;return`<label><input type="checkbox" name="day" value="${f}"${f>=1&&f<=5?" checked":""}><span>${t(((D=r.daysShort)!=null?D:r.days)[f])}</span></label>`}).join("")}</div></fieldset>
        <label class="field" data-date-box hidden><span>${t(c.date)}</span><input type="date" name="eventDate" data-event-date></label>
        ${l?`<label class="check"><input type="checkbox" name="armed" data-armed> <span>${t(c.armed.replace("{pct}",l))}<small>${t(c.armedText)}</small></span></label>`:""}
        ${g?`<label class="check"><input type="checkbox" name="patrol" data-patrol> <span>${t(c.patrol.replace("{price}",o(g)))}<small>${t(c.patrolText)}</small></span></label>
        <label class="field" data-visits-box hidden><span>${t(c.visits)}</span><input type="number" min="1" max="12" step="1" value="2" inputmode="numeric" data-visits></label>`:""}
      </div>
      <div class="calc-out" aria-live="polite">
        <p class="out-label" data-out-label>${t(c.perWeek)}</p>
        <p class="out-total" data-out-total>\u2014</p>
        <p class="out-month" data-out-month></p>
        <dl class="sum">
          <div><dt data-l-hours></dt><dd data-s-base></dd></div>
          <div data-row-night hidden><dt data-l-night></dt><dd data-s-night></dd></div>
          <div data-row-weekend hidden><dt>${t(c.weekendLine.replace("{pct}",(y=b.weekendPct)!=null?y:0))}</dt><dd data-s-weekend></dd></div>
          <div data-row-armed hidden><dt>${t(c.armedLine.replace("{pct}",l))}</dt><dd data-s-armed></dd></div>
          <div data-row-patrol hidden><dt data-l-patrol></dt><dd data-s-patrol></dd></div>
        </dl>
        <p class="roster" data-roster></p>
        <p class="hint" data-min-note hidden></p>
        <a class="btn btn--accent btn--full" href="#contact" data-to-contact>${m("calendar",18)} ${t(c.cta)}</a>
        <p class="hint">${t(i((k=n.priceNote)==null?void 0:k[a.id])||c.note)}</p>
      </div>
    </form>
  </div>
</section>`}function Be({site:e,t:n,L:a,url:r}){var s;let i=((s=e.industries)!=null?s:[]).filter(o=>a(o==null?void 0:o.name));return i.length?`<section class="section" id="industries" aria-labelledby="in-title">
  <div class="wrap split">
    <div>
      <div class="head"><p class="eyebrow">${t(n.industries.eyebrow)}</p><h2 id="in-title">${t(n.industries.title)}</h2><p class="muted">${t(n.industries.text)}</p></div>
      <ul class="inds">${i.map(o=>`<li>${m(o.icon||"shield",22)}<span><b>${t(a(o.name))}</b>${a(o.text)?`<small>${t(a(o.text))}</small>`:""}</span></li>`).join("")}</ul>
    </div>
    <img class="split-img" src="${t(B(r,e.sideImage||"photos/gate.webp"))}" alt="" width="1200" height="800" loading="lazy" sizes="auto, (max-width: 900px) 100vw, 520px">
  </div>
</section>`:""}function Ve({site:e,market:n,t:a,L:r}){var p,l,d;let i=((p=e.steps)!=null?p:[]).filter(c=>r(c==null?void 0:c.title)),s=((l=e.reports)!=null?l:[]).filter(c=>r(c==null?void 0:c.text)),o=r((d=e.licenses)==null?void 0:d[n.id]);return!i.length&&!s.length&&!o?"":`<section class="section section--dark" id="process" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${t(a.process.eyebrow)}</p><h2 id="pr-title">${t(a.process.title)}</h2></div>
    ${i.length?`<ol class="steps">${i.map((c,b)=>`<li><span class="n">${String(b+1).padStart(2,"0")}</span><b>${t(r(c.title))}</b>${r(c.text)?`<p>${t(r(c.text))}</p>`:""}</li>`).join("")}</ol>`:""}
    <div class="duo">
      ${s.length?`<div class="panel"><h3>${m("doc",20)} ${t(a.process.reports)}</h3><ul class="ticks">${s.map(c=>`<li>${m(c.icon||"check",18)} <span>${t(r(c.text))}</span></li>`).join("")}</ul></div>`:""}
      ${o?`<div class="panel"><h3>${m("badge",20)} ${t(a.process.license)}</h3><p>${t(o)}</p></div>`:""}
    </div>
  </div>
</section>`}function Ae({site:e,t:n,L:a,lang:r}){let i=de(e,n,r,"btn btn--line"),s=ue(e);return e.showReviews===!1||!s.length&&!i?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="head"><h2 id="rev-title">${t(n.reviews.title)}</h2></div>
    ${ge(s,r,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${t(o.rating)}/5">${Array.from({length:5},(p,l)=>`<span class="${l<o.rating?"on":""}">${m("star",14)}</span>`).join("")}</p>
      <blockquote>${t(a(o.text))}</blockquote>
      <figcaption>${t(o.name)}${a(o.bought)?`<small>${t(a(o.bought))}</small>`:""}${me(o,r)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function He({site:e,t:n,L:a}){var o,p,l;let r=(o=e.careers)!=null?o:{};if(!a(r.title))return"";let i=((p=r.perks)!=null?p:[]).map(a).filter(Boolean),s=r.email||((l=e.contact)==null?void 0:l.email);return`<section class="section section--soft" id="careers" aria-labelledby="cr-title">
  <div class="wrap careers">
    <div><p class="eyebrow">${t(n.careers.eyebrow)}</p><h2 id="cr-title">${t(a(r.title))}</h2>${a(r.text)?`<p class="muted">${t(a(r.text))}</p>`:""}</div>
    ${i.length?`<ul class="ticks">${i.map(d=>`<li>${m("check",18)} <span>${t(d)}</span></li>`).join("")}</ul>`:""}
    ${s?`<a class="btn btn--primary" href="mailto:${t(s)}?subject=${encodeURIComponent(n.careers.subject)}">${m("email",18)} ${t(n.careers.apply)}</a>`:""}
  </div>
</section>`}function Oe({site:e,t:n,L:a}){var i;let r=((i=e.faq)!=null?i:[]).filter(s=>a(s==null?void 0:s.q));return r.length?`<section class="section" id="faq" aria-labelledby="fq-title"><div class="wrap narrow faq"><h2 id="fq-title">${t(n.faq.title)}</h2>${r.map((s,o)=>`<details${o===0?" open":""}><summary>${t(a(s.q))}</summary><p>${t(a(s.a))}</p></details>`).join("")}</div></section>`:""}function Fe(e){var k,f,D,w;let{site:n,market:a,t:r,L:i,channels:s,gform:o,services:p}=e,l=(k=n.contact)!=null?k:{},d=r.form,c=o?` data-gform="${t(o.action)}" data-gmap='${t(JSON.stringify(o.fields))}'`:"",b=r.orderText.replace(/\{\w+\}/g,"\u2026"),g=h=>s.map(($,N)=>{var S;return`<button type="submit" class="btn btn--full ${h!=null?h:N?"btn--line":"btn--primary"}" data-channel="${t($)}" data-href="${t(I($,l,b))}">${m($,18)} ${t($==="phone"?d.callBtn:d.send.replace("{channel}",(S=r.via[$])!=null?S:$))}</button>`}).join(""),x=encodeURIComponent((f=l.mapQuery)!=null?f:i(l.address)),M=h=>h.length===7?r.visit.everyDay:oe(h,r.days),y=((D=n.areas)!=null?D:[]).map(i).filter(Boolean);return`<section class="section section--soft" id="contact" aria-labelledby="ct-title">
  <div class="wrap contact">
    <form class="form" data-req novalidate${c} data-text="${t(r.orderText)}" data-market="${t(`${a.id.toUpperCase()} \xB7 ${a.currency}`)}">
      <div class="order-fields">
        <div class="head"><p class="eyebrow">${t(r.contact.eyebrow)}</p><h2 id="ct-title">${t(r.contact.title)}</h2><p class="muted">${t(r.contact.text)}</p></div>
        <p class="chosen" data-chosen hidden></p>
        <div class="row2">
          <label class="field"><span>${t(d.company)}</span><input name="company" autocomplete="organization" maxlength="100"></label>
          <label class="field"><span>${t(d.service)}</span><select name="service">${p.map(h=>`<option>${t(i(h.name))}</option>`).join("")}<option>${t(d.notSure)}</option></select></label>
        </div>
        <div class="row2">
          <label class="field"><span>${t(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${t(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${t(d.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${t(d.date)}</span><input name="date" type="date"></label>
        </div>
        <label class="field"><span>${t(d.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
        <label class="field"><span>${t(d.note)}</span><textarea name="note" rows="3" maxlength="600" placeholder="${t(d.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${t(d.required)}</p>
        <button class="btn btn--primary btn--full" type="submit" data-submit>${m("calendar",18)} ${t(d.submit)}</button>
        <p class="hint">${t(d.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${m(o?"check":"arrow",22)} ${t(o?d.done:d.stepTitle)}</p>
        <p>${t(o?d.doneText:d.stepText)}</p>
        <div class="buy">${g(o?"btn--line":void 0)}</div>
        ${o?"":`<button type="button" class="link back" data-edit>${t(d.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      ${l.dispatch?`<a class="dispatch" href="tel:${z(l.dispatch)}">${m("radio",26)}<span><small>${t(r.visit.dispatch)}</small><b>${t(l.dispatch)}</b></span></a>`:""}
      <h3>${t(r.visit.title)}</h3>
      ${pe(n,r)}
      ${i(l.address)?`<p class="addr">${m("pin",18)} <span>${t(i(l.address))}</span></p>`:""}
      ${((w=n.hours)!=null?w:[]).length?`<table class="hours"><tbody>${n.hours.map(h=>`<tr><th scope="row">${t(M(h.days))}</th><td>${t(h.open)} \u2013 ${t(h.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${y.length?`<p class="areas"><b>${t(r.visit.areas)}</b> ${t(y.join(" \xB7 "))}</p>`:""}
      <div class="map"><iframe title="${t(r.visit.title)}" src="https://www.google.com/maps?q=${x}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${s.map(h=>{var $;return`<a class="btn btn--line btn--sm" href="${t(I(h,l))}" ${ce(h)}>${m(h,16)} ${t(($=r.via[h])!=null?$:h)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Ge({site:e,t:n,L:a,market:r}){var o,p,l;let i=(o=e.contact)!=null?o:{},s=Object.entries((p=e.social)!=null?p:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap">
    <p class="foot-name">${t(e.name)}</p>
    ${a((l=e.licenses)==null?void 0:l[r.id])?`<p>${t(a(e.licenses[r.id]))}</p>`:""}
    ${a(e.disclaimer)?`<p class="disclaimer">${t(a(e.disclaimer))}</p>`:""}
    <p>${i.phone?`${t(n.footer.hotline)}: <a href="tel:${z(i.phone)}">${t(i.phone)}</a>`:""}${i.email?` \xB7 <a href="mailto:${t(i.email)}">${t(i.email)}</a>`:""}</p>
    ${s.length?`<p class="social">${s.map(([d,c])=>`<a href="${t(c)}" target="_blank" rel="noopener">${t(d==="linkedin"?"LinkedIn":d[0].toUpperCase()+d.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    <div class="foot-bottom${e.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${t(e.name)}</span>${fe(e,n,r.lang)}</div>
  </div>
</footer>`}function Ie({site:e,market:n,L:a,abs:r,services:i}){var o,p,l;let s=(o=e.contact)!=null?o:{};return{"@context":"https://schema.org","@type":"LocalBusiness",additionalType:"https://schema.org/ProfessionalService",name:e.name,url:r(`${n.id}/`),description:a(e.intro),image:r(H(e.heroImage||"photos/hero.webp")),telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:a(s.address)},openingHoursSpecification:ie((p=e.hours)!=null?p:[]),areaServed:((l=e.areas)!=null?l:[]).map(a).filter(Boolean),makesOffer:i.filter(d=>d.price).map(d=>({"@type":"Offer",name:a(d.name),priceSpecification:{"@type":"UnitPriceSpecification",price:d.price,priceCurrency:n.currency,unitCode:d.kind==="hour"?"HUR":"C62"}}))}}var Ue=({site:e,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:e.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{rt as guardQuote,Te as nightHours,ot as renderSite,be as shiftHours};
