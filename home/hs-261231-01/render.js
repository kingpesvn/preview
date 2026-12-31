var De={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},t=(e="")=>String(e).replace(/[&<>"']/g,n=>De[n]);function R(e,n,a="vi"){var o,r,i;return e==null?"":typeof e!="object"?String(e):(i=(r=(o=e[n])!=null?o:e[a])!=null?r:Object.values(e)[0])!=null?i:""}var Ne={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},z=e=>{var n;return(n=Ne[e])!=null?n:"en-US"};function ze(e,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(e)-.01);let a=Number(n)||1;return Math.max(a,Math.round(e/a)*a)}function ne(e,n){var o,r;if(n.default)return e.basePrice;let a=(r=(o=e.prices)==null?void 0:o[n.id])!=null?r:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:ze(e.basePrice*n.rate,n.rounding)}var Pe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function oe(e,n){let a={style:"currency",currency:n.currency};return Pe.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(z(n.lang),a).format(e)}function re(e="/"){let n=e.endsWith("/")?e:`${e}/`;return(a="")=>n+String(a).replace(/^\//,"")}var j=(e="")=>e.startsWith("uploads/")?e:/^([a-z]+:|\/)/i.test(e)?null:`assets/${e}`,N=(e,n)=>{let a=j(n);return a==null?n:e(a)},S=(e="")=>String(e).replace(/\D/g,"");function L(e,n,a=""){switch(e){case"phone":return`tel:${S(n.phone)}`;case"zalo":return`https://zalo.me/${S(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${S(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var E=e=>`<script type="application/ld+json">${JSON.stringify(e).replace(/</g,"\\u003c")}<\/script>`,je=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ie(e){if(!e||typeof e!="string")return null;let n;try{n=new URL(e.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let o={};for(let[r,i]of n.searchParams){if(!/^entry\.\d+$/.test(r))continue;let l=i.trim().replace(/^\{|\}$/g,"").toLowerCase();je.includes(l)&&(o[l]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var Ce={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},b=(e,n=20,a="")=>{var o;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(o=Ce[e])!=null?o:""}</svg>`},C=[1,2,3,4,5,6,0],Te=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function le(e,n){let a=e.map(r=>C.indexOf(r)).sort((r,i)=>r-i);return a.every((r,i)=>i===0||r===a[i-1]+1)&&a.length>2?`${n[C[a[0]]]} \u2013 ${n[C[a.at(-1)]]}`:a.map(r=>n[C[r]]).join(", ")}var ce=e=>e.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>Te[a]),opens:n.open,closes:n.close}));function pe(e){var a,o;return(o=(a=new Intl.NumberFormat(z(e.lang),{style:"currency",currency:e.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:a.value)!=null?o:e.currency}var de=e=>e==="phone"||e==="email"?"":'target="_blank" rel="noopener"',he=e=>`<div class="suggest" id="market-suggest" data-suggest="${t(e.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${t(e.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${t(e.market.dismiss)}">\xD7</button>
</div>`,ue=(e,n)=>{var a;return`<p class="status" data-open-status data-hours='${t(JSON.stringify(e.hours))}' data-tz="${t((a=e.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${t(n.visit.open)}" data-closed="${t(n.visit.closed)}" hidden></p>`},se={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},qe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Re=e=>{var n;try{let a=new URL(String((n=e.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&qe.test(a.hostname)?a.href:""}catch{return""}},me=(e,n,a,o="btn btn--line")=>{var l;let r=Re(e);if(!r)return"";let i=typeof n.reviews=="object"&&((l=n.reviews)==null?void 0:l.google)||se[a]||se.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${t(r)}" target="_blank" rel="noopener">${b("star",16)} ${t(i)}</a></p>`},T={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ge={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},fe=e=>{var n;return((n=e.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function ve(e,n){var i,l,c;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=e==null?void 0:e.date)!=null?i:"").trim());if(!a)return"";let o=new Date(Date.UTC(+a[1],+a[2]-1,+((l=a[3])!=null?l:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=ge[n])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${t(e.date)}">${t(r)}</time>`}function Le(e,n){var l,c;let a=e.filter(s=>s.rating>=1&&s.rating<=5);if(a.length<2)return"";let o=a.reduce((s,d)=>s+Number(d.rating),0)/a.length,r=(l=T[n])!=null?l:T.en,i=new Intl.NumberFormat((c=ge[n])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${b("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${t(r.count.replace("{n}",String(e.length)))}</span></p>`}function be(e,n,a,o){var l;if(!e.length)return"";let r=(l=T[n])!=null?l:T.en,i=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${t(c==="prev"?r.prev:r.next)}">${b("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Le(e,n)}<div class="rv" data-rv data-rv-more="${t(r.more)}" data-rv-less="${t(r.less)}">
      <div class="${a} rv-track" tabindex="0">${e.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${Ee}`}var Ee=`<style>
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
upd()}})()<\/script>`;var ye=(e,n,a)=>e.badge===!1?"":`<a class="made" href="https://kingpes.net/${t(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${t(n.footer.madeWith)}</a>`;function $e({site:e,markets:n,url:a,abs:o}){var l;let r=(l=n.find(c=>c.default))!=null?l:n[0],i=n.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${t(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(e.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${n.map(c=>`<link rel="alternate" hreflang="${t(c.lang)}-${t(c.country)}" href="${o(`${c.id}/`)}">`).join(`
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
<body><p>${n.map(c=>`<a href="${a(`${c.id}/`)}">${t(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ve="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;600;700&display=swap",q=e=>Math.round(e*100)/100,V={weekly:52/12,biweekly:26/12};function pt({base:e=0,sizePct:n=0,factor:a=1,addons:o=[],visits:r=V.weekly}){let i=q(e*(1+(Number(n)||0)/100)*(Number(a)||1)),l=q(o.reduce((s,d)=>s+(Number(d)||0),0)),c=Math.round(i+l);return{service:i,extra:l,monthly:c,perVisit:q(c/r),visits:q(r)}}function dt(e={},n={}){let a={};for(let o of Object.keys(n)){let r=e[o];if(r===""||r==null||Number.isNaN(Number(r))){a[o]=null;continue}let[i,l]=n[o];a[o]=Number(r)<i?"low":Number(r)>l?"high":"ok"}return a}function ht(e,n=[]){var o;let a=String(e!=null?e:"").replace(/\D/g,"");return a.length<4?null:(o=n.find(r=>{var i;return((i=r.codes)!=null?i:[]).some(l=>String(l)===a)}))!=null?o:null}function ut({site:e,catalog:n,i18n:a,template:o,basePath:r="/",siteUrl:i=e.domain}){let l=re(r),c=g=>new URL(l(g),i).href,s=n.markets,d=ie(e.bookingForm),$=d&&!d.error?d:null,u=s.map(g=>{var A,O,B,F,G,H,I,U,W,_,K,J,Z,Y,Q,X,ee,te;let x=g.lang,k=(O=(A=a[x])!=null?A:a.en)!=null?O:a.vi,p=(F=(B=e.branches)==null?void 0:B[g.id])!=null?F:{},f={...e,contact:{...(G=e.contact)!=null?G:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(h=>p[h]).map(h=>[h,p[h]]))},hours:(H=p.hours)!=null?H:e.hours,intro:(I=p.intro)!=null?I:e.intro,areas:(U=p.areas)!=null?U:e.areas,heroKicker:(W=p.kicker)!=null?W:e.heroKicker,priceNote:(_=p.priceNote)!=null?_:e.priceNote,timezone:(K=p.timezone)!=null?K:e.timezone},M=h=>R(h,x,"en"),m=(J=g.locale)!=null?J:x==="en"&&g.country?`en-${g.country}`:z(x),y=h=>{var ae;return h&&Number(h.basePrice)&&(ae=ne(h,g))!=null?ae:0},D=h=>Number.isInteger(h)?new Intl.NumberFormat(m,{style:"currency",currency:g.currency,maximumFractionDigits:0}).format(h):oe(h,g),w=g.units==="metric",P=((Z=f.plans)!=null?Z:[]).filter(h=>(h==null?void 0:h.id)&&M(h.name)).map(h=>({...h,price:y(h)})).filter(h=>h.price),v=((Y=f.addons)!=null?Y:[]).filter(h=>(h==null?void 0:h.id)&&M(h.name)).map(h=>({...h,price:y(h)})).filter(h=>h.price),Me=((Q=f.sizes)!=null?Q:[]).filter(h=>(h==null?void 0:h.id)&&Number(h.gal)),ke=((X=f.freq)!=null?X:[]).filter(h=>V[h==null?void 0:h.id]),we=(te=(ee=f.bookingChannels)==null?void 0:ee[g.id])!=null?te:["phone"],Se={site:f,catalog:n,market:g,markets:s,lang:x,t:k,L:M,url:l,abs:c,locale:m,conv:y,money:D,metric:w,plans:P,addons:v,sizes:Me,freq:ke,channels:we,template:o,gform:$};return{path:`${g.id}/index.html`,html:Ae(Se)}});return u.push({path:"index.html",html:$e({site:e,markets:s,url:l,abs:c})}),u}var xe=(e,{metric:n,locale:a,t:o})=>{let r=n?Number(e.litres)||Math.round(e.gal*3.785/1e3)*1e3:Number(e.gal);return o.plans.upTo.replace("{n}",new Intl.NumberFormat(a).format(r)).replace("{u}",n?o.plans.litres:o.plans.gal)};function Ae(e){var f,M,m,y,D,w,P;let{site:n,market:a,markets:o,lang:r,t:i,L:l,url:c,abs:s,locale:d}=e,$=`${n.name} \xB7 ${l(n.tagline)}`,u=(f=n.theme)!=null?f:{},g=["primary","ink","bg","surface","soft","accent"].filter(v=>u[v]).map(v=>`--${v}:${u[v]}`).join(";"),x=(M=o.find(v=>v.default))!=null?M:o[0],k=o.map(v=>({id:v.id,lang:v.lang,country:v.country,currency:v.currency,href:c(`${v.id}/`)})),p=(m=n.contact)!=null?m:{};return`<!doctype html>
<html lang="${t(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t($)}</title>
<meta name="description" content="${t(l(n.intro))}">
<link rel="canonical" href="${s(`${a.id}/`)}">
${o.map(v=>`<link rel="alternate" hreflang="${t(v.lang)}-${t(v.country)}" href="${s(`${v.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${s(`${x.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t($)}">
<meta property="og:description" content="${t(l(n.intro))}">
<meta property="og:url" content="${s(`${a.id}/`)}">
<meta property="og:site_name" content="${t(n.name)}">
<meta property="og:image" content="${t(s(j(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${t((y=u.primary)!=null?y:"#0B4F6C")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ve}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${g}}</style>
${E(Ze(e))}${((D=n.faq)!=null?D:[]).length?E(Ye(e)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${t(a.id)}" data-markets='${t(JSON.stringify(k))}' data-wa="${t(S((w=p.whatsapp)!=null?w:""))}" data-email="${t((P=p.email)!=null?P:"")}" data-copied="${t(i.copied)}" data-currency="${t(a.currency)}" data-locale="${t(d)}">
<a class="skip" href="#main">${t(i.skip)}</a>
${he(i)}
${Oe(e)}
<main id="main">
  ${Be(e)}
  ${Fe(e)}
  ${Ge(e)}
  ${He(e)}
  ${Ie(e)}
  ${Ue(e)}
  ${We(e)}
  ${_e(e)}
  ${Ke(e)}
</main>
${Je(e)}
</body>
</html>
`}function Oe({site:e,market:n,markets:a,t:o,url:r}){var c;let i=[["plans",o.nav.plans],["services",o.nav.services],["water",o.nav.water],["area",o.nav.area],["contact",o.nav.contact]],l=(c=e.contact)!=null?c:{};return`<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="${r(`${n.id}/`)}">${e.logo?`<img src="${t(N(r,e.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${b("drop",22)}</span>`}<span>${t(e.name)}</span></a>
    <nav class="nav" aria-label="${t(o.nav.label)}">${i.map(([s,d])=>`<a href="#${s}">${t(d)}</a>`).join("")}</nav>
    ${a.length>1?`<details class="market">
      <summary aria-label="${t(o.market.label)}">${b("globe",16)}<span>${t(n.id.toUpperCase())}</span></summary>
      <ul>${a.map(s=>`<li><a href="${r(`${s.id}/`)}" hreflang="${t(s.lang)}"${s.id===n.id?' aria-current="true"':""}>${t(s.country)} \xB7 ${t(s.currency)} ${t(pe(s))}</a></li>`).join("")}</ul>
    </details>`:""}
    ${l.phone?`<a class="btn btn--accent btn--sm call" href="tel:${S(l.phone)}">${b("phone",16)} <span>${t(l.phone)}</span></a>`:""}
  </div>
</header>`}function Be({site:e,t:n,L:a,url:o,plans:r,money:i}){var d,$;let l=((d=e.heroSide)!=null?d:["photos/skimmer.webp","photos/water.webp"]).slice(0,2),c=r.length?Math.min(...r.map(u=>u.price)):0,s=(($=e.stats)!=null?$:[]).filter(u=>a(u==null?void 0:u.label));return`<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <figure class="hero-main"><img src="${t(N(o,e.heroImage||"photos/hero.webp"))}" alt="${t(a(e.heroAlt)||"")}" width="1200" height="800" fetchpriority="high"></figure>
    <div class="hero-copy">
      ${a(e.heroKicker)?`<p class="kicker">${b("pin",16)} ${t(a(e.heroKicker))}</p>`:""}
      <h1 id="hero-title">${t(a(e.tagline))}</h1>
      ${a(e.intro)?`<p class="lead">${t(a(e.intro))}</p>`:""}
      ${c?`<p class="from">${t(n.hero.from.replace("{price}",i(c)))}</p>`:""}
      <p class="actions"><a class="btn btn--accent" href="#plans">${b("gauge",18)} ${t(n.hero.price)}</a><a class="btn btn--line" href="#area">${t(n.hero.area)}</a></p>
    </div>
    ${l.map((u,g)=>`<figure class="hero-side hero-side--${g+1}"><img src="${t(N(o,u))}" alt="" width="1200" height="800" loading="lazy"></figure>`).join("")}
    ${s.length?`<ul class="stats">${s.map(u=>`<li><b>${t(a(u.value)||u.value)}</b><span>${t(a(u.label))}</span></li>`).join("")}</ul>`:""}
  </div>
</section>`}function Fe(e){var k;let{site:n,t:a,L:o,plans:r,addons:i,sizes:l,freq:c,money:s,metric:d,locale:$}=e;if(!r.length||!l.length||!c.length)return"";let u=a.plans,g=(k=r.find(p=>p.popular))!=null?k:r[Math.min(1,r.length-1)],x={plans:r.map(p=>({id:p.id,n:o(p.name),p:p.price})),sizes:l.map(p=>({id:p.id,pct:Number(p.pct)||0,n:xe(p,e)})),freq:c.map(p=>({id:p.id,factor:Number(p.factor)||1,v:V[p.id],n:u[p.id]})),addons:i.map(p=>({id:p.id,n:o(p.name),p:p.price}))};return`<section class="section" id="plans" aria-labelledby="pl-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${t(u.eyebrow)}</p><h2 id="pl-title">${t(u.title)}</h2><p class="muted">${t(u.text)}</p></div>
    <form class="planner" data-planner novalidate data-d='${t(JSON.stringify(x))}' data-l='${t(JSON.stringify({visit:u.perVisit,visits:u.visits,summary:u.summary}))}'>
      <fieldset class="plans" role="radiogroup" aria-label="${t(u.pick)}">
        ${r.map(p=>{var f;return`<label class="plan${p===g?" plan--pop":""}"><input type="radio" name="plan" value="${t(p.id)}"${p===g?" checked":""}>
          <span class="plan-b">${p===g?`<em class="badge">${t(u.popular)}</em>`:""}<b class="plan-n">${t(o(p.name))}</b>
          <span class="plan-p">${t(a.hero.from.replace("{price}",s(p.price)))}</span>
          ${o(p.text)?`<small>${t(o(p.text))}</small>`:""}
          ${((f=p.includes)!=null?f:[]).length?`<ul class="ticks">${p.includes.map(M=>`<li>${b("check",14)} ${t(o(M))}</li>`).join("")}</ul>`:""}</span></label>`}).join("")}
      </fieldset>
      <div class="planner-row">
        <div class="planner-in">
          <fieldset class="field"><legend>${t(u.size)}</legend><div class="pills">${l.map((p,f)=>`<label class="pill"><input type="radio" name="size" value="${t(p.id)}"${f===1||l.length===1?" checked":""}><span>${t(xe(p,e))}</span></label>`).join("")}</div></fieldset>
          <fieldset class="field"><legend>${t(u.freq)}</legend><div class="seg">${c.map((p,f)=>`<label><input type="radio" name="freq" value="${t(p.id)}"${f===0?" checked":""}><span>${t(u[p.id])}</span></label>`).join("")}</div></fieldset>
          ${i.length?`<fieldset class="field"><legend>${t(u.addons)}</legend>${i.map(p=>`<label class="check"><input type="checkbox" name="addon" value="${t(p.id)}"> <span>${t(o(p.name))} <small>+${t(s(p.price))} ${t(u.perMonth)}</small></span></label>`).join("")}</fieldset>`:""}
        </div>
        <div class="planner-out" aria-live="polite">
          <p class="out-label">${t(u.monthly)}</p>
          <p class="out-total" data-monthly>\u2014</p>
          <p class="out-sub" data-visit></p>
          <dl class="sum"><div><dt data-l-plan></dt><dd data-s-plan></dd></div><div data-row-extra hidden><dt>${t(u.addons)}</dt><dd data-s-extra></dd></div></dl>
          <a class="btn btn--accent btn--full" href="#contact" data-to-contact>${b("calendar",18)} ${t(u.cta)}</a>
          <p class="hint">${t(u.note)}</p>
        </div>
      </div>
    </form>
    ${o(n.priceNote)?`<p class="hint">${t(o(n.priceNote))}</p>`:""}
  </div>
</section>`}function Ge({site:e,t:n,L:a,url:o,conv:r,money:i}){var c;let l=((c=e.services)!=null?c:[]).filter(s=>a(s==null?void 0:s.name));return l.length?`<section class="section section--soft" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${t(n.services.eyebrow)}</p><h2 id="sv-title">${t(n.services.title)}</h2><p class="muted">${t(n.services.text)}</p></div>
    <ul class="articles">${l.map((s,d)=>{var u;let $=r(s);return`<li class="article${d===0?" article--lead":""}">
      ${s.image?`<img src="${t(N(o,s.image))}" alt="" width="1200" height="800" loading="lazy">`:""}
      <div class="article-b"><p class="article-k">${b(s.icon||"wrench",18)} ${t((u=n.services.unit[s.unit])!=null?u:"")}</p><h3>${t(a(s.name))}</h3>${a(s.text)?`<p>${t(a(s.text))}</p>`:""}${$?`<p class="article-p">${t(n.services.from.replace("{price}",i($)))}</p>`:""}</div>
    </li>`}).join("")}</ul>
  </div>
</section>`:""}function He({site:e,t:n,url:a}){var c;let o=(c=e.water)!=null?c:{},r=["ph","fc","ta","cya"].filter(s=>Array.isArray(o[s])&&o[s].length===2);if(!r.length)return"";let i=n.water,l={ph:.1,fc:.5,ta:10,cya:10};return`<section class="section" id="water" aria-labelledby="wt-title">
  <div class="wrap split">
    <div>
      <div class="head"><p class="eyebrow">${t(i.eyebrow)}</p><h2 id="wt-title">${t(i.title)}</h2><p class="muted">${t(i.text)}</p></div>
      <form class="water" data-water novalidate data-r='${t(JSON.stringify(Object.fromEntries(r.map(s=>[s,o[s]]))))}' data-l='${t(JSON.stringify({low:i.low,ok:i.ok,high:i.high,tip:i.tips,allOk:i.allOk,empty:i.empty,bad:i.bad}))}'>
        ${r.map(s=>`<label class="wrow"><span><b>${t(i.names[s])}</b><small>${t(i.ideal.replace("{lo}",o[s][0]).replace("{hi}",o[s][1]).replace("{u}",s==="ph"?"":" ppm"))}</small></span><input type="number" inputmode="decimal" name="${s}" step="${l[s]}" min="0" max="${s==="ph"?14:500}"><output data-st="${s}"></output></label>`).join("")}
        <p class="water-out" data-water-out aria-live="polite"></p>
      </form>
      <p class="hint">${t(i.note)}</p>
    </div>
    <figure class="split-img"><img src="${t(N(a,e.waterImage||"photos/test.webp"))}" alt="" width="1200" height="800" loading="lazy"></figure>
  </div>
</section>`}function Ie({site:e,t:n,L:a,url:o}){var l;let r=((l=e.areas)!=null?l:[]).filter(c=>{var s;return a(c==null?void 0:c.name)&&((s=c.codes)!=null?s:[]).length});if(!r.length)return"";let i=n.area;return`<section class="section section--dark" id="area" aria-labelledby="ar-title">
  <div class="wrap split">
    <div>
      <div class="head"><p class="eyebrow">${t(i.eyebrow)}</p><h2 id="ar-title">${t(i.title)}</h2><p>${t(i.text)}</p></div>
      <form class="area" data-area novalidate data-areas='${t(JSON.stringify(r.map(c=>({n:a(c.name),codes:c.codes.map(String),day:c.day}))))}' data-l='${t(JSON.stringify({yes:i.yes,no:i.no,short:i.short,days:n.days}))}'>
        <label class="field"><span>${t(i.code)}</span><span class="area-in"><input name="code" inputmode="numeric" maxlength="5" autocomplete="postal-code" data-code><button class="btn btn--accent" type="submit">${t(i.check)}</button></span></label>
        <p class="area-out" data-area-out aria-live="polite"></p>
      </form>
    </div>
    <ul class="areas">${r.map(c=>{var s;return`<li><b>${t(a(c.name))}</b><span>${t(i.day.replace("{day}",(s=n.days[c.day])!=null?s:""))}</span></li>`}).join("")}</ul>
  </div>
</section>`}function Ue({site:e,t:n,L:a}){var r;let o=((r=e.steps)!=null?r:[]).filter(i=>a(i==null?void 0:i.title));return o.length?`<section class="section" aria-labelledby="st-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${t(n.steps.eyebrow)}</p><h2 id="st-title">${t(n.steps.title)}</h2></div>
    <ol class="steps">${o.map((i,l)=>`<li><span class="n">${l+1}</span><b>${t(a(i.title))}</b>${a(i.text)?`<p>${t(a(i.text))}</p>`:""}</li>`).join("")}</ol>
  </div>
</section>`:""}function We({site:e,t:n,L:a,lang:o}){let r=me(e,n,o,"btn btn--line"),i=fe(e);return e.showReviews===!1||!i.length&&!r?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="head"><h2 id="rev-title">${t(n.reviews.title)}</h2></div>
    ${be(i,o,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${t(l.rating)}/5">${Array.from({length:5},(c,s)=>`<span class="${s<l.rating?"on":""}">${b("star",14)}</span>`).join("")}</p>
      <blockquote>${t(a(l.text))}</blockquote>
      <figcaption>${t(l.name)}${a(l.bought)?`<small>${t(a(l.bought))}</small>`:""}${ve(l,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function _e({site:e,t:n,L:a}){var r;let o=((r=e.faq)!=null?r:[]).filter(i=>a(i==null?void 0:i.q));return o.length?`<section class="section" id="faq" aria-labelledby="fq-title"><div class="wrap narrow faq"><h2 id="fq-title">${t(n.faq.title)}</h2>${o.map((i,l)=>`<details${l===0?" open":""}><summary>${t(a(i.q))}</summary><p>${t(a(i.a))}</p></details>`).join("")}</div></section>`:""}function Ke(e){var p,f,M;let{site:n,market:a,t:o,L:r,channels:i,gform:l,plans:c}=e,s=(p=n.contact)!=null?p:{},d=o.form,$=l?` data-gform="${t(l.action)}" data-gmap='${t(JSON.stringify(l.fields))}'`:"",u=o.orderText.replace(/\{\w+\}/g,"\u2026"),g=m=>i.map((y,D)=>{var w;return`<button type="submit" class="btn btn--full ${m!=null?m:D?"btn--line":"btn--primary"}" data-channel="${t(y)}" data-href="${t(L(y,s,u))}">${b(y,18)} ${t(y==="phone"?d.callBtn:d.send.replace("{channel}",(w=o.via[y])!=null?w:y))}</button>`}).join(""),x=encodeURIComponent((f=s.mapQuery)!=null?f:r(s.address)),k=m=>m.length===7?o.visit.everyDay:le(m,o.days);return`<section class="section section--soft" id="contact" aria-labelledby="ct-title">
  <div class="wrap contact">
    <form class="form" data-req novalidate${$} data-text="${t(o.orderText)}" data-market="${t(`${a.id.toUpperCase()} \xB7 ${a.currency}`)}">
      <div class="order-fields">
        <div class="head"><p class="eyebrow">${t(o.contact.eyebrow)}</p><h2 id="ct-title">${t(o.contact.title)}</h2><p class="muted">${t(o.contact.text)}</p></div>
        <p class="chosen" data-chosen hidden></p>
        <div class="row2">
          <label class="field"><span>${t(d.plan)}</span><select name="plan">${c.map(m=>`<option value="${t(m.id)}">${t(r(m.name))}</option>`).join("")}<option value="once">${t(d.once)}</option></select></label>
          <label class="field"><span>${t(d.code)}</span><input name="code" inputmode="numeric" maxlength="5" autocomplete="postal-code"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${t(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${t(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${t(d.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${t(d.note)}</span><textarea name="note" rows="3" maxlength="600" placeholder="${t(d.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${t(d.required)}</p>
        <button class="btn btn--primary btn--full" type="submit" data-submit>${b("chat",18)} ${t(d.submit)}</button>
        <p class="hint">${t(d.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${b(l?"check":"arrow",22)} ${t(l?d.done:d.stepTitle)}</p>
        <p>${t(l?d.doneText:d.stepText)}</p>
        <div class="buy">${g(l?"btn--line":void 0)}</div>
        ${l?"":`<button type="button" class="link back" data-edit>${t(d.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      <h3>${t(o.visit.title)}</h3>
      ${ue(n,o)}
      ${r(s.address)?`<p class="addr">${b("pin",18)} <span>${t(r(s.address))}</span></p>`:""}
      ${((M=n.hours)!=null?M:[]).length?`<table class="hours"><tbody>${n.hours.map(m=>`<tr><th scope="row">${t(k(m.days))}</th><td>${t(m.open)} \u2013 ${t(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="map"><iframe title="${t(o.visit.title)}" src="https://www.google.com/maps?q=${x}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${i.map(m=>{var y;return`<a class="btn btn--line btn--sm" href="${t(L(m,s))}" ${de(m)}>${b(m,16)} ${t((y=o.via[m])!=null?y:m)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Je({site:e,t:n,L:a,market:o}){var l,c;let r=(l=e.contact)!=null?l:{},i=Object.entries((c=e.social)!=null?c:{}).filter(([,s])=>s);return`<footer class="footer">
  <div class="wrap">
    <p class="foot-name">${t(e.name)}</p>
    ${a(e.disclaimer)?`<p class="disclaimer">${t(a(e.disclaimer))}</p>`:""}
    <p>${r.phone?`${t(n.footer.hotline)}: <a href="tel:${S(r.phone)}">${t(r.phone)}</a>`:""}${r.email?` \xB7 <a href="mailto:${t(r.email)}">${t(r.email)}</a>`:""}</p>
    ${i.length?`<p class="social">${i.map(([s,d])=>`<a href="${t(d)}" target="_blank" rel="noopener">${t(s[0].toUpperCase()+s.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    <div class="foot-bottom${e.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${t(e.name)}</span>${ye(e,n,o.lang)}</div>
  </div>
</footer>`}function Ze({site:e,market:n,L:a,abs:o,plans:r}){var l,c,s;let i=(l=e.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:e.name,url:o(`${n.id}/`),description:a(e.intro),image:o(j(e.heroImage||"photos/hero.webp")),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:a(i.address)},areaServed:((c=e.areas)!=null?c:[]).map(d=>a(d.name)).filter(Boolean),openingHoursSpecification:ce((s=e.hours)!=null?s:[]),makesOffer:r.map(d=>({"@type":"Offer",name:a(d.name),priceSpecification:{"@type":"UnitPriceSpecification",price:d.price,priceCurrency:n.currency,unitCode:"MON"}}))}}var Ye=({site:e,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:e.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{V as VISITS,ht as areaFor,pt as planQuote,ut as renderSite,dt as waterCheck};
