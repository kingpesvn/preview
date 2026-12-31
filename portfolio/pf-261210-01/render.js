var ne={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,n=>ne[n]);function L(a,n,t="vi"){var r,i,o;return a==null?"":typeof a!="object"?String(a):(o=(i=(r=a[n])!=null?r:a[t])!=null?i:Object.values(a)[0])!=null?o:""}var oe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},P=a=>{var n;return(n=oe[a])!=null?n:"en-US"};function re(a,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(a)-.01);let t=Number(n)||1;return Math.max(t,Math.round(a/t)*t)}function A(a,n){var r,i;if(n.default)return a.basePrice;let t=(i=(r=a.prices)==null?void 0:r[n.id])!=null?i:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:re(a.basePrice*n.rate,n.rounding)}var se=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function O(a,n){let t={style:"currency",currency:n.currency};return se.has(n.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(P(n.lang),t).format(a)}function G(a="/"){let n=a.endsWith("/")?a:`${a}/`;return(t="")=>n+String(t).replace(/^\//,"")}var T=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,D=(a,n)=>{let t=T(n);return t==null?n:a(t)},N=(a="")=>String(a).replace(/\D/g,"");function q(a,n,t=""){switch(a){case"phone":return`tel:${N(n.phone)}`;case"zalo":return`https://zalo.me/${N(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${N(n.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var B=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,ie=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function H(a){if(!a||typeof a!="string")return null;let n;try{n=new URL(a.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let t=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let r={};for(let[i,o]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let l=o.trim().replace(/^\{|\}$/g,"").toLowerCase();ie.includes(l)&&(r[l]=i)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var R={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var le={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},h=(a,n=20,t="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(r=le[a])!=null?r:""}</svg>`},E=[1,2,3,4,5,6,0],ce=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function U(a,n){let t=a.map(i=>E.indexOf(i)).sort((i,o)=>i-o);return t.every((i,o)=>o===0||i===t[o-1]+1)&&t.length>2?`${n[E[t[0]]]} \u2013 ${n[E[t.at(-1)]]}`:t.map(i=>n[E[i]]).join(", ")}var W=a=>a.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(t=>ce[t]),opens:n.open,closes:n.close}));function _(a){var t,r;return(r=(t=new Intl.NumberFormat(P(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:t.value)!=null?r:a.currency}var F=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',K=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,J=(a,n)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((t=a.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},I={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},pe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,de=a=>{var n;try{let t=new URL(String((n=a.googleReview)!=null?n:"").trim());return t.protocol==="https:"&&pe.test(t.hostname)?t.href:""}catch{return""}},Z=(a,n,t,r="btn btn--line")=>{var l;let i=de(a);if(!i)return"";let o=typeof n.reviews=="object"&&((l=n.reviews)==null?void 0:l.google)||I[t]||I.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(i)}" target="_blank" rel="noopener">${h("star",16)} ${e(o)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},Y={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},X=a=>{var n;return((n=a.reviews)!=null?n:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function Q(a,n){var o,l,c;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((o=a==null?void 0:a.date)!=null?o:"").trim());if(!t)return"";let r=new Date(Date.UTC(+t[1],+t[2]-1,+((l=t[3])!=null?l:1)));if(Number.isNaN(r.getTime()))return"";let i=new Intl.DateTimeFormat((c=Y[n])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(a.date)}">${e(i)}</time>`}function he(a,n){var l,c;let t=a.filter(p=>p.rating>=1&&p.rating<=5);if(t.length<2)return"";let r=t.reduce((p,s)=>p+Number(s.rating),0)/t.length,i=(l=V[n])!=null?l:V.en,o=new Intl.NumberFormat((c=Y[n])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${h("star",18)}</span><strong>${o}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(a.length)))}</span></p>`}function ee(a,n,t,r){var l;if(!a.length)return"";let i=(l=V[n])!=null?l:V.en,o=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?i.prev:i.next)}">${h("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${he(a,n)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${t} rv-track" tabindex="0">${a.map(r).join("")}</div>
      <div class="rv-nav" hidden>${o("prev")}${o("next")}</div>
    </div>${ue}`}var ue=`<style>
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
upd()}})()<\/script>`;var te=(a,n,t)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function ae({site:a,markets:n,url:t,abs:r}){var l;let i=(l=n.find(c=>c.default))!=null?l:n[0],o=n.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${r(`${i.id}/`)}">
${n.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${r(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(o)}, root = ${JSON.stringify(t(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(c=>`<a href="${t(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var me="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap";function ge(a,n){var t;return((t=a.products)!=null?t:[]).map(r=>{var i;return{...r,variants:((i=r.variants)!=null?i:[]).map(o=>({...o,price:A(o,n)})).filter(o=>o.price!=null)}}).filter(r=>r.variants.length>0).map(r=>({...r,from:Math.min(...r.variants.map(i=>i.price))}))}var S=a=>String(a!=null?a:"").split(`
`).map(n=>n.trim()).filter(Boolean);function fe(a,n,t){var l,c,p,s,f,v,y,k,u;let r=(l=a.estimator)!=null?l:{},i=m=>{var b;return m&&(b=A(m,n))!=null?b:0},o=(c=r.revisions)!=null?c:{};return{items:((p=r.items)!=null?p:[]).map(m=>({id:m.id,n:t(m.name),u:t(m.unit),p:i(m),d:Number(m.days)||1,max:Number(m.max)||1})).filter(m=>m.p>0),rev:{inc:Number(o.included)||0,p:i(o.extra),d:Number(o.days)||0},speeds:((s=r.speeds)!=null?s:[]).map(m=>({id:m.id,n:t(m.name),pct:Number(m.pct)||0,f:Number(m.factor)||1})),deposit:Number(r.deposit)||0,cal:{booked:(v=(f=a.calendar)==null?void 0:f.booked)!=null?v:[],off:(k=(y=a.calendar)==null?void 0:y.off)!=null?k:[],lead:Number((u=a.calendar)==null?void 0:u.lead)||0}}}function He({site:a,catalog:n,i18n:t,template:r,basePath:i="/",siteUrl:o=a.domain}){var y,k,u,m;let l=G(i),c=b=>new URL(l(b),o).href,p=n.markets,s=H(a.orderForm),f=s&&!s.error?s:null,v=[];for(let b of p){let x=b.lang,M=(k=(y=t[x])!=null?y:t.en)!=null?k:t.vi,d=g=>L(g,x,"en"),$=ge(n,b),z=(m=(u=a.orderChannels)==null?void 0:u[b.id])!=null?m:["email"],w=g=>Number.isInteger(g)?new Intl.NumberFormat(P(x),{style:"currency",currency:b.currency,maximumFractionDigits:0}).format(g):O(g,b),j=fe(a,b,d),C={site:a,catalog:n,market:b,markets:p,lang:x,t:M,L:d,url:l,abs:c,channels:z,money:w,items:$,template:r,gform:f,est:j};v.push({path:`${b.id}/index.html`,html:ve(C)})}return v.push({path:"index.html",html:ae({site:a,markets:p,url:l,abs:c})}),v}function ve(a){var x,M,d,$,z,w,j,C;let{site:n,market:t,markets:r,lang:i,t:o,L:l,url:c,abs:p,channels:s,est:f}=a,v=`${n.name} \xB7 ${l(n.tagline)}`,y=(x=n.theme)!=null?x:{},k=["primary","ink","bg","surface","soft","accent"].filter(g=>y[g]).map(g=>`--${g}:${y[g]}`).join(";"),u=(M=r.find(g=>g.default))!=null?M:r[0],m=r.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:c(`${g.id}/`)})),b=(d=n.contact)!=null?d:{};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(l(n.intro))}">
<link rel="canonical" href="${p(`${t.id}/`)}">
${r.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${p(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${u.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(l(n.intro))}">
<meta property="og:url" content="${p(`${t.id}/`)}">
${n.heroImage?`<meta property="og:image" content="${e(p(T(n.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(n.name)}">
<meta name="theme-color" content="${e(($=y.bg)!=null?$:"#F4F1EA")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${me}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${k}}</style>
${B(Pe(a))}${((z=n.faq)!=null?z:[]).length?B(je(a)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(m))}' data-copied="${e(o.copied)}" data-wa="${e(N((w=b.whatsapp)!=null?w:""))}" data-email="${e((j=b.email)!=null?j:"")}" data-tz="${e((C=n.timezone)!=null?C:"America/Chicago")}" data-currency="${e(t.currency)}" data-lang="${e(i)}" data-est='${e(JSON.stringify(f))}'>
<a class="skip" href="#main">${e(o.skip)}</a>
${K(o)}
${l(n.announcement)?`<p class="announce">${e(l(n.announcement))}</p>`:""}
${be(a)}
<main id="main">
${[ye,$e,ke,xe,Me,we,De,Se,ze].map(g=>g(a)).join(`
`)}
</main>
${Ne(a)}
<nav class="dock" aria-label="${e(o.nav.contact)}">
  <a href="#estimate">${h("gauge",20)}<span>${e(o.nav.estimate)}</span></a>
  <a class="primary" href="#brief">${h("chat",20)}<span>${e(o.nav.book)}</span></a>
