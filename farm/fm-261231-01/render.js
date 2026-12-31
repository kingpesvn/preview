var ge={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,n=>ge[n]);function W(a,n,t="vi"){var i,l,r;return a==null?"":typeof a!="object"?String(a):(r=(l=(i=a[n])!=null?i:a[t])!=null?l:Object.values(a)[0])!=null?r:""}var fe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},P=a=>{var n;return(n=fe[a])!=null?n:"en-US"};function ve(a,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(a)-.01);let t=Number(n)||1;return Math.max(t,Math.round(a/t)*t)}function R(a,n){var i,l;if(n.default)return a.basePrice;let t=(l=(i=a.prices)==null?void 0:i[n.id])!=null?l:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:ve(a.basePrice*n.rate,n.rounding)}var be=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function J(a,n){let t={style:"currency",currency:n.currency};return be.has(n.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(P(n.lang),t).format(a)}function Z(a="/"){let n=a.endsWith("/")?a:`${a}/`;return(t="")=>n+String(t).replace(/^\//,"")}var G=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,j=(a,n)=>{let t=G(n);return t==null?n:a(t)},C=(a="")=>String(a).replace(/\D/g,"");function O(a,n,t=""){switch(a){case"phone":return`tel:${C(n.phone)}`;case"zalo":return`https://zalo.me/${C(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${C(n.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var _=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,ye=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Y(a){if(!a||typeof a!="string")return null;let n;try{n=new URL(a.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let t=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let i={};for(let[l,r]of n.searchParams){if(!/^entry\.\d+$/.test(l))continue;let s=r.trim().replace(/^\{|\}$/g,"").toLowerCase();ye.includes(s)&&(i[s]=l)}return Object.keys(i).length?i.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:i}:{error:"no-phone"}:{error:"no-fields"}}var K={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var $e={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(a,n=20,t="")=>{var i;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(i=$e[a])!=null?i:""}</svg>`},H=[1,2,3,4,5,6,0],ke=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function Q(a,n){let t=a.map(l=>H.indexOf(l)).sort((l,r)=>l-r);return t.every((l,r)=>r===0||l===t[r-1]+1)&&t.length>2?`${n[H[t[0]]]} \u2013 ${n[H[t.at(-1)]]}`:t.map(l=>n[H[l]]).join(", ")}var ee=a=>a.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(t=>ke[t]),opens:n.open,closes:n.close}));function ae(a){var t,i;return(i=(t=new Intl.NumberFormat(P(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(l=>l.type==="currency"))==null?void 0:t.value)!=null?i:a.currency}var U=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',te=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,ne=(a,n)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((t=a.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},X={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},xe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Me=a=>{var n;try{let t=new URL(String((n=a.googleReview)!=null?n:"").trim());return t.protocol==="https:"&&xe.test(t.hostname)?t.href:""}catch{return""}},oe=(a,n,t,i="btn btn--line")=>{var s;let l=Me(a);if(!l)return"";let r=typeof n.reviews=="object"&&((s=n.reviews)==null?void 0:s.google)||X[t]||X.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${i}" href="${e(l)}" target="_blank" rel="noopener">${g("star",16)} ${e(r)}</a></p>`},I={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},se=a=>{var n;return((n=a.reviews)!=null?n:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ie(a,n){var r,s,o;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((r=a==null?void 0:a.date)!=null?r:"").trim());if(!t)return"";let i=new Date(Date.UTC(+t[1],+t[2]-1,+((s=t[3])!=null?s:1)));if(Number.isNaN(i.getTime()))return"";let l=new Intl.DateTimeFormat((o=re[n])!=null?o:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(i);return`<time class="rv-date" datetime="${e(a.date)}">${e(l)}</time>`}function we(a,n){var s,o;let t=a.filter(d=>d.rating>=1&&d.rating<=5);if(t.length<2)return"";let i=t.reduce((d,p)=>d+Number(p.rating),0)/t.length,l=(s=I[n])!=null?s:I.en,r=new Intl.NumberFormat((o=re[n])!=null?o:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(i);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${r}</strong><span>\xB7</span><span>${e(l.count.replace("{n}",String(a.length)))}</span></p>`}function le(a,n,t,i){var s;if(!a.length)return"";let l=(s=I[n])!=null?s:I.en,r=o=>`<button type="button" class="rv-btn" data-rv-${o} aria-label="${e(o==="prev"?l.prev:l.next)}">${g("arrow",18,o==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${we(a,n)}<div class="rv" data-rv data-rv-more="${e(l.more)}" data-rv-less="${e(l.less)}">
      <div class="${t} rv-track" tabindex="0">${a.map(i).join("")}</div>
      <div class="rv-nav" hidden>${r("prev")}${r("next")}</div>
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
upd()}})()<\/script>`;var ce=(a,n,t)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function de({site:a,markets:n,url:t,abs:i}){var s;let l=(s=n.find(o=>o.default))!=null?s:n[0],r=n.map(o=>({id:o.id,lang:o.lang,country:o.country}));return`<!doctype html>
<html lang="${e(l.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${i(`${l.id}/`)}">
${n.map(o=>`<link rel="alternate" hreflang="${e(o.lang)}-${e(o.country)}" href="${i(`${o.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(r)}, root = ${JSON.stringify(t(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(o=>`<a href="${t(`${o.id}/`)}">${e(o.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Se="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Source+Sans+3:wght@400;500;600;700&display=swap",ze=4.5359,Ne=2.20462,he=a=>{var n;return(n=a.weight)!=null?n:a.country==="US"?"lb":"kg"},ue={lb:.5,kg:.25,g:100},pe=6;function Pe(a,n){var l;let t=he(n),i=t==="g"?1/ze:t==="kg"?Ne:1;return((l=a.products)!=null?l:[]).map(r=>{var s;return{...r,each:r.per==="each",variants:((s=r.variants)!=null?s:[]).map(o=>{var d,p;return{...o,price:R(i!==1&&r.per!=="each"&&((p=(d=o.prices)==null?void 0:d[n.id])==null?void 0:p.mode)!=="manual"?{...o,basePrice:o.basePrice*i}:o,n)}}).filter(o=>o.price!=null)}}).filter(r=>r.variants.length).map(r=>{var s;return{...r,from:Math.min(...r.variants.map(o=>o.price)),cook:((s=r.cook)!=null?s:[]).filter(Boolean)}})}var je=a=>String(a!=null?a:"").split(`
`).map(n=>n.trim()).filter(Boolean);function ia({site:a,catalog:n,i18n:t,template:i,basePath:l="/",siteUrl:r=a.domain}){var u,v,k,x,D,S,M,w;let s=Z(l),o=y=>new URL(s(y),r).href,d=n.markets,p=Y(a.orderForm),m=p&&!p.error?p:null,c=[];for(let y of d){let h=y.lang,$=(v=(u=t[h])!=null?u:t.en)!=null?v:t.vi,z=b=>W(b,h,"en"),B=Pe(n,y),V=(x=(k=a.orderChannels)==null?void 0:k[y.id])!=null?x:["phone"],A=b=>Number.isInteger(b)?new Intl.NumberFormat(P(h),{style:"currency",currency:y.currency,maximumFractionDigits:0}).format(b):J(b,y),T=b=>{var E;return b&&(E=R({basePrice:b},y))!=null?E:0},N=(D=a.order)!=null?D:{},q=he(y),F={delivery:((S=N.delivery)!=null?S:[]).filter(b=>b==null?void 0:b.id).map(b=>{var E;return{id:b.id,n:z(b.name),p:Number(b.basePrice)&&(E=R(b,y))!=null?E:0,lead:Number(b.lead)||0,free:T(b.freeOver)}}),min:T(N.minOrder),cutoff:/^\d{1,2}:\d{2}$/.test((M=N.cutoff)!=null?M:"")?N.cutoff:"",closed:((w=N.closedDays)!=null?w:[]).map(Number)},me={site:a,catalog:n,market:y,markets:d,lang:h,t:$,L:z,url:s,abs:o,channels:V,money:A,conv:T,items:B,template:i,gform:m,ord:F,weight:q,per:b=>b.each?`/ ${z(b.unit)||$.catch.each}`:q==="lb"?$.catch.perLb:q==="kg"?$.catch.perKg:$.catch.per100};c.push({path:`${y.id}/index.html`,html:Te(me)})}return c.push({path:"index.html",html:de({site:a,markets:d,url:s,abs:o})}),c}function Te(a){var h,$,z,B,V,A,T,N,q;let{site:n,market:t,markets:i,lang:l,t:r,L:s,url:o,abs:d,channels:p,ord:m,items:c,weight:u}=a,v=`${n.name} \xB7 ${s(n.tagline)}`,k=(h=n.theme)!=null?h:{},x=["primary","ink","bg","surface","soft","accent"].filter(f=>k[f]).map(f=>`--${f}:${k[f]}`).join(";"),D=($=i.find(f=>f.default))!=null?$:i[0],S=i.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:o(`${f.id}/`)})),M=(z=n.contact)!=null?z:{},w=n.heroImage,y=c.map(f=>({id:f.id,n:s(f.name),e:f.each?1:0,u:f.each?s(f.unit)||r.catch.each:"",v:f.variants.map(F=>{var L;return[(L=s(F.label))!=null?L:"",F.price]})}));return`<!doctype html>
<html lang="${e(l)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(s(n.intro))}">
<link rel="canonical" href="${d(`${t.id}/`)}">
${i.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${d(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${D.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(s(n.intro))}">
<meta property="og:url" content="${d(`${t.id}/`)}">
${w?`<meta property="og:image" content="${e(d(G(w)))}">`:""}
<meta property="og:site_name" content="${e(n.name)}">
<meta name="theme-color" content="${e((B=k.bg)!=null?B:"#F6F0E6")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Se}">
<link rel="stylesheet" href="${o("assets/style.css")}">
<style>:root{${x}}</style>
${_(_e(a))}${((V=n.faq)!=null?V:[]).length?_(Ke(a)):""}
<script src="${o("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(S))}' data-copied="${e(r.copied)}" data-wa="${e(C((A=M.whatsapp)!=null?A:""))}" data-email="${e((T=M.email)!=null?T:"")}" data-tz="${e((N=n.timezone)!=null?N:"America/New_York")}" data-currency="${e(t.currency)}" data-lang="${e(l)}" data-locale="${e(P(l))}" data-weight="${e(u)}" data-units='${e(JSON.stringify(r.units))}' data-order='${e(JSON.stringify(m))}'>
<script type="application/json" id="fl-data">${JSON.stringify(y).replace(/</g,"\\u003c")}<\/script>
<a class="skip" href="#main">${e(r.skip)}</a>
${te(r)}
${s(n.announcement)?`<p class="announce">${e(s(n.announcement))}</p>`:""}
${qe(a)}
<main id="main">
${[Ce,Ee,Re,Oe,Be,Ve,Fe,Ge,He,Ie,Ue,Ae,Le].map(f=>f(a)).join(`
`)}
</main>
${We(a)}
<nav class="dock" aria-label="${e(r.nav.book)}">
  <a href="${e(O(p[0],M))}" ${U(p[0])}>${g(p[0],20)}<span>${e((q=r.via[p[0]])!=null?q:p[0])}</span></a>
  <a class="primary" href="#order">${g("bag",20)}<span>${e(r.nav.book)}</span></a>
</nav>
</body>
</html>
`}function qe({site:a,market:n,markets:t,t:i,url:l}){var s,o;let r=[["#halal",i.nav.halal],["#catch",i.nav.catch],["#feast",i.nav.feast],["#order",i.nav.order],...((o=(s=a.qurbani)==null?void 0:s.options)!=null?o:[]).length?[["#qurbani",i.nav.qurbani]]:[],["#visit",i.nav.contact]];return`<header class="header" data-header>
  <div class="wrap bar">
    <a class="brand" href="${l(`${n.id}/`)}">
      ${a.logo?`<img src="${e(j(l,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${g("leaf",18)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${r.map(([d,p])=>`<a href="${d}">${e(p)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(i.market.label)}">${g("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(ae(n))}</span></span></summary>
        <ul>${t.map(d=>`<li><a href="${l(`${d.id}/`)}" hreflang="${e(d.lang)}"${d.id===n.id?' aria-current="true"':""}>${e(d.country)} \xB7 ${e(d.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#order">${e(i.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(i.nav.openMenu)}">${g("menu",22)}</summary>
        <nav aria-label="Menu">${r.map(([d,p])=>`<a href="${d}">${e(p)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Ce({site:a,t:n,L:t,url:i,items:l,money:r,per:s,lang:o}){var D,S,M,w,y;let d=a.heroImage,p=((D=a.heroSide)!=null?D:[]).filter(Boolean).slice(0,2),m=((S=a.stats)!=null?S:[]).filter(h=>t(h==null?void 0:h.value)),c=(M=a.board)!=null?M:{},u=((w=c.items)!=null?w:[]).map(h=>l.find($=>$.id===h)).filter(Boolean),v=c.date==="auto",k=v||/^\d{4}-\d{2}-\d{2}$/.test((y=c.date)!=null?y:""),x=k&&!v?new Intl.DateTimeFormat(P(o),{timeZone:"UTC",weekday:"long",month:"long",day:"numeric"}).format(new Date(`${c.date}T00:00:00Z`)):"";return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${t(a.heroKicker)?`<p class="kicker">${e(t(a.heroKicker))}</p>`:""}
      <h1>${e(t(a.tagline))}</h1>
      <p class="lead">${e(t(a.intro))}</p>
      <div class="actions"><a class="btn btn--accent btn--lg" href="#order">${g("bag",18)} ${e(n.hero.order)}</a><a class="btn btn--ghost btn--lg" href="#feast">${g("users",18)} ${e(n.hero.feast)}</a></div>
      ${u.length&&k?`<aside class="board" data-board="${e(c.date)}" aria-labelledby="board-title">
        <p class="board-k" id="board-title">${g("flame",16)} ${e(n.board.title)} <span data-board-date>${e(x)}</span></p>
        <ul>${u.map(h=>`<li><a href="#fl-${e(h.id)}">${e(t(h.name))}</a><span>${e(r(h.from))} <small>${e(s(h))}</small></span></li>`).join("")}</ul>
        ${t(c.note)?`<p class="board-n">${e(t(c.note))}</p>`:""}
      </aside>`:""}
    </div>
    ${d?`<div class="mosaic${p.length?"":" is-solo"}">
      <img class="m-main" src="${e(j(i,d))}" alt="" width="1600" height="1000" fetchpriority="high">
      ${p.map(h=>`<img src="${e(j(i,h))}" alt="" width="800" height="600" loading="lazy">`).join("")}
    </div>`:""}
  </div>
  ${m.length?`<div class="wrap"><ul class="stats">${m.slice(0,4).map(h=>`<li><b>${e(t(h.value))}</b><span>${e(t(h.label))}</span></li>`).join("")}</ul></div>`:""}
</section>`}function Ee({site:a,t:n,L:t}){var s,o;let i=(s=a.halal)!=null?s:{},l=((o=i.points)!=null?o:[]).filter(d=>t(d==null?void 0:d.title));if(!l.length&&!t(i.certifier))return"";let r=n.halal;return`<section class="section section--rule" id="halal" aria-labelledby="halal-title">
  <div class="wrap halal">
    <div class="sec-head"><p class="kicker">${e(r.kicker)}</p><h2 id="halal-title" class="h2">${e(r.title)}</h2><p class="lead">${e(t(i.text)||r.text)}</p>
      ${t(i.certifier)?`<p class="cert">${g("shield",18)} <span>${e(r.cert)}</span> <b>${e(t(i.certifier))}</b>${i.certUrl?` \xB7 <a href="${e(i.certUrl)}" target="_blank" rel="noopener">${e(r.view)}</a>`:""}</p>`:""}
    </div>
    <ol class="promise">${l.map(d=>{var p;return`<li>${g((p=d.icon)!=null?p:"check",22)}<h3>${e(t(d.title))}</h3><p class="muted">${e(t(d.text))}</p></li>`}).join("")}</ol>
  </div>
</section>`}function Re({items:a,catalog:n,t,L:i,url:l,money:r,per:s}){var m;if(!a.length)return"";let o=t.catch,d=((m=n.categories)!=null?m:[]).filter(c=>a.some(u=>u.category===c.id)),p=["grill","stew","roast","fry"].filter(c=>a.some(u=>u.cook.includes(c)));return`<section class="section" id="catch" aria-labelledby="fl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="fl-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="chips" role="group" aria-label="${e(o.kicker)}" data-chips>
      <button type="button" class="chip" aria-pressed="true" data-f="">${e(o.all)}</button>
      ${d.map(c=>`<button type="button" class="chip" aria-pressed="false" data-f="cat:${e(c.id)}">${e(i(c.name))}</button>`).join("")}
      ${p.length?`<span class="chips-sep" aria-hidden="true"></span>${p.map(c=>`<button type="button" class="chip chip--cook" aria-pressed="false" data-f="cook:${c}">${e(o.cook[c])}</button>`).join("")}`:""}
    </div>
    <ul class="loans flowers" data-cards>${a.map(c=>{var u;return`<li class="loan" id="fl-${e(c.id)}" data-fl="${e(c.id)}" data-cat="${e((u=c.category)!=null?u:"")}" data-cook="${e(c.cook.join(" "))}">
      ${c.image?`<div class="loan-img"><img sizes="${K.card}" src="${e(j(l,c.image))}" alt="${e(i(c.name))}" width="800" height="600" loading="lazy">${i(c.badge)?`<span class="badge">${e(i(c.badge))}</span>`:""}</div>`:""}
      <div class="loan-body">
        <h3>${e(i(c.name))}</h3>
        ${i(c.description)?`<p class="muted">${e(i(c.description))}</p>`:""}
        <p class="tags">${c.zabiha?`<span class="tag tag--hi">${e(o.zabiha)}</span>`:""}${c.grassFed?`<span class="tag">${e(o.grassFed)}</span>`:""}${c.cook.map(v=>`<span class="tag tag--cook">${e(o.cook[v])}</span>`).join("")}</p>
        <dl class="terms">
          ${i(c.origin)?`<div><dt>${e(o.origin)}</dt><dd>${e(i(c.origin))}</dd></div>`:""}
          ${c.keeps?`<div><dt>${e(o.keeps)}</dt><dd>${e(c.keeps===1&&o.day?o.day:o.days.replace("{n}",c.keeps))}</dd></div>`:""}
          ${c.variants.map(v=>`<div><dt>${e(i(v.label)||o.price)}</dt><dd>${e(r(v.price))} <small>${e(s(c))}</small></dd></div>`).join("")}
        </dl>
        <button type="button" class="link" data-add-fl="${e(c.id)}">${g("plus",16)} ${e(o.add)}</button>
      </div>
    </li>`}).join("")}</ul>
    <p class="muted empty" data-cards-empty hidden>${e(o.none)}</p>
  </div>
</section>`}function Oe({site:a,items:n,t,L:i,weight:l}){var p,m,c;let r=n.filter(u=>!u.each);if(!r.length)return"";let s=(p=a.feast)!=null?p:{},o={light:170,normal:225,big:300,...(m=s.grams)!=null?m:{}},d=t.feast;return`<section class="section section--tint" id="feast" aria-labelledby="feast-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(d.kicker)}</p><h2 id="feast-title" class="h2">${e(d.title)}</h2><p class="lead">${e(d.text)}</p></div>
    <div class="calc" data-feast data-g='${e(JSON.stringify(o))}' data-bone="${e(Number(s.bone)||1.4)}" data-step="${ue[l]}">
      <form class="calc-in" onsubmit="return false">
        <div class="row2">
          <label class="field"><span>${e(d.guests)}</span><input name="guests" type="number" min="1" max="500" value="${e((c=s.guests)!=null?c:20)}" inputmode="numeric"></label>
          <label class="field"><span>${e(d.kids)}</span><input name="kids" type="number" min="0" max="500" value="0" inputmode="numeric"></label>
        </div>
        <fieldset class="seg"><legend>${e(d.appetite)}</legend>${["light","normal","big"].map(u=>`<label><input type="radio" name="app" value="${u}"${u==="normal"?" checked":""}><span>${e(d[u])}</span></label>`).join("")}</fieldset>
        <label class="field"><span>${e(d.cut)}</span><select name="cut">${r.map(u=>`<option value="${e(u.id)}" data-bone="${u.bone?1:0}">${e(i(u.name))}</option>`).join("")}</select></label>
        <p class="small muted" data-f-bone hidden>${g("alert",14)} ${e(d.bone)}</p>
      </form>
      <div class="calc-out" aria-live="polite" data-f-out data-l='${e(JSON.stringify({per:d.perPerson}))}'>
        <p class="out-k">${e(d.result)}</p>
        <p class="out-big" data-f-total>\u2014</p>
        <p class="small" data-f-per></p>
        <p class="hint small">${e(d.note)}</p>
        <button type="button" class="btn btn--accent btn--lg btn--full" data-f-add>${g("plus",18)} ${e(d.add)}</button>
      </div>
    </div>
  </div>
</section>`}function Be({items:a,t:n,L:t,money:i,ord:l,weight:r,per:s}){if(!a.length)return"";let o=n.order,d=ue[r],p={lb:60,kg:30,g:2e4}[r],m=l.cutoff?o.cutoff.replace("{time}",l.cutoff):"";return`<section class="section" id="order" aria-labelledby="order-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="order-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="calc" data-order-calc>
      <form class="calc-in" onsubmit="return false">
        <ul class="ol">${a.map(c=>`<li class="ol-row" data-row="${e(c.id)}">
          <span class="ol-n"><b>${e(t(c.name))}</b><small>${e(s(c))}</small></span>
          ${c.variants.length>1?`<select name="v-${e(c.id)}" aria-label="${e(o.cut)}">${c.variants.map((u,v)=>`<option value="${v}">${e(t(u.label))} \xB7 ${e(i(u.price))}</option>`).join("")}</select>`:`<span class="ol-p">${e(i(c.variants[0].price))}</span>`}
          <span class="qty"><button type="button" data-d="-1" aria-label="\u2212">\u2212</button><input name="q-${e(c.id)}" type="number" min="0" max="${c.each?99:p}" step="${c.each?1:d}" value="0" inputmode="decimal" aria-label="${e(t(c.name))} \xB7 ${e(c.each?t(c.unit)||n.catch.each:n.units[r])}"><button type="button" data-d="1" aria-label="+">+</button><i>${e(c.each?t(c.unit)||n.catch.each:n.units[r])}</i></span>
        </li>`).join("")}</ul>
        <div class="row2">
          <label class="field"><span>${e(o.date)}</span><input name="date" type="date" data-o-date></label>
          ${l.delivery.length?`<label class="field"><span>${e(o.how)}</span><select name="how" data-o-how>${l.delivery.map(c=>`<option value="${e(c.id)}">${e(c.n)}${c.p?` \xB7 ${e(i(c.p))}`:""}</option>`).join("")}</select></label>`:""}
        </div>
        ${m?`<p class="tiers"><span class="on">${g("clock",14)} ${e(m)}</span>${l.delivery.filter(c=>c.free).map(c=>`<span>${e(o.freeOver.replace("{how}",c.n).replace("{price}",i(c.free)))}</span>`).join("")}</p>`:""}
      </form>
      <div class="calc-out" aria-live="polite" data-o-out data-l='${e(JSON.stringify({free:o.free,min:o.minWarn.replace("{price}",i(l.min)),empty:o.empty,closed:o.closed}))}'>
        <p class="out-k">${e(o.total)}</p>
        <p class="out-big" data-o-total>\u2014</p>
        <dl class="out">
          <div><dt>${e(o.weight)}</dt><dd data-o-bunches>\u2014</dd></div>
          <div><dt>${e(o.subtotal)}</dt><dd data-o-sub>\u2014</dd></div>
          <div data-o-ship-row hidden><dt>${e(o.ship)}</dt><dd data-o-ship></dd></div>
        </dl>
        <p class="warn" data-o-warn hidden></p>
        <p class="hint small">${g("scale",14)} ${e(o.note)}</p>
        <a class="btn btn--accent btn--lg btn--full" href="#book" data-use-order>${g("bag",18)} ${e(o.use)}</a>
      </div>
    </div>
  </div>
</section>`}function Ve({site:a,t:n,L:t,url:i,money:l,lang:r,market:s}){var S,M,w,y;let o=(S=a.qurbani)!=null?S:{},d=((M=o.options)!=null?M:[]).filter(h=>h==null?void 0:h.id).map(h=>({...h,price:R(h,s)})).filter(h=>h.price!=null);if(!d.length||!/^\d{4}-\d{2}-\d{2}$/.test((w=o.eid)!=null?w:""))return"";let p=n.qurbani,m=Number(o.closeDays)||0,c=Math.min(100,Math.max(0,Number(o.deposit)||0)),u=Math.min(4,Math.max(1,Number(o.days)||3)),v=((y=o.cuts)!=null?y:[]).map(t).filter(Boolean),k=h=>new Intl.DateTimeFormat(P(r),{timeZone:"UTC",weekday:"short",month:"long",day:"numeric"}).format(new Date(`${h}T00:00:00Z`)),x=(h,$)=>{let z=new Date(`${h}T00:00:00Z`);return z.setUTCDate(z.getUTCDate()+$),z.toISOString().slice(0,10)},D=x(o.eid,-m);return`<section class="section section--tint" id="qurbani" aria-labelledby="q-title">
  <div class="wrap q-grid">
    <div class="q-copy">
      <div class="sec-head"><p class="kicker">${e(p.kicker)}</p><h2 id="q-title" class="h2">${e(p.title)}</h2><p class="lead">${e(t(o.text)||p.text)}</p></div>
      ${o.image?`<img class="q-img" src="${e(j(i,o.image))}" alt="" width="800" height="600" loading="lazy">`:""}
      <p class="q-dates"><span>${g("calendar",16)} ${e(p.eid)}: <b>${e(k(o.eid))}</b></span><span>${g("clock",16)} ${e(p.last.replace("{date}",k(D)))}</span></p>
    </div>
    <div class="calc calc--q" data-q data-eid="${e(o.eid)}" data-last="${e(D)}" data-dep="${c}" data-opts='${e(JSON.stringify(d.map(h=>({id:h.id,n:t(h.name),p:h.price}))))}' data-l='${e(JSON.stringify({left:p.left,today:p.today,closed:p.closed,thirds:p.thirds}))}'>
      <p class="q-count" data-q-count></p>
      <form class="calc-in" onsubmit="return false" data-q-form>
        <fieldset class="q-opts"><legend>${e(p.animal)}</legend>${d.map((h,$)=>`<label class="q-opt"><input type="radio" name="animal" value="${e(h.id)}"${$?"":" checked"}><span><b>${e(t(h.name))}</b>${t(h.note)?`<small>${e(t(h.note))}</small>`:""}</span><em>${e(l(h.price))}</em></label>`).join("")}</fieldset>
        <div class="row2">
          <label class="field"><span>${e(p.qty)}</span><input name="qn" type="number" min="1" max="20" value="1" inputmode="numeric"></label>
          <label class="field"><span>${e(p.day)}</span><select name="qday">${Array.from({length:u},(h,$)=>`<option value="${x(o.eid,$)}">${e(p.dayN.replace("{n}",$+1))} \xB7 ${e(k(x(o.eid,$)))}</option>`).join("")}</select></label>
        </div>
        ${v.length?`<label class="field"><span>${e(p.cut)}</span><select name="qcut">${v.map(h=>`<option>${e(h)}</option>`).join("")}</select></label>`:""}
        <label class="check"><input type="checkbox" name="thirds"> <span>${e(p.thirds)}</span></label>
      </form>
      <dl class="out" data-q-out>
        <div><dt>${e(p.total)}</dt><dd data-q-total>\u2014</dd></div>
        ${c?`<div class="hi"><dt>${e(p.deposit.replace("{pct}",c))}</dt><dd data-q-dep>\u2014</dd></div><div><dt>${e(p.rest)}</dt><dd data-q-rest>\u2014</dd></div>`:""}
      </dl>
      <p class="hint small">${e(t(o.note)||p.note)}</p>
      <a class="btn btn--accent btn--lg btn--full" href="#book" data-q-use>${g("check",18)} ${e(p.use)}</a>
    </div>
  </div>
</section>`}function Ae({site:a,t:n,L:t,channels:i,gform:l,market:r}){let s=n.book,o=n.orderText.replace(/\{\w+\}/g,"\u2026"),d=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",p=c=>i.map((u,v)=>{var k,x;return`<button type="submit" class="btn ${c!=null?c:v?"btn--ghost":"btn--accent"} btn--lg" data-channel="${e(u)}" data-href="${e(O(u,(k=a.contact)!=null?k:{},o))}">${g(u,18)} ${e(u==="phone"?s.call:s.send.replace("{channel}",(x=n.via[u])!=null?x:u))}</button>`}).join(""),m=je(t(a.bookPoints));return`<section class="section" id="book" aria-labelledby="book-title">
  <div class="wrap reg">
    <div class="reg-copy">
      <p class="kicker">${e(s.kicker)}</p>
      <h2 id="book-title" class="h2">${e(s.title)}</h2>
      <p class="lead">${e(t(a.bookText)||s.text)}</p>
      ${m.length?`<ul class="reg-points">${m.map(c=>`<li>${g("check",16)} ${e(c)}</li>`).join("")}</ul>`:""}
    </div>
    <form class="form" data-book${d} data-text="${e(n.orderText)}" data-market="${e(`${r.id.toUpperCase()} \xB7 ${r.currency}`)}" novalidate>
      <div class="order-fields">
        <div class="calc-sum" data-b-cart hidden><p class="small"><b>${e(s.cart)}</b></p><p class="small" data-b-cart-text></p></div>
        <p class="small muted" data-b-nocart>${e(s.noCart)} <a href="#order">${e(n.order.title)}</a></p>
                <div class="row2">
          <label class="field"><span>${e(s.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(s.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(s.address)}</span><input name="address" maxlength="200" autocomplete="street-address" placeholder="${e(s.addressHint)}"></label>
        <label class="field"><span>${e(s.note)}</span><input name="note" maxlength="300" placeholder="${e(s.noteHint)}"></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(s.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-order-submit>${g("check",18)} ${e(s.submit)}</button>
        <noscript><p>${i.map(c=>{var u,v;return`<a href="${e(O(c,(u=a.contact)!=null?u:{},o))}" ${U(c)}>${e((v=n.via[c])!=null?v:c)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${g(l?"check":"arrow",22)} ${e(l?s.done:s.stepTitle)}</p>
        <p class="muted">${e(l?s.doneText:s.stepText)}</p>
        <div class="buy">${p(l?"btn--ghost":void 0)}</div>
        ${l?"":`<button type="button" class="link" data-edit>${e(s.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Fe({site:a,t:n,L:t}){var l;let i=((l=a.steps)!=null?l:[]).filter(r=>t(r==null?void 0:r.title));return i.length?`<section class="section section--deep" id="steps" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.steps.kicker)}</p><h2 id="steps-title" class="h2">${e(n.steps.title)}</h2></div>
    <ol class="steps">${i.map((r,s)=>`<li><span class="st-n">${String(s+1).padStart(2,"0")}</span><h3>${e(t(r.title))}</h3>${t(r.time)?`<small>${e(t(r.time))}</small>`:""}<p>${e(t(r.text))}</p></li>`).join("")}</ol>
  </div>
</section>`:""}function Ge({site:a,t:n,L:t}){var l;let i=((l=a.care)!=null?l:[]).filter(r=>t(r==null?void 0:r.title));return i.length?`<section class="section" id="care" aria-labelledby="care-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.care.kicker)}</p><h2 id="care-title" class="h2">${e(n.care.title)}</h2></div>
    <ul class="care">${i.map(r=>{var s;return`<li>${g((s=r.icon)!=null?s:"thermo",22)}<h3>${e(t(r.title))}</h3><p class="muted">${e(t(r.text))}</p></li>`}).join("")}</ul>
  </div>
</section>`:""}function He({site:a,t:n,L:t,url:i}){var r;let l=((r=a.homes)!=null?r:[]).filter(s=>s==null?void 0:s.image);return l.length?`<section class="section" id="homes" aria-labelledby="homes-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.homes.kicker)}</p><h2 id="homes-title" class="h2">${e(n.homes.title)}</h2></div>
    <ul class="homes" data-homes>${l.map((s,o)=>{var d;return`<li${o>=pe?' class="is-more"':""}><figure><img sizes="${K.card}" src="${e(j(i,s.image))}" alt="${e((d=t(s.tag))!=null?d:"")}" width="800" height="600" loading="lazy">${t(s.tag)?`<figcaption>${e(t(s.tag))}</figcaption>`:""}</figure></li>`}).join("")}</ul>
    ${l.length>pe?`<div class="more"><button type="button" class="btn btn--ghost" data-homes-more hidden>${e(n.homes.more)}</button></div>`:""}
  </div>
</section>`:""}function Ie({site:a,t:n,L:t,lang:i}){let l=oe(a,n,i,"btn btn--ghost"),r=se(a);return a.showReviews===!1||!r.length&&!l?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    ${le(r,i,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(o,d)=>`<span class="${d<s.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(s.text))}</blockquote>
      <figcaption>${e(s.name)}${t(s.bought)?`<small>${e(t(s.bought))}</small>`:""}${ie(s,i)}</figcaption>
    </figure>`)}${l}
  </div>
</section>`}function Ue({site:a,t:n,L:t}){var l;let i=((l=a.faq)!=null?l:[]).filter(r=>t(r==null?void 0:r.q));return i.length?`<section class="section section--deep" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${i.map((r,s)=>`<details${s===0?" open":""}><summary>${e(t(r.q))}</summary><p>${e(t(r.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Le({site:a,t:n,L:t,channels:i}){var o,d,p;let l=(o=a.contact)!=null?o:{},r=encodeURIComponent((d=l.mapQuery)!=null?d:t(l.address)),s=m=>m.length===7?n.visit.everyDay:Q(m,n.days);return`<section class="section section--deep" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(n.visit.title)}</h2>
      ${ne(a,n)}
      ${((p=a.hours)!=null?p:[]).length?`<table class="hours"><tbody>${a.hours.map(m=>`<tr><th scope="row">${e(s(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${t(l.address)?`<p class="addr">${g("pin",18)} ${e(t(l.address))}</p>`:""}
      <div class="actions">
        <a class="btn btn--ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=${r}" target="_blank" rel="noopener">${e(n.visit.directions)} ${g("arrow",16)}</a>
        ${i.map(m=>{var c;return`<a class="btn btn--ghost" href="${e(O(m,l))}" ${U(m)}>${g(m,18)} ${e((c=n.via[m])!=null?c:m)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${r}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function We({site:a,t:n,L:t,market:i}){var s,o;let l=(s=a.contact)!=null?s:{},r=Object.entries((o=a.social)!=null?o:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(t(a.tagline))}</p>${t(a.license)?`<p class="muted small">${e(t(a.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${l.phone?`<li>${e(n.footer.hotline)}: <a href="tel:${C(l.phone)}">${e(l.phone)}</a></li>`:""}
      ${l.email?`<li><a href="mailto:${e(l.email)}">${e(l.email)}</a></li>`:""}
      ${t(l.address)?`<li>${e(t(l.address))}</li>`:""}</ul></div>
    ${r.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${r.map(([d,p])=>`<li><a href="${e(p)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${t(a.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(t(a.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${ce(a,n,i.lang)}</div>
</footer>`}function _e({site:a,market:n,L:t,abs:i,items:l}){var s,o;let r=(s=a.contact)!=null?s:{};return{"@context":"https://schema.org","@type":"Store",additionalType:"https://schema.org/GroceryStore",name:a.name,url:i(`${n.id}/`),...a.heroImage?{image:i(G(a.heroImage))}:{},description:t(a.intro),telephone:r.phone,email:r.email,address:{"@type":"PostalAddress",streetAddress:t(r.address)},currenciesAccepted:n.currency,openingHoursSpecification:ee((o=a.hours)!=null?o:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:l.flatMap(d=>d.variants.map(p=>({"@type":"Offer",name:`${t(d.name)}${t(p.label)?` \xB7 ${t(p.label)}`:""}`,price:p.price,priceCurrency:n.currency})))}}}var Ke=({site:a,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(t=>n(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:n(t.q),acceptedAnswer:{"@type":"Answer",text:n(t.a)}}))});export{ia as renderSite,he as weightOf};
