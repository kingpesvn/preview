var pe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,n=>pe[n]);function L(a,n,t="vi"){var r,i,s;return a==null?"":typeof a!="object"?String(a):(s=(i=(r=a[n])!=null?r:a[t])!=null?i:Object.values(a)[0])!=null?s:""}var de={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},O=a=>{var n;return(n=de[a])!=null?n:"en-US"};function he(a,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(a)-.01);let t=Number(n)||1;return Math.max(t,Math.round(a/t)*t)}function A(a,n){var r,i;if(n.default)return a.basePrice;let t=(i=(r=a.prices)==null?void 0:r[n.id])!=null?i:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:he(a.basePrice*n.rate,n.rounding)}var ue=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function H(a,n){let t={style:"currency",currency:n.currency};return ue.has(n.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(O(n.lang),t).format(a)}function U(a="/"){let n=a.endsWith("/")?a:`${a}/`;return(t="")=>n+String(t).replace(/^\//,"")}var E=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,j=(a,n)=>{let t=E(n);return t==null?n:a(t)},T=(a="")=>String(a).replace(/\D/g,"");function B(a,n,t=""){switch(a){case"phone":return`tel:${T(n.phone)}`;case"zalo":return`https://zalo.me/${T(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${T(n.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var F=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,me=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function W(a){if(!a||typeof a!="string")return null;let n;try{n=new URL(a.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let t=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let r={};for(let[i,s]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let o=s.trim().replace(/^\{|\}$/g,"").toLowerCase();me.includes(o)&&(r[o]=i)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var G={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ge={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},u=(a,n=20,t="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(r=ge[a])!=null?r:""}</svg>`},q=[1,2,3,4,5,6,0];function K(a,n){let t=a.map(i=>q.indexOf(i)).sort((i,s)=>i-s);return t.every((i,s)=>s===0||i===t[s-1]+1)&&t.length>2?`${n[q[t[0]]]} \u2013 ${n[q[t.at(-1)]]}`:t.map(i=>n[q[i]]).join(", ")}function J(a){var t,r;return(r=(t=new Intl.NumberFormat(O(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:t.value)!=null?r:a.currency}var Z=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',Y=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,Q=(a,n)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((t=a.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},_={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},fe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,be=a=>{var n;try{let t=new URL(String((n=a.googleReview)!=null?n:"").trim());return t.protocol==="https:"&&fe.test(t.hostname)?t.href:""}catch{return""}},X=(a,n,t,r="btn btn--line")=>{var o;let i=be(a);if(!i)return"";let s=typeof n.reviews=="object"&&((o=n.reviews)==null?void 0:o.google)||_[t]||_.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(i)}" target="_blank" rel="noopener">${u("star",16)} ${e(s)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ee={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},te=a=>{var n;return((n=a.reviews)!=null?n:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ae(a,n){var s,o,p;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=a==null?void 0:a.date)!=null?s:"").trim());if(!t)return"";let r=new Date(Date.UTC(+t[1],+t[2]-1,+((o=t[3])!=null?o:1)));if(Number.isNaN(r.getTime()))return"";let i=new Intl.DateTimeFormat((p=ee[n])!=null?p:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(a.date)}">${e(i)}</time>`}function ve(a,n){var o,p;let t=a.filter(l=>l.rating>=1&&l.rating<=5);if(t.length<2)return"";let r=t.reduce((l,h)=>l+Number(h.rating),0)/t.length,i=(o=V[n])!=null?o:V.en,s=new Intl.NumberFormat((p=ee[n])!=null?p:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${u("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(a.length)))}</span></p>`}function ne(a,n,t,r){var o;if(!a.length)return"";let i=(o=V[n])!=null?o:V.en,s=p=>`<button type="button" class="rv-btn" data-rv-${p} aria-label="${e(p==="prev"?i.prev:i.next)}">${u("arrow",18,p==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ve(a,n)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${t} rv-track" tabindex="0">${a.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${ye}`}var ye=`<style>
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
upd()}})()<\/script>`;var oe=(a,n,t)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function re({site:a,markets:n,url:t,abs:r}){var o;let i=(o=n.find(p=>p.default))!=null?o:n[0],s=n.map(p=>({id:p.id,lang:p.lang,country:p.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${r(`${i.id}/`)}">
${n.map(p=>`<link rel="alternate" hreflang="${e(p.lang)}-${e(p.country)}" href="${r(`${p.id}/`)}">`).join(`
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
<body><p>${n.map(p=>`<a href="${t(`${p.id}/`)}">${e(p.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var $e="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Inter:wght@400;500;600;700&display=swap",N=a=>Math.round(a*100)/100,se=(a,n)=>{let t=new Date(`${a}T00:00:00Z`);return t.setUTCDate(t.getUTCDate()+n),t.toISOString().slice(0,10)},ce={walk:"pin",transit:"route",bike:"bike"};function ke(a,n=[]){let t=String(a).slice(5,10);for(let r of n){if(!(r!=null&&r.from)||!(r!=null&&r.to))continue;if(r.from<=r.to?t>=r.from&&t<=r.to:t>=r.from||t<=r.to)return Number(r.pct)||0}return 0}function Qe(a,n,t={}){var k;let r=Math.max(1,Math.floor(Number(n.nights)||1)),i=Math.max(1,Math.floor(Number(n.guests)||1)),s=a.cat==="dorm"?i:Math.ceil(i/Math.max(1,Number(a.sleeps)||1)),o=((k=t.weekendDays)!=null?k:[5,6]).map(Number),p=0,l=0,h=0;for(let v=0;v<r;v++){let f=se(n.arrive,v),$=o.includes(new Date(`${f}T00:00:00Z`).getUTCDay());$&&l++;let w=N(a.price*(1+(ke(f,t.seasons)+($&&Number(t.weekendPct)||0))/100));v||(h=w*s),p+=w*s}p=N(p);let c=Number(t.longNights)&&r>=Number(t.longNights)?N(p*(Number(t.longPct)||0)/100):0,m=n.breakfast?N(i*r*(Number(t.breakfast)||0)):0,g=n.linen?N(i*(Number(t.linen)||0)):0,b=N(p-c+m+g),y=N(b*(Number(t.taxPct)||0)/100),M=N(b+y);return{nights:r,guests:i,units:s,wkN:l,base:p,long:c,breakfast:m,linen:g,sub:b,tax:y,total:M,deposit:N(Math.min(M,h)),checkout:se(n.arrive,r),short:r<(Number(t.minNights)||1),group:Number(t.groupMax)>0&&i>Number(t.groupMax)}}var ie=(a,n,t)=>{var r;return Number(a)&&(r=A({basePrice:Number(a),prices:n},t))!=null?r:0},xe=(a,n)=>{var t;return((t=a.products)!=null?t:[]).map(r=>({...r,price:A(r,n)})).filter(r=>r.price!=null)},Me=(a,n)=>{var r;let t=(r=a.stay)!=null?r:{};return{...t,breakfast:ie(t.breakfast,t.breakfastPrices,n),linen:ie(t.linen,t.linenPrices,n)}},I=a=>String(a!=null?a:"").split(`
`).map(n=>n.trim()).filter(Boolean);function Xe({site:a,catalog:n,i18n:t,template:r,basePath:i="/",siteUrl:s=a.domain}){let o=U(i),p=g=>new URL(o(g),s).href,l=n.markets,h=W(a.bookingForm),c=h&&!h.error?h:null,m=l.map(g=>{var D,S,z,d,x,R;let b={...a,...(S=(D=a.branches)==null?void 0:D[g.id])!=null?S:{}},y=g.lang,M=(d=(z=t[y])!=null?z:t.en)!=null?d:t.vi,k=C=>L(C,y,"en"),v=xe(n,g),f=Me(b,g),$=(R=(x=b.bookingChannels)==null?void 0:x[g.id])!=null?R:["phone"],P={site:b,catalog:n,market:g,markets:l,lang:y,t:M,L:k,url:o,abs:p,rooms:v,rules:f,channels:$,money:C=>H(C,g),template:r,gform:c};return{path:`${g.id}/index.html`,html:we(P)}});return m.push({path:"index.html",html:re({site:a,markets:l,url:o,abs:p})}),m}function we(a){var k,v,f,$,w,P,D,S,z;let{site:n,market:t,markets:r,lang:i,t:s,L:o,url:p,abs:l}=a,h=`${n.name} \xB7 ${o(n.tagline)}`,c=(k=n.theme)!=null?k:{},m=["primary","ink","bg","surface","soft","accent"].filter(d=>c[d]).map(d=>`--${d}:${c[d]}`).join(";"),g=(v=r.find(d=>d.default))!=null?v:r[0],b=r.map(d=>({id:d.id,lang:d.lang,country:d.country,currency:d.currency,href:p(`${d.id}/`)})),y=(f=n.contact)!=null?f:{},M=(($=n.events)!=null?$:[]).filter(d=>o(d==null?void 0:d.title)).map(d=>{var x;return{d:Number(d.day),tm:(x=d.time)!=null?x:"",n:o(d.title)}});return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(h)}</title>
<meta name="description" content="${e(o(n.intro))}">
<link rel="canonical" href="${l(`${t.id}/`)}">
${r.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${l(`${d.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${g.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(h)}">
<meta property="og:description" content="${e(o(n.intro))}">
<meta property="og:url" content="${l(`${t.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(l(E(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((w=c.bg)!=null?w:"#F4EFE6")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${$e}">
<link rel="stylesheet" href="${p("assets/style.css")}">
<style>:root{${m}}</style>
${F(Le(a))}${((P=n.faq)!=null?P:[]).length?F(Oe(a)):""}
<script src="${p("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(b))}' data-wa="${e(T((D=y.whatsapp)!=null?D:""))}" data-email="${e((S=y.email)!=null?S:"")}" data-copied="${e(s.copied)}" data-tz="${e((z=n.timezone)!=null?z:"America/Chicago")}" data-lang="${e(i)}" data-events='${e(JSON.stringify(M))}' data-days='${e(JSON.stringify(s.days))}'>
<a class="skip" href="#main">${e(s.skip)}</a>
${Y(s)}
${o(n.announcement)?`<p class="announce">${e(o(n.announcement))}</p>`:""}
${Ne(a)}
<main id="main">
${[De,Se,ze,Pe,Ce,Te,je,Re,Ee,qe].map(d=>d(a)).join(`
`)}
</main>
${Ve(a)}
<nav class="dock" aria-label="${e(s.nav.book)}">
  <a href="#rooms">${u("bed",20)}<span>${e(s.nav.rooms)}</span></a>
  <a class="primary" href="#book">${u("calendar",20)}<span>${e(s.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Ne({site:a,market:n,markets:t,t:r,url:i}){let s=[["#rooms",r.nav.rooms],["#events",r.nav.events],["#spaces",r.nav.spaces],["#nearby",r.nav.nearby],["#visit",r.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${i(`${n.id}/`)}">
      ${a.logo?`<img src="${e(j(i,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${u("key",18)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${s.map(([o,p])=>`<a href="${o}">${e(p)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${u("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(J(n))}</span></span></summary>
        <ul>${t.map(o=>`<li><a href="${i(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===n.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#book">${e(r.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(r.nav.openMenu)}">${u("menu",22)}</summary>
        <nav aria-label="Menu">${[...s,["#book",r.nav.book]].map(([o,p])=>`<a href="${o}">${e(p)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function De({site:a,t:n,L:t,url:r,rooms:i,money:s}){var m,g,b,y,M,k,v;let o=n.hero,p=(m=a.rating)!=null?m:{},l=i.filter(f=>f.category==="dorm"),h=(l.length?l:i).reduce((f,$)=>Math.min(f,$.price),1/0),c=((g=a.nearby)!=null?g:[]).filter(f=>t(f==null?void 0:f.name)&&f.minutes).sort((f,$)=>f.minutes-$.minutes)[0];return`<section class="hero">
  <div class="wrap bento">
    <div class="b b-w7 b-h2 b-title">
      ${t(a.heroKicker)?`<p class="kicker">${e(t(a.heroKicker))}</p>`:""}
      <h1>${e(t(a.tagline))}</h1>
      ${t(a.intro)?`<p class="lead">${e(t(a.intro))}</p>`:""}
      <form class="finder" data-finder action="#book">
        <label><span>${e(o.arrive)}</span><input type="date" name="arrive" data-arrive></label>
        <label><span>${e(o.nights)}</span><input type="number" name="nights" min="1" max="30" value="3" inputmode="numeric"></label>
        <label><span>${e(o.guests)}</span><input type="number" name="guests" min="1" max="20" value="1" inputmode="numeric"></label>
        <button class="btn btn--accent btn--lg" type="submit">${u("bed",18)} ${e(o.find)}</button>
      </form>
    </div>
    <div class="b b-w5 b-h2 b-photo"><img src="${e(j(r,a.heroImage||"photos/hero.webp"))}" alt="" width="1600" height="1000" fetchpriority="high"></div>
    ${p.value?`<div class="b b-w3 b-dark b-stat"><b>${e(p.value)}</b><span>${e(o.rating.replace("{n}",(b=p.count)!=null?b:"").replace("{src}",(y=t(p.source))!=null?y:""))}</span></div>`:""}
    ${Number.isFinite(h)?`<a class="b b-w3 b-accent b-stat" href="#rooms"><span>${e(o.from)}</span><b>${e(s(h))}</b><span>${e(l.length?o.perBed:o.perNight)}</span></a>`:""}
    ${((M=a.events)!=null?M:[]).length?`<a class="b b-w3 b-ev" href="#events" data-tonight data-l='${e(JSON.stringify({tonight:o.tonight,next:o.next}))}'><span class="k">${u("star",16)} <span data-tn-k>${e(o.tonight)}</span></span><b data-tn-n>${e(t(a.events[0].title))}</b><span data-tn-t></span></a>`:""}
    ${c?`<a class="b b-w3 b-near" href="#nearby"><span class="k">${u((k=ce[c.mode])!=null?k:"pin",16)} ${e((v=n.near.mode[c.mode])!=null?v:n.near.mode.walk)}</span><b>${e(n.near.min.replace("{n}",c.minutes))}</b><span>${e(t(c.name))}</span></a>`:""}
  </div>
</section>`}function Se({rooms:a,t:n,L:t,url:r,money:i,catalog:s}){if(!a.length)return"";let o=n.rooms,p=l=>a.some(h=>h.category===l);return`<section class="section" id="rooms" aria-labelledby="rm-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="rm-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="chips" role="group" aria-label="${e(o.kicker)}" data-chips>
      <button type="button" class="chip" aria-pressed="true" data-f="">${e(o.all)}</button>
      ${p("dorm")?`<button type="button" class="chip" aria-pressed="false" data-f="dorm">${e(o.dorm)}</button>`:""}
      ${p("private")?`<button type="button" class="chip" aria-pressed="false" data-f="private">${e(o.private)}</button>`:""}
      ${a.some(l=>l.female)?`<button type="button" class="chip" aria-pressed="false" data-f="female">${e(o.female)}</button>`:""}
    </div>
    <ul class="bento rooms" data-rooms>${a.map((l,h)=>{var c,m,g;return`<li class="b room ${h===0?"b-w8":h===1?"b-w4":(a.length-2)%4===0?"b-w3":"b-w4"}" data-cat="${e(l.category)}" data-female="${l.female?1:0}" data-room="${e(l.id)}">
      ${l.image?`<div class="room-img"><img sizes="${G.card}" src="${e(j(r,l.image))}" alt="" width="1000" height="750" loading="lazy">${t(l.badge)?`<span class="badge">${e(t(l.badge))}</span>`:""}</div>`:""}
      <div class="room-body">
        <p class="room-cat">${e((g=t((m=((c=s.categories)!=null?c:[]).find(b=>b.id===l.category))==null?void 0:m.name))!=null?g:"")}</p>
        <h3>${e(t(l.name))}</h3>
        ${t(l.description)?`<p class="muted">${e(t(l.description))}</p>`:""}
        <p class="tags">${l.beds?`<span class="tag">${u("bed",14)} ${e(o.beds.replace("{n}",l.beds))}</span>`:""}${l.sleeps?`<span class="tag">${u("users",14)} ${e(o.sleeps.replace("{n}",l.sleeps))}</span>`:""}${l.female?`<span class="tag tag--hi">${e(o.female)}</span>`:""}${l.ensuite?`<span class="tag">${u("drop",14)} ${e(o.ensuite)}</span>`:`<span class="tag">${e(o.shared)}</span>`}</p>
        ${I(t(l.features)).length?`<ul class="ticks">${I(t(l.features)).map(b=>`<li>${u("check",14)} ${e(b)}</li>`).join("")}</ul>`:""}
        <div class="room-foot">
          <p class="price"><b>${e(i(l.price))}</b><small>${e(l.category==="dorm"?o.perBed:o.perRoom)}</small></p>
          ${l.left!=null?`<p class="left${Number(l.left)<=2?" is-low":""}">${e(Number(l.left)?o.left.replace("{n}",l.left):o.full)}</p>`:""}
          <a class="btn btn--dark btn--sm" href="#book" data-pick="${e(l.id)}">${e(o.book)}</a>
        </div>
      </div>
    </li>`}).join("")}</ul>
    <p class="muted" data-rooms-none hidden>${e(o.none)}</p>
  </div>
</section>`}function ze({site:a,t:n,L:t,money:r}){var p;let i=((p=a.events)!=null?p:[]).filter(l=>t(l==null?void 0:l.title));if(!i.length)return"";let s=n.events,o=[1,2,3,4,5,6,0];return`<section class="section section--soft" id="events" aria-labelledby="ev-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(s.kicker)}</p><h2 id="ev-title" class="h2">${e(s.title)}</h2><p class="lead">${e(s.text)}</p></div>
    <ol class="bento week">${o.map(l=>{let h=i.filter(c=>Number(c.day)===l).sort((c,m)=>String(c.time).localeCompare(String(m.time)));return`<li class="b day${h.length?"":" is-empty"}" data-day="${l}">
      <p class="day-n">${e(n.days[l])}<span class="today" hidden>${e(s.today)}</span></p>
      ${h.length?h.map(c=>{var m;return`<div class="ev"><span class="ev-t">${e((m=c.time)!=null?m:"")}</span><b>${e(t(c.title))}</b>${t(c.text)?`<p>${e(t(c.text))}</p>`:""}<span class="ev-p">${Number(c.price)?e(r(Number(c.price))):e(s.free)}</span></div>`}).join(""):`<p class="muted">${e(s.quiet)}</p>`}
    </li>`}).join("")}</ol>
  </div>
</section>`}function Pe({site:a,t:n,L:t,url:r}){var s;let i=((s=a.spaces)!=null?s:[]).filter(o=>o==null?void 0:o.image);return i.length?`<section class="section" id="spaces" aria-labelledby="sp-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.spaces.kicker)}</p><h2 id="sp-title" class="h2">${e(n.spaces.title)}</h2></div>
    <ul class="bento spaces">${i.map(o=>`<li class="b sp${o.size==="wide"?" b-w6":o.size==="tall"?" b-w3 b-h2":" b-w3"}"><img sizes="${G.card}" src="${e(j(r,o.image))}" alt="" width="1000" height="750" loading="lazy">${t(o.title)?`<div class="sp-cap"><b>${e(t(o.title))}</b>${t(o.text)?`<span>${e(t(o.text))}</span>`:""}</div>`:""}</li>`).join("")}</ul>
  </div>
</section>`:""}function Ce({site:a,t:n,L:t}){var i;let r=((i=a.nearby)!=null?i:[]).filter(s=>t(s==null?void 0:s.name)).sort((s,o)=>{var p,l;return((p=s.minutes)!=null?p:0)-((l=o.minutes)!=null?l:0)});return r.length?`<section class="section section--ink" id="nearby" aria-labelledby="nb-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.near.kicker)}</p><h2 id="nb-title" class="h2">${e(n.near.title)}</h2></div>
    <ul class="bento near">${r.map((s,o)=>{var p,l;return`<li class="b${o===0?" b-w6 b-h2":" b-w3"}"><span class="k">${u((p=ce[s.mode])!=null?p:"pin",16)} ${e((l=n.near.mode[s.mode])!=null?l:n.near.mode.walk)}</span><b class="min">${e(n.near.min.replace("{n}",s.minutes))}</b><b>${e(t(s.name))}</b>${t(s.text)?`<p>${e(t(s.text))}</p>`:""}</li>`}).join("")}</ul>
  </div>
</section>`:""}function Te({site:a,t:n,L:t,rules:r}){let i=I(t(a.rules)),s=[[r.checkIn,n.rules.checkIn,"calendar"],[r.checkOut,n.rules.checkOut,"clock"],[r.quiet,n.rules.quiet,"star"],[r.minAge?n.rules.ageV.replace("{n}",r.minAge):"",n.rules.age,"users"]].filter(([o])=>o);return!i.length&&!s.length?"":`<section class="section" id="rules" aria-labelledby="ru-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.rules.kicker)}</p><h2 id="ru-title" class="h2">${e(n.rules.title)}</h2></div>
    <div class="bento">
      ${s.map(([o,p,l])=>`<div class="b b-w3 b-time">${u(l,22)}<span>${e(p)}</span><b>${e(o)}</b></div>`).join("")}
      ${i.length?`<ul class="b b-w12 rules">${i.map(o=>`<li>${u("check",16)} ${e(o)}</li>`).join("")}</ul>`:""}
    </div>
  </div>
</section>`}function je({site:a,t:n,L:t,lang:r}){let i=X(a,n,r,"btn btn--line"),s=te(a);return a.showReviews===!1||!s.length&&!i?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    ${ne(s,r,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(p,l)=>`<span class="${l<o.rating?"on":""}">${u("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(o.text))}</blockquote>
      <figcaption>${e(o.name)}${t(o.bought)?`<small>${e(t(o.bought))}</small>`:""}${ae(o,r)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}var le=(a,n,t,r,i)=>`<div class="field"><span id="${a}-l">${e(n)}</span><div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212">${u("minus",16)}</button><input name="${a}" type="number" min="${r}" max="${i}" value="${t}" inputmode="numeric" aria-labelledby="${a}-l"><button type="button" data-d="1" aria-label="+">${u("plus",16)}</button></div></div>`;function Re(a){var v,f,$,w,P,D,S,z;let{site:n,t,L:r,rooms:i,rules:s,money:o,channels:p,gform:l,market:h}=a;if(!i.length)return"";let c=t.book,m=(v=n.contact)!=null?v:{},g=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",b=t.orderText.replace(/\{\w+\}/g,"\u2026"),y=d=>p.map((x,R)=>{var C;return`<button type="submit" class="btn ${d!=null?d:R?"btn--line":"btn--accent"}" data-channel="${e(x)}" data-href="${e(B(x,m,b))}">${u(x,18)} ${e(x==="phone"?c.call:c.send.replace("{channel}",(C=t.via[x])!=null?C:x))}</button>`}).join(""),M=i.map(d=>({id:d.id,cat:d.category,price:d.price,sleeps:Number(d.sleeps)||1,female:d.female?1:0,n:r(d.name)})),k={seasons:(f=s.seasons)!=null?f:[],weekendPct:s.weekendPct,weekendDays:($=s.weekendDays)!=null?$:[5,6],longNights:s.longNights,longPct:s.longPct,breakfast:s.breakfast,linen:s.linen,taxPct:s.taxPct,minNights:s.minNights,groupMax:s.groupMax};return`<section class="section" id="book" aria-labelledby="bk-title">
  <div class="wrap bento">
    <div class="b b-w5 b-dark reg-copy">
      <p class="kicker">${e(c.kicker)}</p>
      <h2 id="bk-title" class="h2">${e(c.title)}</h2>
      <p class="lead">${e(c.text)}</p>
      <ul class="reg-points">
        <li>${u("card",18)} ${e(c.depositNote)}</li>
        ${Number(s.weekendPct)?`<li>${u("calendar",18)} ${e(c.weekendNote.replace("{n}",s.weekendPct))}</li>`:""}
        ${Number(s.longNights)?`<li>${u("gift",18)} ${e(c.longNote.replace("{n}",s.longNights).replace("{p}",s.longPct))}</li>`:""}
        ${s.checkIn?`<li>${u("clock",18)} ${e(c.timesNote.replace("{a}",s.checkIn).replace("{b}",(w=s.checkOut)!=null?w:""))}</li>`:""}
        <li>${u("check",18)} ${e(r(n.refund)||c.refund)}</li>
      </ul>
    </div>
    <form class="b b-w7 form" data-book novalidate${g} data-text="${e(t.orderText)}" data-market="${e(`${h.id.toUpperCase()} \xB7 ${h.currency}`)}" data-rooms='${e(JSON.stringify(M))}' data-rules='${e(JSON.stringify(k))}' data-currency="${e(h.currency)}" data-lang="${e(h.lang)}">
      <div class="order-fields">
        <label class="field"><span>${e(c.room)} *</span><select name="product" data-room-sel required>${i.map(d=>`<option value="${e(d.id)}">${e(r(d.name))} \xB7 ${e(o(d.price))}</option>`).join("")}</select></label>
        <div class="row3">
          <label class="field"><span>${e(c.arrive)} *</span><input type="date" name="arrive" required data-arrive></label>
          ${le("nights",c.nights,3,1,30)}
          ${le("guests",c.guests,1,1,20)}
        </div>
        <p class="hint" data-checkout data-tpl="${e(c.checkout)}"></p>
        <p class="hint hint--warn" data-warn hidden data-l='${e(JSON.stringify({min:c.minWarn.replace("{n}",(P=s.minNights)!=null?P:1),group:c.groupWarn.replace("{n}",(D=s.groupMax)!=null?D:""),female:c.femaleNote}))}'></p>
        <div class="addons">
          ${s.breakfast?`<label class="check"><input type="checkbox" name="breakfast"> <span>${e(c.breakfast)}</span><b>+ ${e(o(s.breakfast))} <small>${e(c.perPersonNight)}</small></b></label>`:""}
          ${s.linen?`<label class="check"><input type="checkbox" name="linen"> <span>${e(c.linen)}</span><b>+ ${e(o(s.linen))} <small>${e(c.perPerson)}</small></b></label>`:""}
        </div>
        <div class="row2">
          <label class="field"><span>${e(c.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(c.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(c.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(c.note)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(c.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <dl class="sum" data-l='${e(JSON.stringify({bed:c.lineBed,room:c.lineRoom,wk:c.wkLine}))}'>
          <div><dt data-s-base-l>\u2014</dt><dd data-s-base>\u2014</dd></div>
          <div data-s-long-row hidden><dt>${e(c.longLine.replace("{p}",(S=s.longPct)!=null?S:0))}</dt><dd data-s-long></dd></div>
          <div data-s-bf-row hidden><dt>${e(c.breakfast)}</dt><dd data-s-bf></dd></div>
          <div data-s-linen-row hidden><dt>${e(c.linen)}</dt><dd data-s-linen></dd></div>
          <div data-s-tax-row hidden><dt>${e(c.taxLine.replace("{n}",(z=s.taxPct)!=null?z:0))}</dt><dd data-s-tax></dd></div>
          <div class="sum-total"><dt>${e(c.total)}</dt><dd data-s-total>\u2014</dd></div>
          <div class="sum-dep"><dt>${e(c.deposit)}</dt><dd data-s-dep>\u2014</dd></div>
        </dl>
        <p class="form-err" data-err hidden>${e(c.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${u("calendar",18)} ${e(c.submit)}</button>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${u(l?"check":"arrow",22)} ${e(l?c.done:c.stepTitle)}</p>
        <p>${e(l?c.doneText:c.stepText)}</p>
        <div class="buy">${y(l?"btn--line":void 0)}</div>
        ${l?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Ee({site:a,t:n,L:t}){var i;let r=((i=a.faq)!=null?i:[]).filter(s=>t(s==null?void 0:s.q));return r.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${r.map((s,o)=>`<details${o===0?" open":""}><summary>${e(t(s.q))}</summary><p>${e(t(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function qe({site:a,t:n,L:t,channels:r}){var p,l,h;let i=(p=a.contact)!=null?p:{},s=encodeURIComponent((l=i.mapQuery)!=null?l:t(i.address)),o=c=>c.length===7?n.visit.everyDay:K(c,n.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap bento">
    <div class="b b-w5 visit-info">
      <h2 id="visit-title" class="h2">${e(n.visit.title)}</h2>
      ${t(i.address)?`<p class="addr">${u("pin",18)} <span>${e(t(i.address))}</span></p>`:""}
      ${t(a.directions)?`<p class="addr">${u("route",18)} <span>${e(t(a.directions))}</span></p>`:""}
      ${Q(a,n)}
      ${((h=a.hours)!=null?h:[]).length?`<p class="sub">${e(n.visit.office)}</p><table class="hours"><tbody>${a.hours.map(c=>`<tr><th scope="row">${e(o(c.days))}</th><td>${e(c.open)} \u2013 ${e(c.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${s}" target="_blank" rel="noopener">${e(n.visit.directions)} ${u("arrow",16)}</a>
        ${r.map(c=>{var m;return`<a class="btn btn--line" href="${e(B(c,i))}" ${Z(c)}>${u(c,18)} ${e((m=n.via[c])!=null?m:c)}</a>`}).join("")}
      </div>
    </div>
    <div class="b b-w7 map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${s}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ve({site:a,t:n,L:t,market:r}){var o,p;let i=(o=a.contact)!=null?o:{},s=Object.entries((p=a.social)!=null?p:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(t(a.tagline))}</p></div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${i.phone?`<li>${e(n.footer.hotline)}: <a href="tel:${T(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${t(i.address)?`<li>${e(t(i.address))}</li>`:""}</ul></div>
    ${s.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${s.map(([l,h])=>`<li><a href="${e(h)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l[0].toUpperCase()+l.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${oe(a,n,r.lang)}</div>
</footer>`}function Le({site:a,market:n,L:t,abs:r,rooms:i,rules:s}){var p,l,h;let o=(p=a.contact)!=null?p:{};return{"@context":"https://schema.org","@type":"Hostel",name:a.name,url:r(`${n.id}/`),description:t(a.intro),image:r(E(a.heroImage||"photos/hero.webp")),telephone:o.phone,email:o.email,address:{"@type":"PostalAddress",streetAddress:t(o.address)},checkinTime:s.checkIn,checkoutTime:s.checkOut,...(l=a.rating)!=null&&l.value?{aggregateRating:{"@type":"AggregateRating",ratingValue:a.rating.value,reviewCount:a.rating.count,bestRating:(h=a.rating.best)!=null?h:10}}:{},makesOffer:i.map(c=>({"@type":"Offer",price:c.price,priceCurrency:n.currency,name:t(c.name)}))}}var Oe=({site:a,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(t=>n(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:n(t.q),acceptedAnswer:{"@type":"Answer",text:n(t.a)}}))});export{Qe as hostelQuote,Xe as renderSite,ke as seasonPct};