</nav>
</body>
</html>
`}function be({site:a,market:n,markets:t,t:r,url:i}){var l,c;let o=[["#work",r.nav.work],["#services",r.nav.services],["#estimate",r.nav.estimate],["#process",r.nav.process],["#brief",r.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${i(`${n.id}/`)}">
      ${a.logo?`<img src="${e(D(i,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${e((c=((l=a.name)!=null?l:"S").trim()[0])!=null?c:"S")}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${o.map(([p,s])=>`<a href="${p}">${e(s)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${h("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(_(n))}</span></span></summary>
        <ul>${t.map(p=>`<li><a href="${i(`${p.id}/`)}" hreflang="${e(p.lang)}"${p.id===n.id?' aria-current="true"':""}>${e(p.country)} \xB7 ${e(p.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#brief">${e(r.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(r.nav.openMenu)}">${h("menu",22)}</summary>
        <nav aria-label="Menu">${o.map(([p,s])=>`<a href="${p}">${e(s)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function ye(a){var y,k;let{site:n,t,L:r,url:i,est:o,money:l,items:c}=a,p=((y=n.stats)!=null?y:[]).filter(u=>u==null?void 0:u.value).slice(0,2),s=t.hero,f=S(r(n.tools)),v=o.items[0];return`<section class="hero">
  <div class="wrap bento bento--hero">
    <div class="tile tile--title">
      ${n.heroImage?`<img class="tile-bg" src="${e(D(i,n.heroImage))}" alt="" width="1200" height="900" fetchpriority="high">`:""}
      <div class="tile-in">
        ${r(n.heroKicker)?`<p class="kicker">${e(r(n.heroKicker))}</p>`:""}
        <h1>${e(r(n.tagline))}</h1>
        ${r(n.intro)?`<p class="lead">${e(r(n.intro))}</p>`:""}
        <div class="actions">
          <a class="btn btn--accent btn--lg" href="#work">${h("eye",18)} ${e(s.see)}</a>
          <a class="btn btn--glass btn--lg" href="#brief">${h("chat",18)} ${e(s.brief)}</a>
        </div>
      </div>
    </div>
    <div class="tile tile--avail" data-avail data-l='${e(JSON.stringify({next:s.next,booked:s.booked,off:s.off,open:s.open}))}'>
      <p class="tile-h">${h("calendar",18)} ${e(s.avail)}</p>
      <p class="avail-next"><b data-avail-next>${e(s.ask)}</b></p>
      <ol class="weeks" data-weeks aria-label="${e(s.avail)}"></ol>
      <p class="legend"><span class="w-open">${e(s.open)}</span><span class="w-booked">${e(s.booked)}</span><span class="w-off">${e(s.off)}</span></p>
    </div>
    ${v?`<form class="tile tile--quick" data-quick action="#estimate">
      <p class="tile-h">${h("gauge",18)} ${e(s.quick)}</p>
      <label><span>${e(t.est.item)}</span><select name="qitem">${o.items.map((u,m)=>`<option value="${e(u.id)}"${m?"":" selected"}>${e(u.n)}</option>`).join("")}</select></label>
      <p class="quick-out" aria-live="polite"><b data-q-price>${e(l(v.p))}</b><span data-q-days data-tpl="${e(s.days)}">${e(s.days.replace("{n}",v.d))}</span><small data-q-unit>${e(v.u)}</small></p>
      <a class="link" href="#estimate" data-q-more>${e(s.more)} ${h("arrow",14)}</a>
    </form>`:""}
    ${p.map((u,m)=>`<div class="tile tile--stat${m?" tile--stat2":""}"><b>${e(r(u.value))}</b><span>${e(r(u.label))}</span></div>`).join("")}
    ${f.length?`<div class="tile tile--tools"><p class="tile-h">${h("layers",16)} ${e(s.tools)}</p><ul>${f.map(u=>`<li>${e(u)}</li>`).join("")}</ul></div>`:""}
    <a class="tile tile--reply" href="#brief">${h("email",24)}<b>${e(s.replyTitle)}</b><span>${e(s.reply.replace("{n}",(k=n.reply)!=null?k:24))}</span></a>
  </div>
</section>`}function $e({site:a,t:n,L:t,url:r}){var c,p;let i=((c=a.projects)!=null?c:[]).filter(s=>t(s==null?void 0:s.title)&&s.image);if(!i.length)return"";let o=n.work,l=((p=a.projectCats)!=null?p:[]).filter(s=>i.some(f=>f.cat===s.id));return`<section class="section" id="work" aria-labelledby="wk-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="wk-title" class="h2">${e(o.title)}</h2><p class="lead">${e(t(a.workText)||o.text)}</p></div>
    ${l.length>1?`<div class="chips filter" role="group" aria-label="${e(o.filter)}" data-filter>
      <button type="button" class="fchip" aria-pressed="true" data-cat="">${e(o.all)} <small>${i.length}</small></button>
      ${l.map(s=>`<button type="button" class="fchip" aria-pressed="false" data-cat="${e(s.id)}">${e(t(s.name))} <small>${i.filter(f=>f.cat===s.id).length}</small></button>`).join("")}
    </div>`:""}
    <ul class="bento bento--work" data-work>${i.map((s,f)=>{var y,k;let v=l.find(u=>u.id===s.cat);return`<li class="${f%5===0?"is-big":""}" data-cat="${e((y=s.cat)!=null?y:"")}">
      <button type="button" class="proj" data-proj="${f}" aria-haspopup="dialog">
        <img sizes="${R.card}" src="${e(D(r,s.image))}" alt="${e(t(s.title))}" width="900" height="700" loading="lazy">
        <span class="proj-cap"><small>${e(v?t(v.name):"")}${s.year?` \xB7 ${e(s.year)}`:""}</small><b>${e(t(s.title))}</b><span>${e(t(s.client))}</span></span>
      </button>
      <template data-case>
        <div class="case-imgs">${[s.image,...(k=s.images)!=null?k:[]].filter(Boolean).map(u=>`<img sizes="(max-width: 900px) 100vw, 60vw" src="${e(D(r,u))}" alt="" width="1200" height="900" loading="lazy">`).join("")}</div>
        <div class="case-text">
          <p class="kicker">${e(v?t(v.name):"")}${s.year?` \xB7 ${e(s.year)}`:""}</p>
          <h3>${e(t(s.title))}</h3>
          <p class="muted">${e(t(s.client))}</p>
          ${t(s.brief)?`<p class="case-h">${e(o.brief)}</p><p>${e(t(s.brief))}</p>`:""}
          ${t(s.did)?`<p class="case-h">${e(o.did)}</p><p>${e(t(s.did))}</p>`:""}
          ${S(t(s.deliverables)).length?`<p class="case-h">${e(o.deliverables)}</p><ul class="specs">${S(t(s.deliverables)).map(u=>`<li>${e(u)}</li>`).join("")}</ul>`:""}
          <a class="btn btn--accent" href="#brief" data-case-cta>${e(o.similar)}</a>
        </div>
      </template>
    </li>`}).join("")}</ul>
    <p class="muted empty" data-work-empty hidden>${e(o.empty)}</p>
    <dialog class="case" data-case-dialog aria-label="${e(o.title)}">
      <div class="case-body" data-case-body></div>
      <button type="button" class="lb-close" data-case-close aria-label="${e(o.close)}">\u2715</button>
    </dialog>
  </div>
</section>`}function ke({items:a,t:n,L:t,url:r,money:i}){if(!a.length)return"";let o=n.services;return`<section class="section section--soft" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="sv-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <ul class="bento bento--pkg">${a.map((l,c)=>`<li class="tile tile--pkg${l.badge?" is-hot":""}${c===0?" tile--wide":""}">
      ${l.image?`<img sizes="${R.card}" src="${e(D(r,l.image))}" alt="" width="800" height="600" loading="lazy">`:""}
      <div class="pkg-in">
        <p class="pkg-top">${l.days?`<span class="cams">${h("clock",15)} ${e(o.days.replace("{n}",l.days))}</span>`:"<span></span>"}${t(l.badge)?`<span class="tag">${e(t(l.badge))}</span>`:""}</p>
        <h3>${e(t(l.name))}</h3>
        ${S(t(l.includes)).length?`<ul class="ticks">${S(t(l.includes)).map(p=>`<li>${h("check",14)} ${e(p)}</li>`).join("")}</ul>`:""}
        <dl class="vars">${l.variants.map(p=>`<div><dt>${e(t(p.label))}</dt><dd>${e(i(p.price))}</dd></div>`).join("")}</dl>
        <a class="btn btn--line btn--sm" href="#brief" data-pick-pkg="${e(t(l.name))}">${e(o.pick)}</a>
      </div>
    </li>`).join("")}</ul>
  </div>
</section>`}function xe({site:a,t:n,L:t,est:r,money:i}){if(!r.items.length)return"";let o=n.est;return`<section class="section" id="estimate" aria-labelledby="est-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="est-title" class="h2">${e(o.title)}</h2><p class="lead">${e(t(a.estText)||o.text)}</p></div>
    <div class="bento bento--calc">
      <form class="tile tile--form" data-est-form novalidate>
        <fieldset><legend>${e(o.items)}</legend>
          <ul class="qty-list">${r.items.map((l,c)=>`<li>
            <span class="q-name"><b>${e(l.n)}</b><small>${e(i(l.p))} / ${e(l.u)}</small></span>
            <span class="stepper"><button type="button" data-step="-1" aria-label="\u2212">${h("minus",16)}</button><input name="q-${e(l.id)}" data-item="${e(l.id)}" type="number" min="0" max="${l.max}" value="${c?0:1}" inputmode="numeric" aria-label="${e(l.n)}"><button type="button" data-step="1" aria-label="+">${h("plus",16)}</button></span>
          </li>`).join("")}</ul>
        </fieldset>
        <div class="grid3">
          <label><span>${e(o.revisions)}</span><input name="rev" type="number" min="0" max="8" value="${r.rev.inc}" inputmode="numeric"><small class="muted">${e(o.revIncl.replace("{n}",r.rev.inc))}</small></label>
        </div>
        ${r.speeds.length?`<fieldset><legend>${e(o.speed)}</legend><div class="chips">${r.speeds.map((l,c)=>`<label class="chip"><input type="radio" name="speed" value="${e(l.id)}"${c?"":" checked"}><span>${e(l.n)}${l.pct?` \xB7 +${l.pct}%`:""}</span></label>`).join("")}</div></fieldset>`:""}
      </form>
      <div class="tile tile--result" aria-live="polite" data-result data-l='${e(JSON.stringify({rev:o.revLine,speed:o.speedLine,days:n.hero.days}))}'>
        <p class="tile-h">${h("doc",18)} ${e(o.result)}</p>
        <p class="r-empty" data-r-empty>${e(o.empty)}</p>
        <dl class="lines" data-r-lines></dl>
        <p class="sum"><span>${e(o.total)}</span><b data-r-total>\u2014</b></p>
        <p class="dep"><span>${e(o.deposit.replace("{n}",r.deposit))}</span><b data-r-dep>\u2014</b></p>
        <dl class="when">
          <div><dt>${e(o.start)}</dt><dd data-r-start>\u2014</dd></div>
          <div><dt>${e(o.delivery)}</dt><dd data-r-end>\u2014</dd></div>
        </dl>
        <p class="small">${e(t(a.estNote)||o.note)}</p>
        <a class="btn btn--accent btn--full" href="#brief" data-use-est>${h("chat",18)} ${e(o.use)}</a>
      </div>
    </div>
  </div>
</section>`}function Me({site:a,t:n,L:t}){var i;let r=((i=a.steps)!=null?i:[]).filter(o=>t(o==null?void 0:o.title));return r.length?`<section class="section section--ink" id="process" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.steps.kicker)}</p><h2 id="st-title" class="h2">${e(n.steps.title)}</h2></div>
    <ol class="bento bento--steps">${r.map((o,l)=>{var c;return`<li class="tile tile--step"><span class="n">${String(l+1).padStart(2,"0")}</span>${h((c=o.icon)!=null?c:"check",24)}<b>${e(t(o.title))}</b><p>${e(t(o.text))}</p></li>`}).join("")}</ol>
  </div>
</section>`:""}function we({site:a,t:n,L:t,url:r}){var l;let i=((l=a.promises)!=null?l:[]).filter(c=>t(c==null?void 0:c.title)),o=S(t(a.files));return!i.length&&!o.length?"":`<section class="section" id="promise" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(n.promises.title)}</h2></div>
    <div class="bento bento--promise">
      ${i.map(c=>{var p;return`<div class="tile tile--promise">${h((p=c.icon)!=null?p:"shield",26)}<b>${e(t(c.title))}</b><p class="muted">${e(t(c.text))}</p></div>`}).join("")}
      ${o.length?`<div class="tile tile--law">
        ${a.filesImage?`<img sizes="${R.card}" src="${e(D(r,a.filesImage))}" alt="" width="800" height="800" loading="lazy">`:""}
        <div><p class="tile-h">${h("box",18)} ${e(n.promises.files)}</p><ul class="ticks">${o.map(c=>`<li>${h("check",14)} ${e(c)}</li>`).join("")}</ul></div>
      </div>`:""}
    </div>
  </div>
</section>`}function De({site:a,t:n,L:t,lang:r}){let i=Z(a,n,r,"btn btn--line"),o=X(a);return a.showReviews===!1||!o.length&&!i?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    ${ee(o,r,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(c,p)=>`<span class="${p<l.rating?"on":""}">${h("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(l.text))}</blockquote>
      <figcaption>${e(l.name)}${t(l.bought)?`<small>${e(t(l.bought))}</small>`:""}${Q(l,r)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function Se({site:a,t:n,L:t}){var i;let r=((i=a.faq)!=null?i:[]).filter(o=>t(o==null?void 0:o.q));return r.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${r.map((o,l)=>`<details${l===0?" open":""}><summary>${e(t(o.q))}</summary><p>${e(t(o.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function ze(a){var x,M;let{site:n,t,L:r,channels:i,gform:o,market:l,est:c,items:p}=a,s=t.brief,f=(x=n.contact)!=null?x:{},v=d=>d.length===7?t.visit.everyDay:U(d,t.days),y=t.orderText.replace(/\{\w+\}/g,"\u2026"),k=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",u=d=>i.map(($,z)=>{var w;return`<button type="submit" class="btn ${d!=null?d:z?"btn--line":"btn--accent"} btn--lg" data-channel="${e($)}" data-href="${e(q($,f,y))}">${h($,18)} ${e($==="phone"?s.call:s.send.replace("{channel}",(w=t.via[$])!=null?w:$))}</button>`}).join(""),m=p.length?p.map(d=>r(d.name)):c.items.map(d=>d.n),b=S(r(n.budgets));return`<section class="section section--soft" id="brief" aria-labelledby="br-title">
  <div class="wrap bento bento--survey">
    <form class="tile tile--order" data-brief${k} data-text="${e(t.orderText)}" data-market="${e(`${l.id.toUpperCase()} \xB7 ${l.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="kicker">${e(s.kicker)}</p>
        <h2 id="br-title" class="h2">${e(s.title)}</h2>
        <p class="muted">${e(s.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(s.est)}</span><b data-cfg-text></b></p>
        <input type="hidden" name="cfg" data-cfg-input>
        <div class="fields">
          <label><span>${e(s.service)}</span><select name="kind">${m.map(d=>`<option>${e(d)}</option>`).join("")}<option>${e(s.other)}</option></select></label>
          ${b.length?`<label><span>${e(s.budget)}</span><select name="budget"><option value="">${e(s.budgetAsk)}</option>${b.map(d=>`<option>${e(d)}</option>`).join("")}</select></label>`:""}
          <label><span>${e(s.deadline)}</span><input name="deadline" type="date" data-date></label>
          <label><span>${e(s.company)}</span><input name="company" maxlength="80" autocomplete="organization"></label>
          <label><span>${e(s.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(s.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
          <label class="wide"><span>${e(s.links)}</span><input name="links" maxlength="300" placeholder="${e(s.linksHint)}"></label>
          <label class="wide"><span>${e(s.note)}</span><textarea name="note" rows="4" maxlength="1200" placeholder="${e(s.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(s.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-order-submit>${h("check",18)} ${e(s.submit)}</button>
        <noscript><p>${i.map(d=>{var $;return`<a href="${e(q(d,f,y))}" ${F(d)}>${e(($=t.via[d])!=null?$:d)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${o?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${h(o?"check":"arrow",22)} ${e(o?s.done:s.stepTitle)}</p>
        <p>${e(o?s.doneText:s.stepText)}</p>
        <div class="buy">${u(o?"btn--line":void 0)}</div>
        ${o?"":`<button type="button" class="link back" data-edit>${e(s.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <div class="tile tile--visit">
      <h3>${e(t.visit.title)}</h3>
      ${J(n,t)}
      ${((M=n.hours)!=null?M:[]).length?`<table class="hours"><tbody>${n.hours.map(d=>`<tr><th scope="row">${e(v(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${r(f.address)?`<p class="addr">${h("pin",18)} ${e(r(f.address))}</p>`:""}
      ${r(n.remote)?`<p class="addr">${h("globe",18)} ${e(r(n.remote))}</p>`:""}
      <div class="actions">${i.map(d=>{var $;return`<a class="btn btn--line btn--sm" href="${e(q(d,f))}" ${F(d)}>${h(d,16)} ${e(($=t.via[d])!=null?$:d)}</a>`}).join("")}</div>
    </div>
  </div>
</section>`}function Ne({site:a,t:n,L:t,market:r}){var l,c;let i=(l=a.contact)!=null?l:{},o=Object.entries((c=a.social)!=null?c:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(t(a.tagline))}</p></div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${i.phone?`<li><a href="tel:${N(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${t(i.address)?`<li>${e(t(i.address))}</li>`:""}</ul></div>
    ${o.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${o.map(([p,s])=>`<li><a href="${e(s)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p==="linkedin"?"LinkedIn":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${te(a,n,r.lang)}</div>
</footer>`}function Pe({site:a,market:n,L:t,abs:r,items:i}){var l,c;let o=(l=a.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"ProfessionalService",name:a.name,url:r(`${n.id}/`),...a.heroImage?{image:r(T(a.heroImage))}:{},description:t(a.intro),...o.phone?{telephone:o.phone}:{},email:o.email,address:{"@type":"PostalAddress",streetAddress:t(o.address)},currenciesAccepted:n.currency,openingHoursSpecification:W((c=a.hours)!=null?c:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:i.flatMap(p=>p.variants.map(s=>({"@type":"Offer",name:`${t(p.name)} \xB7 ${t(s.label)}`,price:s.price,priceCurrency:n.currency,itemOffered:{"@type":"Service",name:t(p.name)}})))}}}var je=({site:a,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(t=>n(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:n(t.q),acceptedAnswer:{"@type":"Answer",text:n(t.a)}}))});export{He as renderSite};
