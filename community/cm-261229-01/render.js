var ue={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>ue[n]);function U(t,n,a="vi"){var o,i,s;return t==null?"":typeof t!="object"?String(t):(s=(i=(o=t[n])!=null?o:t[a])!=null?i:Object.values(t)[0])!=null?s:""}var me={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},z=t=>{var n;return(n=me[t])!=null?n:"en-US"};function ge(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function C(t,n){var o,i;if(n.default)return t.basePrice;let a=(i=(o=t.prices)==null?void 0:o[n.id])!=null?i:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:ge(t.basePrice*n.rate,n.rounding)}var fe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Z(t,n){let a={style:"currency",currency:n.currency};return fe.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(z(n.lang),a).format(t)}function Y(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var ve=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,N=(t,n)=>{let a=ve(n);return a==null?n:t(a)},T=(t="")=>String(t).replace(/\D/g,"");function F(t,n,a=""){switch(t){case"phone":return`tel:${T(n.phone)}`;case"zalo":return`https://zalo.me/${T(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${T(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var W=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,be=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function X(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let o={};for(let[i,s]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let c=s.trim().replace(/^\{|\}$/g,"").toLowerCase();be.includes(c)&&(o[c]=i)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var H={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ye={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,n=20,a="")=>{var o;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(o=ye[t])!=null?o:""}</svg>`},G=[1,2,3,4,5,6,0],$e=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function _(t,n){let a=t.map(i=>G.indexOf(i)).sort((i,s)=>i-s);return a.every((i,s)=>s===0||i===a[s-1]+1)&&a.length>2?`${n[G[a[0]]]} \u2013 ${n[G[a.at(-1)]]}`:a.map(i=>n[G[i]]).join(", ")}var ee=t=>t.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>$e[a]),opens:n.open,closes:n.close}));function J(t){var a,o;return(o=(a=new Intl.NumberFormat(z(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:a.value)!=null?o:t.currency}var te=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ae=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,ne=(t,n)=>{var a;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((a=t.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},Q={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},xe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ke=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&xe.test(a.hostname)?a.href:""}catch{return""}},oe=(t,n,a,o="btn btn--line")=>{var c;let i=ke(t);if(!i)return"";let s=typeof n.reviews=="object"&&((c=n.reviews)==null?void 0:c.google)||Q[a]||Q.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(i)}" target="_blank" rel="noopener">${v("star",16)} ${e(s)}</a></p>`},I={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},se=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function ie(t,n){var s,c,l;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!a)return"";let o=new Date(Date.UTC(+a[1],+a[2]-1,+((c=a[3])!=null?c:1)));if(Number.isNaN(o.getTime()))return"";let i=new Intl.DateTimeFormat((l=re[n])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(i)}</time>`}function Me(t,n){var c,l;let a=t.filter(u=>u.rating>=1&&u.rating<=5);if(a.length<2)return"";let o=a.reduce((u,p)=>u+Number(p.rating),0)/a.length,i=(c=I[n])!=null?c:I.en,s=new Intl.NumberFormat((l=re[n])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(t.length)))}</span></p>`}function le(t,n,a,o){var c;if(!t.length)return"";let i=(c=I[n])!=null?c:I.en,s=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?i.prev:i.next)}">${v("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Me(t,n)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(o).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${we}`}var we=`<style>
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
upd()}})()<\/script>`;var ce=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function pe({site:t,markets:n,url:a,abs:o}){var c;let i=(c=n.find(l=>l.default))!=null?c:n[0],s=n.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${i.id}/`)}">
${n.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${o(`${l.id}/`)}">`).join(`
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
<body><p>${n.map(l=>`<a href="${a(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Se="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,600;7..72,800&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap";var de=t=>String(t!=null?t:"").split(/\n\s*\n/).map(n=>n.trim()).filter(Boolean),he=t=>{let n=/^(\d{1,2}):(\d{2})$/.exec(String(t!=null?t:""));return n?+n[1]*60+ +n[2]:null};function Ne(t,n){var o,i;let a=(o=t==null?void 0:t.prices)==null?void 0:o[n.id];return Array.isArray(a)&&a.length?a.map(Number).filter(s=>s>0):((i=t==null?void 0:t.amounts)!=null?i:[25,50,100,250]).map(s=>C({basePrice:Number(s)},n)).filter(s=>s>0)}function De(t,n){let a=Math.max(0,Math.round(Number(t)||0));if(a<12)return n.ageM.replace("{n}",a);let o=Math.floor(a/12);return o===1?n.ageY1:n.ageY.replace("{n}",o)}var ze=t=>Number(t)<12?"young":Number(t)>=96?"senior":"adult";function Pe(t,n){var a;return((a=t.products)!=null?a:[]).filter(o=>{var i;return(o==null?void 0:o.name)&&(!((i=o.markets)!=null&&i.length)||o.markets.includes(n.id))}).map(o=>{var i,s,c,l,u;return{...o,feeP:((i=o.fee)==null?void 0:i.basePrice)!=null&&(s=C(o.fee,n))!=null?s:0,group:ze(o.ageMonths),good:{kids:!!((c=o.good)!=null&&c.kids),dogs:!!((l=o.good)!=null&&l.dogs),cats:!!((u=o.good)!=null&&u.cats)}}})}function st(t,n){var s;if(n.species&&n.species!=="any"&&t.species!==n.species)return{ok:!1,score:0};let a=(s=t.good)!=null?s:{};if(n.kids==="young"&&!a.kids||n.pets==="dog"&&!a.dogs||n.pets==="cat"&&!a.cats)return{ok:!1,score:0};let o=100-18*Math.abs((Number(t.energy)||2)-(Number(n.activity)||2));t.yard&&n.home!=="yard"&&(o-=30),n.home==="apt"&&t.size==="l"&&(o-=15);let i=Number(t.ageMonths)<12;return Number(n.alone)===2&&(o-=(t.species==="dog"?20:0)+(i?15:0)),Number(n.alone)===1&&t.species==="dog"&&i&&(o-=10),n.kids==="older"&&!a.kids&&(o-=25),{ok:!0,score:Math.max(0,Math.min(100,o))}}function it({site:t,catalog:n,i18n:a,template:o,basePath:i="/",siteUrl:s=t.domain}){let c=Y(i),l=r=>new URL(c(r),s).href,u=n.markets,p=X(t.bookingForm),d=p&&!p.error?p:null,m=u.map(r=>{var x,q,R,A,E,L,V,y,S,j,O;let b=r.lang,M=(q=(x=a[b])!=null?x:a.en)!=null?q:a.vi,h=B=>U(B,b,"en"),g=(A=(R=t.bookingChannels)==null?void 0:R[r.id])!=null?A:["phone","email"],$=B=>Number.isInteger(B)?new Intl.NumberFormat(z(b),{style:"currency",currency:r.currency,maximumFractionDigits:0}).format(B):Z(B,r),w={...(E=t.contact)!=null?E:{},...(V=(L=t.branches)==null?void 0:L[r.id])!=null?V:{}},f=(O=(j=(S=(y=t.branches)==null?void 0:y[r.id])==null?void 0:S.timezone)!=null?j:t.timezone)!=null?O:"America/Los_Angeles",k=Pe(n,r),D={site:t,catalog:n,market:r,markets:u,lang:b,t:M,L:h,url:c,abs:l,channels:g,money:$,template:o,gform:d,contact:w,tz:f,pets:k};return{path:`${r.id}/index.html`,html:je(D)}});return m.push({path:"index.html",html:pe({site:t,markets:u,url:c,abs:l})}),m}var K=(t,n)=>t.coverImage?N(n,t.coverImage):n("assets/photos/cover.webp");function je(t){var g,$,w,f,k,D;let{site:n,market:a,markets:o,lang:i,t:s,L:c,url:l,abs:u,contact:p,tz:d}=t,m=`${n.name} \xB7 ${c(n.tagline)}`,r=(g=n.theme)!=null?g:{},b=["primary","ink","bg","surface","soft","accent"].filter(x=>r[x]).map(x=>`--${x}:${r[x]}`).join(";"),M=($=o.find(x=>x.default))!=null?$:o[0],h=o.map(x=>({id:x.id,lang:x.lang,country:x.country,currency:x.currency,href:l(`${x.id}/`)}));return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(m)}</title>
<meta name="description" content="${e(c(n.intro))}">
<link rel="canonical" href="${u(`${a.id}/`)}">
${o.map(x=>`<link rel="alternate" hreflang="${e(x.lang)}-${e(x.country)}" href="${u(`${x.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${u(`${M.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(m)}">
<meta property="og:description" content="${e(c(n.intro))}">
<meta property="og:url" content="${u(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(new URL(K(n,l),u("")).href)}">
<meta name="theme-color" content="${e((w=r.bg)!=null?w:"#F4F0E8")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Se}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${b}}</style>
<noscript><style>.give-out,.spend-yours,.days-left,.shift-dates{display:none}</style></noscript>
${W(Ue(t))}${((f=n.faq)!=null?f:[]).length?W(We(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(h))}' data-tz="${e(d)}" data-lang="${e(i)}" data-wa="${e(T((k=p.whatsapp)!=null?k:""))}" data-email="${e((D=p.email)!=null?D:"")}" data-copied="${e(s.copied)}" data-money='${e(JSON.stringify({locale:z(i),currency:a.currency}))}'>
<a class="skip" href="#main">${e(s.skip)}</a>
${ae(s)}
${Ce(t)}
<main id="main">
${[qe,Re,Ae,Ee,Le,Ve,Oe,Be,Fe,He,Ge].map(x=>x(t)).join(`
`)}
</main>
${Ie(t)}
<nav class="dock" aria-label="${e(s.nav.give)}">
  <a href="#animals">${v("heart",20)}<span>${e(s.nav.animals)}</span></a>
  <a class="primary" href="#adopt">${v("calendar",20)}<span>${e(s.nav.adopt)}</span></a>
</nav>
</body>
</html>
`}var Te=t=>[["#animals",t.nav.animals],["#match",t.nav.match],["#adopt",t.nav.adopt],["#give",t.nav.give],["#volunteer",t.nav.volunteer],["#visit",t.nav.visit]];function Ce({site:t,market:n,markets:a,t:o,L:i,url:s,lang:c}){let l=Te(o);return`<header class="mast">
  <div class="wrap mast-top">
    <p class="mast-date" data-today data-lang="${e(z(c))}"></p>
    ${i(t.issue)?`<p class="mast-issue">${e(i(t.issue))}</p>`:""}
    <div class="mast-end">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${v("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(J(n))}</span></span></summary>
        <ul>${a.map(u=>`<li><a href="${s(`${u.id}/`)}" hreflang="${e(u.lang)}"${u.id===n.id?' aria-current="true"':""}>${e(u.country)} \xB7 ${e(u.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm" href="#give">${v("heart",16)} ${e(o.nav.give)}</a>
    </div>
  </div>
  <div class="wrap mast-name"><a href="${s(`${n.id}/`)}">${t.logo?`<img src="${e(N(s,t.logo))}" alt="" width="56" height="56">`:""}<span>${e(t.name)}</span></a></div>
  <nav class="wrap mast-nav" aria-label="Menu">${l.map(([u,p],d)=>`<a href="${u}"><b>${String(d+1).padStart(2,"0")}</b> ${e(p)}</a>`).join("")}</nav>
  <details class="mnav wrap">
    <summary>${v("menu",20)} ${e(o.nav.openMenu)}</summary>
    <nav aria-label="Menu">${l.map(([u,p],d)=>`<a href="${u}"><b>${String(d+1).padStart(2,"0")}</b> ${e(p)}</a>`).join("")}</nav>
  </details>
</header>`}function qe({site:t,t:n,L:a,url:o,market:i}){var l,u,p;let s=a((u=(l=t.branches)==null?void 0:l[i.id])==null?void 0:u.kicker)||a(t.heroKicker),c=((p=t.stats)!=null?p:[]).filter(d=>(d==null?void 0:d.value)&&a(d.label));return`<section class="cover">
  <div class="wrap cover-in">
    <figure class="cover-fig">
      <img src="${e(K(t,o))}" alt="${e(a(t.coverAlt)||"")}" width="1600" height="1000" fetchpriority="high">
      ${a(t.coverCaption)?`<figcaption>${e(a(t.coverCaption))}</figcaption>`:""}
    </figure>
    <div class="cover-copy">
      ${s?`<p class="kicker">${e(s)}</p>`:""}
      <h1>${e(a(t.tagline))}</h1>
      ${a(t.intro)?`<p class="lead dropcap">${e(a(t.intro))}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent btn--lg" href="#animals">${v("heart",18)} ${e(n.cover.animals)}</a>
        <a class="link" href="#give">${e(n.cover.give)} ${v("arrow",16)}</a>
      </div>
    </div>
    ${c.length?`<aside class="inside" aria-label="${e(n.cover.inside)}">
      <p class="inside-h">${e(n.cover.inside)}</p>
      <ul>${c.map(d=>`<li><b>${e(d.value)}</b><span>${e(a(d.label))}</span></li>`).join("")}</ul>
      ${a(t.statsNote)?`<p class="small muted">${e(a(t.statsNote))}</p>`:""}
    </aside>`:""}
  </div>
</section>`}var P=(t,n,a,o,i)=>`<header class="sec-head"><p class="sec-no">${t}</p><div><p class="kicker">${e(n)}</p><h2 id="${o}" class="h2">${e(a)}</h2>${i?`<p class="lead">${e(i)}</p>`:""}</div></header>`;function Re(t){var M;let{t:n,L:a,url:o,money:i,pets:s,catalog:c,lang:l,site:u}=t;if(!s.length)return"";let p=n.pets,d=((M=c.categories)!=null?M:[]).filter(h=>a(h==null?void 0:h.name)&&s.some(g=>g.species===h.id)),m=h=>new Intl.DateTimeFormat(z(l),{timeZone:"UTC",month:"short",year:"numeric"}).format(new Date(`${h}T12:00:00Z`)),r=h=>{var g;return`<span class="nrg" aria-label="${e(`${p.energy}: ${(g=p[`en${h}`])!=null?g:""}`)}">${[1,2,3].map($=>`<i${$<=h?' class="on"':""}></i>`).join("")}</span>`},b=h=>{var g;return`<article class="pet${h.status==="pending"?" is-pending":""}" data-pet="${e(h.id)}" data-species="${e(h.species)}" data-age="${e(h.group)}" data-kids="${h.good.kids?1:0}" data-dogs="${h.good.dogs?1:0}" data-cats="${h.good.cats?1:0}">
    <div class="pet-img">${h.image?`<img src="${e(N(o,h.image))}" alt="${e(a(h.alt)||"")}" width="800" height="800" loading="lazy" sizes="${H.card}">`:""}${h.status==="pending"?`<span class="pet-flag">${e(p.pending)}</span>`:""}</div>
    <div class="pet-body">
      <h3>${e(a(h.name))}</h3>
      <p class="pet-meta">${e([a(h.breed),De(h.ageMonths,p),h.sex==="f"?p.f:p.m,p[`size${String((g=h.size)!=null?g:"m").toUpperCase()}`]].filter(Boolean).join(" \xB7 "))}</p>
      <p class="pet-row">${e(p.energy)} ${r(Number(h.energy)||2)}</p>
      <ul class="goods">${["kids","dogs","cats"].map($=>`<li class="${h.good[$]?"y":"n"}">${v(h.good[$]?"check":"x",13)} ${e(p[$])}</li>`).join("")}${h.yard?`<li class="n">${v("home",13)} ${e(p.yard)}</li>`:""}</ul>
      ${a(h.story)?`<p class="pet-story">${e(a(h.story))}</p>`:""}
      <p class="pet-fee">${h.feeP?e(p.fee.replace("{price}",i(h.feeP))):""}${h.since?` <span class="since" data-since="${e(h.since)}">${e(p.arrived.replace("{date}",m(h.since)))}</span>`:""}</p>
      <div class="pet-act">${h.status==="pending"?"":`<a class="btn btn--accent btn--sm" href="#adopt" data-meet="${e(h.id)}">${e(p.meet.replace("{name}",a(h.name)))}</a>`}<a class="link" href="#give" data-give="${e(h.id)}">${e(p.sponsor)}</a></div>
    </div>
  </article>`};return`<section class="sec" id="animals" aria-labelledby="pets-title">
  <div class="wrap">
    ${P("01",p.kicker,p.title,"pets-title",p.text)}
    <form class="pet-filter" data-pet-filter onsubmit="return false" data-l='${e(JSON.stringify({shown:p.shown,days:p.days,today:p.today}))}'>
      ${d.length>1?`<fieldset><legend>${e(p.filter)}</legend><div class="chips"><label class="chip"><input type="radio" name="species" value="" checked><span>${e(p.all)}</span></label>${d.map(h=>`<label class="chip"><input type="radio" name="species" value="${e(h.id)}"><span>${e(a(h.name))}</span></label>`).join("")}</div></fieldset>`:""}
      <fieldset><legend>${e(p.ageF)}</legend><div class="chips"><label class="chip"><input type="radio" name="age" value="" checked><span>${e(p.all)}</span></label>${["young","adult","senior"].map(h=>`<label class="chip"><input type="radio" name="age" value="${h}"><span>${e(p[h])}</span></label>`).join("")}</div></fieldset>
      <fieldset><legend>${e(p.goodF)}</legend><div class="chips">${["kids","dogs","cats"].map(h=>`<label class="chip"><input type="checkbox" name="good" value="${h}"><span>${e(p[h])}</span></label>`).join("")}</div></fieldset>
      <p class="small muted" data-pet-count aria-live="polite">${e(p.shown.replace("{n}",s.length))}</p>
    </form>
    <div class="pets">${s.map(b).join("")}</div>
    <p class="empty" data-pet-none hidden>${e(p.none)}</p>
    ${a(u.feeIncludes)?`<p class="small muted fee-note">${v("shield",14)} ${e(a(u.feeIncludes))}</p>`:""}
  </div>
</section>`}function Ae(t){var m;let{t:n,L:a,url:o,pets:i,catalog:s}=t,c=i.filter(r=>r.status!=="pending");if(c.length<2)return"";let l=n.quiz,u=((m=s.categories)!=null?m:[]).filter(r=>a(r==null?void 0:r.name)&&c.some(b=>b.species===r.id)),p=c.map(r=>{var b,M;return{id:r.id,n:a(r.name),species:r.species,ageMonths:Number(r.ageMonths)||0,size:(b=r.size)!=null?b:"m",energy:Number(r.energy)||2,good:r.good,yard:!!r.yard,since:(M=r.since)!=null?M:"",img:r.image?N(o,r.image):""}}),d=(r,b,M)=>`<div class="seg seg--wrap">${b.map(([h,g])=>`<label><input type="radio" name="${r}" value="${e(h)}"${h===M?" checked":""}><span>${e(g)}</span></label>`).join("")}</div>`;return`<section class="sec sec--paper" id="match" aria-labelledby="mq-title">
  <div class="wrap">
    ${P("02",l.kicker,l.title,"mq-title",l.text)}
    <div class="mq">
      <form class="mq-form" data-match data-d='${e(JSON.stringify(p))}' data-l='${e(JSON.stringify({score:l.score,meet:n.pets.meet}))}' onsubmit="return false">
        ${u.length>1?`<fieldset class="field"><legend>${e(l.qSpecies)}</legend>${d("species",[["any",l.any],...u.map(r=>[r.id,a(r.name)])],"any")}</fieldset>`:""}
        <fieldset class="field"><legend>${e(l.qHome)}</legend>${d("home",[["apt",l.apt],["house",l.house],["yard",l.yard]],"house")}</fieldset>
        <fieldset class="field"><legend>${e(l.qAlone)}</legend>${d("alone",[["0",l.a0],["1",l.a1],["2",l.a2]],"1")}</fieldset>
        <fieldset class="field"><legend>${e(l.qKids)}</legend>${d("kids",[["none",l.kNone],["older",l.kOlder],["young",l.kYoung]],"none")}</fieldset>
        <fieldset class="field"><legend>${e(l.qPets)}</legend>${d("pets",[["none",l.pNone],["dog",l.pDog],["cat",l.pCat]],"none")}</fieldset>
        <fieldset class="field"><legend>${e(l.qAct)}</legend>${d("activity",[["1",l.act1],["2",l.act2],["3",l.act3]],"2")}</fieldset>
      </form>
      <div class="mq-out" aria-live="polite">
        <p class="out-l">${e(l.result)}</p>
        <ol class="mq-list" data-match-out></ol>
        <p class="small muted" data-match-none hidden>${e(l.noneFound)}</p>
        <p class="small muted">${e(l.note)}</p>
        <noscript><p class="small">${e(l.noJs)}</p></noscript>
      </div>
    </div>
  </div>
</section>`}function Ee(t){var g,$,w;let{site:n,t:a,L:o,pets:i,gform:s,channels:c,market:l,contact:u,money:p}=t,d=i.filter(f=>f.status!=="pending"),m=a.adopt,r=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",b=a.adoptText.replace(/\{\w+\}/g,"\u2026"),M=f=>c.map((k,D)=>{var x;return`<button type="submit" class="btn ${f!=null?f:D?"btn--line":"btn--accent"}" data-channel="${e(k)}" data-href="${e(F(k,u,b))}">${v(k,18)} ${e(k==="phone"?m.call:m.send.replace("{channel}",(x=a.via[k])!=null?x:k))}</button>`}).join(""),h=((g=n.hours)!=null?g:[]).filter(f=>f==null?void 0:f.open).map(f=>{var k;return{d:((k=f.days)!=null?k:[]).map(Number),o:f.open,c:f.close}});return`<section class="sec" id="adopt" aria-labelledby="ad-title">
  <div class="wrap">
    ${P("03",m.kicker,m.title,"ad-title",o(n.adoptText)||m.text)}
    <div class="adopt">
      <ol class="adopt-steps">${(($=n.adoptSteps)!=null?$:[]).filter(f=>o(f==null?void 0:f.title)).map((f,k)=>`<li><span class="sec-no">${k+1}</span><div><b>${e(o(f.title))}</b>${o(f.text)?`<p class="small muted">${e(o(f.text))}</p>`:""}</div></li>`).join("")}</ol>
      <form class="adopt-form" data-adopt novalidate${r} data-text="${e(a.adoptText)}" data-market="${e(`${l.id.toUpperCase()} \xB7 ${l.currency}`)}" data-hours='${e(JSON.stringify(h))}'>
        <div class="order-fields">
          <label class="field"><span>${e(m.animal)}</span><select name="animal" data-animal><option value="">${e(m.animalAny)}</option>${d.map(f=>`<option value="${e(f.id)}" data-fee="${e(f.feeP?p(f.feeP):"")}">${e(o(f.name))}${o(f.breed)?` \xB7 ${e(o(f.breed))}`:""}</option>`).join("")}</select></label>
          <div class="row2">
            <label class="field"><span>${e(m.day)}</span><select name="day" data-adopt-day><option value="">${e(m.dayAsk)}</option></select><noscript><input name="date" type="date"></noscript></label>
            <label class="field"><span>${e(m.window)}</span><select name="window">${((w=n.visitWindows)!=null?w:[]).map(f=>`<option>${e(f)}</option>`).join("")}</select></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(m.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(m.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24"></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(m.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
            <label class="field"><span>${e(m.home)}</span><select name="home"><option value="apt">${e(a.quiz.apt)}</option><option value="house" selected>${e(a.quiz.house)}</option><option value="yard">${e(a.quiz.yard)}</option></select></label>
          </div>
          <label class="field"><span>${e(m.pets)}</span><input name="pets" maxlength="120" placeholder="${e(m.petsHint)}"></label>
          <label class="field"><span>${e(m.note)}</span><textarea name="note" rows="3" maxlength="800" placeholder="${e(m.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(m.required)}</p>
          <button class="btn btn--primary btn--full" type="submit" data-submit>${v("calendar",18)} ${e(m.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${v(s?"check":"arrow",20)} ${e(s?m.done:m.stepTitle)}</p>
          <p>${e(s?m.doneText:m.stepText)}</p>
          <div class="buy">${M(s?"btn--line":void 0)}</div>
          ${s?"":`<button type="button" class="link" data-edit>${e(m.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
  </div>
</section>`}function Le(t){var q,R,A,E,L,V;let{site:n,t:a,L:o,url:i,money:s,market:c,pets:l,gform:u,channels:p,contact:d}=t,m=(q=n.give)!=null?q:{},r=a.give,b=Ne(m,c),M=((R=n.impacts)!=null?R:[]).map(y=>{var S,j;return{c:C((S=y.cost)!=null?S:{},c),t:o(y.text),i:(j=y.icon)!=null?j:"heart"}}).filter(y=>y.c>0&&y.t),h=m.fee&&Number(m.fee.pct)>0?{pct:Number(m.fee.pct),fixed:m.fee.fixed&&(A=C({basePrice:Number(m.fee.fixed)},c))!=null?A:0}:null,g=((E=m.accounts)!=null?E:[]).filter(y=>(y==null?void 0:y.number)&&(!y.markets||y.markets.includes(c.id))),$=u?` data-gform="${e(u.action)}" data-gmap='${e(JSON.stringify(u.fields))}'`:"",w=a.giveText.replace(/\{\w+\}/g,"\u2026"),f=y=>p.map((S,j)=>{var O;return`<button type="submit" class="btn ${y!=null?y:j?"btn--line":"btn--accent"}" data-channel="${e(S)}" data-href="${e(F(S,d,w))}">${v(S,18)} ${e(S==="phone"?r.call:r.send.replace("{channel}",(O=a.via[S])!=null?O:S))}</button>`}).join(""),k={imp:M,fee:h,mid:(L=b[Math.min(1,b.length-1)])!=null?L:50},D={once:r.onceL,monthly:r.monthlyL,year:r.year,match:r.matchL,total:r.total,fee:r.feeL,can:r.can,none:r.none,btn:r.btn,perMonth:r.perMonth},x=String((V=m.url)!=null?V:"").trim();return`<section class="sec sec--paper" id="give" aria-labelledby="give-title">
  <div class="wrap">
    ${P("04",r.kicker,r.title,"give-title",o(m.text)||r.text)}
    <div class="give">
      <form class="calc" data-calc data-d='${e(JSON.stringify(k))}' data-l='${e(JSON.stringify(D))}' onsubmit="return false">
        <label class="field"><span>${e(r.to)}</span><select name="to"><option value="">${e(r.general)}</option>${l.map(y=>`<option value="${e(y.id)}">${e(r.sponsor.replace("{name}",o(y.name)))}</option>`).join("")}</select></label>
        ${m.monthly===!1?"":`<fieldset class="field"><legend>${e(r.how)}</legend><div class="seg"><label><input type="radio" name="freq" value="once" checked><span>${e(r.once)}</span></label><label><input type="radio" name="freq" value="monthly"><span>${e(r.monthly)}</span></label></div></fieldset>`}
        <fieldset class="field"><legend>${e(r.amount)}</legend><div class="amts">${b.map((y,S)=>`<label class="amt"><input type="radio" name="amt" value="${y}"${S===Math.min(1,b.length-1)?" checked":""}><span>${e(s(y))}</span></label>`).join("")}
          <label class="amt amt--other"><input type="radio" name="amt" value="other"><span>${e(r.other)}</span></label></div>
          <input class="other-in" name="other" type="number" min="1" step="1" inputmode="numeric" placeholder="${e(J(c))}" aria-label="${e(r.other)}" hidden></fieldset>
        ${m.match===!1?"":`<label class="field"><span>${e(r.match)}</span><select name="match"><option value="0">${e(r.noMatch)}</option><option value="1">1:1</option><option value="2">2:1</option></select></label>`}
        ${h?`<label class="tick"><input type="checkbox" name="fee"> <span>${e(r.cover)}</span></label>`:""}
        <div class="give-out" aria-live="polite">
          <p class="out-l" data-o="head">\u2014</p>
          <p class="out-big" data-o="big">\u2014</p>
          <p class="small" data-o="sub"></p>
          <ul class="can" data-o="can"></ul>
          <p class="small muted">${e(o(n.impactNote)||r.impactNote)}</p>
        </div>
      </form>
      <div class="ways">
        ${x?`<div class="way"><p class="way-h">${v("card",18)} ${e(r.online)}</p><p class="small muted">${e(r.onlineText)}</p><a class="btn btn--accent btn--lg btn--full" href="${e(x)}" target="_blank" rel="noopener" data-give-btn>${v("heart",18)} <span data-o="btn">${e(r.onlineBtn)}</span></a></div>`:""}
        ${g.length?`<div class="way"><p class="way-h">${v("home",18)} ${e(r.bank)}</p>${g.map(y=>`<div class="acc">
          ${y.qr?`<img src="${e(N(i,y.qr))}" alt="${e(r.qr)}" width="160" height="160" loading="lazy">`:""}
          <div><p class="acc-bank">${e(o(y.bank)||y.bank||"")}</p><p class="acc-no">${e(y.number)}</p>${y.holder?`<p class="small muted">${e(y.holder)}</p>`:""}
          <button type="button" class="btn btn--line btn--sm" data-copy="${e(String(y.number).replace(/\s+/g,""))}" data-done-label="${e(a.copied)}">${e(r.copy)}</button></div>
        </div>`).join("")}</div>`:""}
        <form class="way pledge" data-pledge novalidate${$} data-text="${e(a.giveText)}" data-market="${e(`${c.id.toUpperCase()} \xB7 ${c.currency}`)}">
          <p class="way-h">${v("doc",18)} ${e(r.tell)}</p>
          <p class="small muted">${e(r.tellText)}</p>
          <div class="order-fields">
            <div class="row2">
              <label class="field"><span>${e(r.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
              <label class="field"><span>${e(r.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
            </div>
            <label class="field"><span>${e(r.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24"></label>
            <label class="field"><span>${e(r.note)}</span><input name="note" maxlength="300" placeholder="${e(r.noteHint)}"></label>
            <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
            <p class="form-err" data-err hidden>${e(r.required)}</p>
            <button class="btn btn--primary btn--full" type="submit" data-submit>${v("check",18)} ${e(r.submit)}</button>
          </div>
          <div class="done" data-done hidden tabindex="-1">
            <p class="done-title">${v(u?"check":"arrow",20)} ${e(u?r.done:r.stepTitle)}</p>
            <p>${e(u?r.doneText:r.stepText)}</p>
            <div class="buy">${f(u?"btn--line":void 0)}</div>
            ${u?"":`<button type="button" class="link" data-edit>${e(r.edit)}</button>`}
          </div>
          <p class="form-msg" role="status" hidden></p>
        </form>
        ${o(n.taxNote)?`<p class="tax">${v("shield",16)} ${e(o(n.taxNote))}</p>`:""}
      </div>
    </div>
  </div>
</section>`}function Ve({site:t,t:n,L:a,money:o,market:i}){var d,m;let s=((d=t.spending)!=null?d:[]).filter(r=>a(r==null?void 0:r.label)&&Number(r.pct)>0);if(!s.length)return"";let c=n.spend,l=s.reduce((r,b)=>r+Number(b.pct),0),u=C({basePrice:100},i),p=((m=t.reports)!=null?m:[]).filter(r=>(r==null?void 0:r.url)&&(a(r.title)||r.year));return`<section class="sec" id="spending" aria-labelledby="sp-title">
  <div class="wrap">
    ${P("05",c.kicker,c.title,"sp-title",a(t.spendingNote)||c.text)}
    <div class="spend">
      <div>
        <div class="stack" role="img" aria-label="${e(s.map(r=>`${a(r.label)} ${r.pct}%`).join(", "))}">${s.map((r,b)=>`<i class="c${b%5}" style="width:${Number(r.pct)/l*100}%"></i>`).join("")}</div>
        <ol class="legend" data-spend data-pcts='${e(JSON.stringify(s.map(r=>Number(r.pct)/l)))}' data-l="${e(c.yours)}">${s.map((r,b)=>`<li><i class="c${b%5}"></i><span>${e(a(r.label))}</span><b>${e(String(r.pct))}%</b><em data-sp="${b}">${e(o(Math.round(Number(r.pct)/l*u*100)/100))}</em></li>`).join("")}</ol>
        <p class="small muted spend-yours" data-spend-head>${e(c.per.replace("{amount}",o(u)))}</p>
      </div>
      ${p.length?`<aside class="reports"><p class="way-h">${v("doc",18)} ${e(c.reports)}</p><ul>${p.map(r=>{var b;return`<li><a href="${e(r.url)}" target="_blank" rel="noopener"><b>${e(String((b=r.year)!=null?b:""))}</b> ${e(a(r.title)||"")} ${v("arrow",14)}</a></li>`}).join("")}</ul></aside>`:""}
    </div>
  </div>
</section>`}function Oe({site:t,t:n,L:a,url:o}){var u;let i=((u=t.stories)!=null?u:[]).filter(p=>a(p==null?void 0:p.title));if(!i.length)return"";let[s,...c]=i,l=de(a(s.text));return`<section class="sec sec--ink" id="stories" aria-labelledby="st-title">
  <div class="wrap">
    ${P("06",n.stories.kicker,n.stories.title,"st-title")}
    <article class="feature">
      ${s.image?`<img src="${e(N(o,s.image))}" alt="" width="1200" height="800" loading="lazy" sizes="${H.wide}">`:""}
      <div class="feature-body">
        <p class="kicker">${e(a(s.kicker)||"")}${a(s.place)?` \xB7 ${e(a(s.place))}`:""}</p>
        <h3>${e(a(s.title))}</h3>
        <div class="cols">${l.map((p,d)=>`<p${d===0?' class="dropcap"':""}>${e(p)}</p>`).join("")}${a(s.quote)?`<blockquote class="pull">\u201C${e(a(s.quote))}\u201D</blockquote>`:""}</div>
      </div>
    </article>
    ${c.length?`<div class="briefs">${c.map(p=>`<article class="brief">
      ${p.image?`<img src="${e(N(o,p.image))}" alt="" width="1200" height="800" loading="lazy" sizes="${H.card}">`:""}
      <p class="kicker">${e(a(p.kicker)||"")}${a(p.place)?` \xB7 ${e(a(p.place))}`:""}</p>
      <h3>${e(a(p.title))}</h3>
      ${de(a(p.text)).slice(0,2).map(d=>`<p>${e(d)}</p>`).join("")}
      ${a(p.quote)?`<blockquote>\u201C${e(a(p.quote))}\u201D</blockquote>`:""}
    </article>`).join("")}</div>`:""}
  </div>
</section>`}function Be(t){var h;let{site:n,t:a,L:o,url:i,gform:s,channels:c,market:l,contact:u}=t,p=((h=n.shifts)!=null?h:[]).filter(g=>{var $;return o(g==null?void 0:g.title)&&he(g.start)!=null&&he(g.end)!=null&&(!(($=g.markets)!=null&&$.length)||g.markets.includes(l.id))});if(!p.length)return"";let d=a.vol,m=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",r=a.volText.replace(/\{\w+\}/g,"\u2026"),b=g=>c.map(($,w)=>{var f;return`<button type="submit" class="btn ${g!=null?g:w?"btn--line":"btn--accent"}" data-channel="${e($)}" data-href="${e(F($,u,r))}">${v($,18)} ${e($==="phone"?d.call:d.send.replace("{channel}",(f=a.via[$])!=null?f:$))}</button>`}).join(""),M=p.map((g,$)=>{var w;return{i:$,n:o(g.title),p:o(g.place)||"",d:((w=g.days)!=null?w:[]).map(Number),s:g.start,e:g.end,spots:Number(g.spots)||0,age:Number(g.minAge)||0}});return`<section class="sec" id="volunteer" aria-labelledby="vol-title">
  <div class="wrap">
    ${P("07",d.kicker,d.title,"vol-title",o(n.volunteerText)||d.text)}
    <div class="vol">
      <div>
        ${n.volunteerImage?`<img class="vol-img" src="${e(N(i,n.volunteerImage))}" alt="" width="1200" height="800" loading="lazy" sizes="${H.wide}">`:""}
        <ul class="shifts">${p.map(g=>{var $;return`<li><p class="sh-h"><b>${e(o(g.title))}</b><span>${e(_((($=g.days)!=null?$:[]).map(Number),a.days))} \xB7 ${e(g.start)}\u2013${e(g.end)}</span></p>
          <p class="small muted">${e([o(g.place),g.minAge?d.age.replace("{n}",g.minAge):"",g.spots?d.spots.replace("{n}",g.spots):""].filter(Boolean).join(" \xB7 "))}</p>
          ${o(g.text)?`<p class="small">${e(o(g.text))}</p>`:""}</li>`}).join("")}</ul>
      </div>
      <form class="vol-form" data-vol novalidate${m} data-text="${e(a.volText)}" data-market="${e(`${l.id.toUpperCase()}`)}" data-d='${e(JSON.stringify(M))}' data-weeks="${Number(n.shiftWeeks)||3}" data-l='${e(JSON.stringify({age:d.age,spots:d.spots,none:d.noDates}))}'>
        <p class="way-h">${v("calendar",18)} ${e(d.pick)}</p>
        <div class="shift-dates" data-dates role="radiogroup" aria-label="${e(d.pick)}"></div>
        <noscript><label class="field"><span>${e(d.when)}</span><input name="when" maxlength="80"></label></noscript>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24"></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(d.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
            <label class="field"><span>${e(d.people)}</span><input name="qty" type="number" min="1" max="20" value="1" inputmode="numeric"></label>
          </div>
          <label class="tick"><input type="checkbox" name="ageOk"> <span data-age-label>${e(d.ageOk)}</span></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(d.required)}</p>
          <button class="btn btn--primary btn--full" type="submit" data-submit>${v("check",18)} ${e(d.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${v(s?"check":"arrow",20)} ${e(s?d.done:d.stepTitle)}</p>
          <p>${e(s?d.doneText:d.stepText)}</p>
          <div class="buy">${b(s?"btn--line":void 0)}</div>
          ${s?"":`<button type="button" class="link" data-edit>${e(d.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
  </div>
</section>`}function Fe({site:t,t:n,L:a,lang:o}){let i=oe(t,n,o,"btn btn--line"),s=se(t);return t.showReviews===!1||!s.length&&!i?"":`<section class="sec sec--paper" aria-labelledby="rev-title">
  <div class="wrap">
    <h2 id="rev-title" class="h2 center">${e(n.reviews.title)}</h2>
    ${le(s,o,"reviews",c=>`<figure class="review">
      <p class="stars" aria-label="${e(c.rating)}/5">${Array.from({length:5},(l,u)=>`<span class="${u<c.rating?"on":""}">${v("star",15)}</span>`).join("")}</p>
      <blockquote>${e(a(c.text))}</blockquote>
      <figcaption>${e(c.name)}${a(c.bought)?`<small>${e(a(c.bought))}</small>`:""}${ie(c,o)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function He({site:t,t:n,L:a}){var i;let o=((i=t.faq)!=null?i:[]).filter(s=>a(s==null?void 0:s.q));return o.length?`<section class="sec" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${o.map((s,c)=>`<details${c===0?" open":""}><summary>${e(a(s.q))}</summary><p>${e(a(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ge({site:t,t:n,L:a,channels:o,contact:i,tz:s}){var u,p;let c=encodeURIComponent((u=i.mapQuery)!=null?u:a(i.address)),l=d=>d.length===7?n.visit.everyDay:_(d,n.days);return`<section class="sec sec--paper" id="visit" aria-labelledby="vi-title">
  <div class="wrap">
    ${P("08",n.visit.kicker,n.visit.title,"vi-title")}
    <div class="visit">
      <div class="visit-info">
        ${a(i.address)?`<p class="addr">${v("pin",18)} ${e(a(i.address))}</p>`:""}
        ${ne({...t,timezone:s},n)}
        ${((p=t.hours)!=null?p:[]).length?`<table class="hours"><tbody>${t.hours.map(d=>`<tr><th scope="row">${e(l(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
        <div class="actions">
          <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${c}" target="_blank" rel="noopener">${e(n.visit.directions)} ${v("arrow",16)}</a>
          ${o.map(d=>{var m;return`<a class="btn btn--line" href="${e(F(d,i))}" ${te(d)}>${v(d,18)} ${e((m=n.via[d])!=null?m:d)}</a>`}).join("")}
        </div>
      </div>
      <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${c}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div>
  </div>
</section>`}function Ie({site:t,t:n,L:a,market:o,contact:i}){var c;let s=Object.entries((c=t.social)!=null?c:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.legal)?`<p class="small muted">${e(a(t.legal))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${i.phone?`<li><a href="tel:${T(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${a(i.address)?`<li>${e(a(i.address))}</li>`:""}</ul></div>
    ${s.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${s.map(([l,u])=>`<li><a href="${e(u)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l[0].toUpperCase()+l.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ce(t,n,o.lang)}</div>
</footer>`}function Ue({site:t,market:n,L:a,abs:o,url:i,contact:s}){var c;return{"@context":"https://schema.org","@type":"AnimalShelter",name:t.name,url:o(`${n.id}/`),description:a(t.intro),image:new URL(K(t,i),o("")).href,telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:a(s.address)},...t.ein?{taxID:t.ein}:{},openingHoursSpecification:ee((c=t.hours)!=null?c:[])}}var We=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{ze as ageGroup,De as ageLabel,Ne as amountsFor,Pe as animalsFor,st as matchScore,it as renderSite};
