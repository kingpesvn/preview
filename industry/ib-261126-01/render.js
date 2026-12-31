var me={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>me[n]);function A(t,n,a="vi"){var c,i,d;return t==null?"":typeof t!="object"?String(t):(d=(i=(c=t[n])!=null?c:t[a])!=null?i:Object.values(t)[0])!=null?d:""}var ge={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},j=t=>{var n;return(n=ge[t])!=null?n:"en-US"};function fe(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function O(t,n){var c,i;if(n.default)return t.basePrice;let a=(i=(c=t.prices)==null?void 0:c[n.id])!=null?i:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:fe(t.basePrice*n.rate,n.rounding)}var ve=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Q(t,n){let a={style:"currency",currency:n.currency};return ve.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(j(n.lang),a).format(t)}function Y(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var E=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,P=(t,n)=>{let a=E(n);return a==null?n:t(a)},N=(t="")=>String(t).replace(/\D/g,"");function F(t,n,a=""){switch(t){case"phone":return`tel:${N(n.phone)}`;case"zalo":return`https://zalo.me/${N(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${N(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var H=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,be=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function X(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let c={};for(let[i,d]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let s=d.trim().replace(/^\{|\}$/g,"").toLowerCase();be.includes(s)&&(c[s]=i)}return Object.keys(c).length?c.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:c}:{error:"no-phone"}:{error:"no-fields"}}var R={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ye={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(t,n=20,a="")=>{var c;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(c=ye[t])!=null?c:""}</svg>`},V=[1,2,3,4,5,6,0],$e=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function te(t,n){let a=t.map(i=>V.indexOf(i)).sort((i,d)=>i-d);return a.every((i,d)=>d===0||i===a[d-1]+1)&&a.length>2?`${n[V[a[0]]]} \u2013 ${n[V[a.at(-1)]]}`:a.map(i=>n[V[i]]).join(", ")}var ae=t=>t.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>$e[a]),opens:n.open,closes:n.close}));function ne(t){var a,c;return(c=(a=new Intl.NumberFormat(j(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:a.value)!=null?c:t.currency}var oe=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',re=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,ie=(t,n)=>{var a;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((a=t.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},ee={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},xe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ke=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&xe.test(a.hostname)?a.href:""}catch{return""}},se=(t,n,a,c="btn btn--line")=>{var s;let i=ke(t);if(!i)return"";let d=typeof n.reviews=="object"&&((s=n.reviews)==null?void 0:s.google)||ee[a]||ee.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${c}" href="${e(i)}" target="_blank" rel="noopener">${g("star",16)} ${e(d)}</a></p>`},B={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},le={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ce=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function de(t,n){var d,s,r;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((d=t==null?void 0:t.date)!=null?d:"").trim());if(!a)return"";let c=new Date(Date.UTC(+a[1],+a[2]-1,+((s=a[3])!=null?s:1)));if(Number.isNaN(c.getTime()))return"";let i=new Intl.DateTimeFormat((r=le[n])!=null?r:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(c);return`<time class="rv-date" datetime="${e(t.date)}">${e(i)}</time>`}function Me(t,n){var s,r;let a=t.filter(h=>h.rating>=1&&h.rating<=5);if(a.length<2)return"";let c=a.reduce((h,o)=>h+Number(o.rating),0)/a.length,i=(s=B[n])!=null?s:B.en,d=new Intl.NumberFormat((r=le[n])!=null?r:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(c);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${d}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(t.length)))}</span></p>`}function pe(t,n,a,c){var s;if(!t.length)return"";let i=(s=B[n])!=null?s:B.en,d=r=>`<button type="button" class="rv-btn" data-rv-${r} aria-label="${e(r==="prev"?i.prev:i.next)}">${g("arrow",18,r==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Me(t,n)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(c).join("")}</div>
      <div class="rv-nav" hidden>${d("prev")}${d("next")}</div>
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
upd()}})()<\/script>`;var he=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function ue({site:t,markets:n,url:a,abs:c}){var s;let i=(s=n.find(r=>r.default))!=null?s:n[0],d=n.map(r=>({id:r.id,lang:r.lang,country:r.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${c(`${i.id}/`)}">
${n.map(r=>`<link rel="alternate" hreflang="${e(r.lang)}-${e(r.country)}" href="${c(`${r.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(d)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(r=>`<a href="${a(`${r.id}/`)}">${e(r.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var De="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap",Se=t=>{var n;return(n=t.units)!=null?n:t.country==="US"?"in":"mm"};function ze(t,n){var a;return((a=t.products)!=null?a:[]).map(c=>{var d;let i=((d=c.variants)!=null?d:[]).map(s=>({...s,price:O(s,n)})).filter(s=>s.price!=null);return i.length?{...c,unit:i[0].price}:null}).filter(Boolean)}var Ne=t=>String(t!=null?t:"").split(`
`).map(n=>n.trim()).filter(Boolean);function tt({site:t,catalog:n,i18n:a,template:c,basePath:i="/",siteUrl:d=t.domain}){let s=Y(i),r=p=>new URL(s(p),d).href,h=n.markets,o=X(t.quoteForm),m=o&&!o.error?o:null,f=h.map(p=>{var l,$,q,I,L,G,W,U,_,K,J;let u=p.lang,y=($=(l=a[u])!=null?l:a.en)!=null?$:a.vi,v=k=>A(k,u,"en"),x=(I=(q=t.quoteChannels)==null?void 0:q[p.id])!=null?I:["email","phone"],w=k=>Number.isInteger(k)?new Intl.NumberFormat(j(u),{style:"currency",currency:p.currency,maximumFractionDigits:0}).format(k):Q(k,p),M=ze(n,p),D=Se(p),S=k=>{var Z;return k&&Number(k.basePrice)&&(Z=O(k,p))!=null?Z:0},z=k=>D==="in"?`${k} ${y.units.in}`:`${Math.round(k*25.4/5)*5} ${y.units.mm}`,b={...(L=t.contact)!=null?L:{},...(W=(G=t.branches)==null?void 0:G[p.id])!=null?W:{}},C=(J=(K=(_=(U=t.branches)==null?void 0:U[p.id])==null?void 0:_.timezone)!=null?K:t.timezone)!=null?J:"America/New_York",T={site:t,catalog:n,market:p,markets:h,lang:u,t:y,L:v,url:s,abs:r,channels:x,money:w,procs:M,template:c,gform:m,sys:D,conv:S,len:z,contact:b,tz:C};return{path:`${p.id}/index.html`,html:Pe(T)}});return f.push({path:"index.html",html:ue({site:t,markets:h,url:s,abs:r})}),f}function Pe(t){var x,w,M,D,S,z;let{site:n,market:a,markets:c,lang:i,t:d,L:s,url:r,abs:h,contact:o,tz:m}=t,f=`${n.name} \xB7 ${s(n.tagline)}`,p=(x=n.theme)!=null?x:{},u=["primary","ink","bg","surface","soft","accent"].filter(b=>p[b]).map(b=>`--${b}:${p[b]}`).join(";"),y=(w=c.find(b=>b.default))!=null?w:c[0],v=c.map(b=>({id:b.id,lang:b.lang,country:b.country,currency:b.currency,href:r(`${b.id}/`)}));return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(f)}</title>
<meta name="description" content="${e(s(n.intro))}">
<link rel="canonical" href="${h(`${a.id}/`)}">
${c.map(b=>`<link rel="alternate" hreflang="${e(b.lang)}-${e(b.country)}" href="${h(`${b.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${h(`${y.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(f)}">
<meta property="og:description" content="${e(s(n.intro))}">
<meta property="og:url" content="${h(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(h(E(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((M=p.bg)!=null?M:"#EFF0EC")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${De}">
<link rel="stylesheet" href="${r("assets/style.css")}">
<style>:root{${u}}</style>
<noscript><style>.est-out [data-v]{visibility:hidden}</style></noscript>
${H(He(t))}${((D=n.faq)!=null?D:[]).length?H(Ie(t)):""}
<script src="${r("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(v))}' data-wa="${e(N((S=o.whatsapp)!=null?S:""))}" data-email="${e((z=o.email)!=null?z:"")}" data-copied="${e(d.copied)}" data-tz="${e(m)}">
<a class="skip" href="#main">${e(d.skip)}</a>
${re(d)}
${qe(t)}
<main id="main">
${[je,Ce,Te,Ee,Re,Ve,Be,Ae,Oe].map(b=>b(t)).join(`
`)}
</main>
${Fe(t)}
<a class="fab" href="#rfq" data-fab>${g("doc",20)} <span>${e(d.nav.quote)}</span></a>
</body>
</html>
`}function qe({site:t,market:n,markets:a,t:c,url:i}){let d=[["#capabilities",c.nav.capabilities],["#estimate",c.nav.estimate],["#quality",c.nav.quality],["#industries",c.nav.industries],["#contact",c.nav.contact]];return`<header class="header">
  <div class="pill">
    <a class="brand" href="${i(`${n.id}/`)}">
      ${t.logo?`<img src="${e(P(i,t.logo))}" alt="" width="32" height="32">`:`<span class="brand-mark" aria-hidden="true">${g("gear",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${d.map(([s,r])=>`<a href="${s}">${e(r)}</a>`).join("")}</nav>
    ${a.length>1?`<details class="market">
      <summary aria-label="${e(c.market.label)}">${g("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(ne(n))}</span></span></summary>
      <ul>${a.map(s=>`<li><a href="${i(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===n.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(c.nav.openMenu)}">${g("menu",20)}</summary>
      <nav aria-label="Menu">${d.map(([s,r])=>`<a href="${s}">${e(r)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#rfq">${e(c.nav.quote)}</a>
  </div>
</header>`}function je({site:t,t:n,L:a,url:c,contact:i,market:d}){var o,m,f,p;let s=((o=t.stats)!=null?o:[]).filter(u=>a(u==null?void 0:u.value)&&a(u==null?void 0:u.label)).slice(0,4),r=((m=t.trust)!=null?m:[]).filter(u=>a(u==null?void 0:u.text)),h=a((p=(f=t.branches)==null?void 0:f[d.id])==null?void 0:p.kicker)||a(t.heroKicker);return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${h?`<p class="kicker">${e(h)}</p>`:""}
      <h1>${e(a(t.tagline))}</h1>
      ${a(t.intro)?`<p class="lead">${e(a(t.intro))}</p>`:""}
      <a class="btn btn--accent btn--xl" href="#rfq">${g("doc",22)} ${e(n.hero.cta)} ${g("arrow",20)}</a>
      ${i.email?`<p class="hero-sub">${g("email",16)} ${e(n.hero.drawings)} <a href="mailto:${e(i.email)}"><b>${e(i.email)}</b></a></p>`:""}
      ${r.length?`<ul class="trust">${r.map(u=>{var y;return`<li>${g((y=u.icon)!=null?y:"check",18)} ${e(a(u.text))}</li>`}).join("")}</ul>`:""}
    </div>
    <figure class="hero-fig">
      <img src="${e(P(c,t.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="1400" fetchpriority="high">
      ${s.length?`<figcaption class="specs"><span class="specs-h">${e(n.hero.specs)}</span>${s.map(u=>`<p><b>${e(a(u.value))}</b><span>${e(a(u.label))}</span></p>`).join("")}</figcaption>`:""}
    </figure>
  </div>
</section>`}function Ce({t,L:n,url:a,money:c,procs:i,sys:d,len:s,conv:r}){if(!i.length)return"";let h=t.cap;return`<section class="section" id="capabilities" aria-labelledby="cap-title">
  <div class="wrap">
    <div class="sec-head sec-head--row"><div><p class="kicker">${e(h.kicker)}</p><h2 id="cap-title" class="h2">${e(h.title)}</h2><p class="lead">${e(h.text)}</p></div><a class="btn btn--line" href="#rfq">${e(t.nav.quote)} ${g("arrow",16)}</a></div>
    <ul class="caps">${i.map(o=>{var p,u,y;let m=d==="in"?(p=o.tolerance)==null?void 0:p.in:(u=o.tolerance)==null?void 0:u.mm,f=Array.isArray(o.maxIn)&&o.maxIn.length?o.maxIn.map(v=>d==="in"?v:Math.round(v*25.4/5)*5).join(" \xD7 ")+` ${d==="in"?t.units.in:t.units.mm}`:"";return`<li class="cap">
      ${o.image?`<img src="${e(P(a,o.image))}" alt="" width="1000" height="750" loading="lazy" sizes="${R.wide}">`:""}
      <div class="cap-b"><p class="cap-k">${g((y=o.icon)!=null?y:"gear",14)} ${e(h.process)}</p><h3>${e(n(o.name))}</h3>${n(o.description)?`<p>${e(n(o.description))}</p>`:""}
      <dl class="specs-l">
        ${m?`<div><dt>${e(h.tolerance)}</dt><dd>\xB1 ${e(m)}</dd></div>`:""}
        ${f?`<div><dt>${e(h.maxSize)}</dt><dd>${e(f)}</dd></div>`:""}
        ${o.leadDays?`<div><dt>${e(h.lead)}</dt><dd>${e(h.days.replace("{n}",o.leadDays))}</dd></div>`:""}
        ${r(o.setup)?`<div><dt>${e(h.setup)}</dt><dd>${e(c(r(o.setup)))}</dd></div>`:""}
        ${o.minQty>1?`<div><dt>${e(h.minQty)}</dt><dd>${e(String(o.minQty))}</dd></div>`:""}
      </dl>
      <a class="link" href="#estimate" data-pick-proc="${e(o.id)}">${e(h.estimate)} ${g("arrow",14)}</a></div>
    </li>`}).join("")}</ul>
  </div>
</section>`}function Te({site:t,t:n,L:a,money:c,procs:i,conv:d,len:s}){var v,x,w,M,D,S,z,b,C,T;if(!i.length)return"";let r=n.est,h=((v=t.materials)!=null?v:[]).filter(l=>(l==null?void 0:l.id)&&a(l.name)),o=((x=t.sizes)!=null?x:[]).filter(l=>(l==null?void 0:l.id)&&Number(l.maxIn)>0),m=((w=t.complexity)!=null?w:[]).filter(l=>(l==null?void 0:l.id)&&a(l.name)),f=((M=t.finishes)!=null?M:[]).filter(l=>(l==null?void 0:l.id)&&a(l.name)),p=((D=t.breaks)!=null?D:[1,10,50,100,500,1e3]).map(Number).filter(l=>l>0),u={procs:i.map(l=>({id:l.id,n:a(l.name),u:l.unit,s:d(l.setup),d:Number(l.leadDays)||5,pd:Number(l.perDay)||100,min:Number(l.minQty)||1})),mats:h.map(l=>{var $;return{id:l.id,m:Number(l.mult)||1,o:($=l.only)!=null?$:null}}),sizes:o.map(l=>({id:l.id,m:Number(l.mult)||1,dm:Number(l.daysMult)||1})),cx:m.map(l=>({id:l.id,m:Number(l.mult)||1,sm:Number(l.setupMult)||1})),fins:f.map(l=>{var $;return{id:l.id,u:d(l),s:d(l.setup),d:Number(l.days)||0,o:($=l.only)!=null?$:null}}),volume:((S=t.volume)!=null?S:[]).map(l=>({min:Number(l.min)||0,off:Number(l.off)||0})).sort((l,$)=>l.min-$.min),breaks:p,rush:{pct:Number((z=t.rush)==null?void 0:z.pct)||0,cut:Number((b=t.rush)==null?void 0:b.cut)||0},min:d(t.minOrder),closed:((C=t.closedDays)!=null?C:[0,6]).map(Number)},y={each:r.each,minWarn:r.minWarn.replace("{price}",c(u.min)),minQty:r.minQtyWarn,onlyWarn:r.onlyWarn,ship:r.ship,days:n.cap.days,off:r.off};return`<section class="section section--soft" id="estimate" aria-labelledby="est-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(r.kicker)}</p><h2 id="est-title" class="h2">${e(r.title)}</h2><p class="lead">${e(r.text)}</p></div>
    <form class="est" data-est data-d='${e(JSON.stringify(u))}' data-l='${e(JSON.stringify(y))}' onsubmit="return false">
      <div class="est-in">
        <fieldset class="field"><legend>${e(r.process)}</legend>
          <div class="tabs">${i.map((l,$)=>{var q;return`<label class="tab"><input type="radio" name="proc" value="${e(l.id)}"${$?"":" checked"}><span>${g((q=l.icon)!=null?q:"gear",20)}<b>${e(a(l.name))}</b></span></label>`}).join("")}</div>
        </fieldset>
        <div class="row2">
          ${h.length?`<label class="field"><span>${e(r.material)}</span><select name="mat">${h.map(l=>`<option value="${e(l.id)}">${e(a(l.name))}</option>`).join("")}</select></label>`:""}
          ${f.length?`<label class="field"><span>${e(r.finish)}</span><select name="fin">${f.map(l=>`<option value="${e(l.id)}">${e(a(l.name))}</option>`).join("")}</select></label>`:""}
        </div>
        ${o.length?`<fieldset class="field"><legend>${e(r.size)}</legend><div class="tabs tabs--${Math.min(4,o.length)}">${o.map((l,$)=>`<label class="tab"><input type="radio" name="size" value="${e(l.id)}"${$===Math.min(1,o.length-1)?" checked":""}><span><b>${e(a(l.name))}</b><small>${e(r.upTo.replace("{len}",s(l.maxIn)))}</small></span></label>`).join("")}</div></fieldset>`:""}
        ${m.length?`<fieldset class="field"><legend>${e(r.complexity)}</legend><div class="tabs tabs--${Math.min(3,m.length)}">${m.map((l,$)=>`<label class="tab"><input type="radio" name="cx" value="${e(l.id)}"${$?"":" checked"}><span><b>${e(a(l.name))}</b>${a(l.text)?`<small>${e(a(l.text))}</small>`:""}</span></label>`).join("")}</div></fieldset>`:""}
        <div class="row2">
          <label class="field"><span>${e(r.qty)}</span><input name="qty" type="number" min="1" max="100000" step="1" value="${(T=p[3])!=null?T:100}" inputmode="numeric"></label>
          ${u.rush.pct?`<label class="check"><input type="checkbox" name="rush"><span>${e(r.rush.replace("{pct}",u.rush.pct).replace("{cut}",u.rush.cut))}</span></label>`:""}
        </div>
      </div>
      <div class="est-out" aria-live="polite">
        <p class="ticket-h">${e(r.result)}</p>
        <p class="est-big"><b data-v="each">\u2014</b> <span>${e(r.perPart)}</span></p>
        <dl class="lines">
          <div><dt>${e(r.setupL)}</dt><dd data-v="setup">\u2014</dd></div>
          <div><dt>${e(r.partsL)}</dt><dd data-v="parts">\u2014</dd></div>
          <div data-r="rush" hidden><dt>${e(r.rushL)}</dt><dd data-v="rush">\u2014</dd></div>
        </dl>
        <p class="total"><span>${e(r.total)}</span><b data-v="total">\u2014</b></p>
        <p class="ship">${g("truck",16)} <span data-v="ship">\u2014</span></p>
        <p class="hint" data-v="warn" hidden></p>
        <table class="breaks"><caption>${e(r.breaks)}</caption><thead><tr><th scope="col">${e(r.qtyH)}</th><th scope="col">${e(r.eachH)}</th><th scope="col">${e(r.totalH)}</th></tr></thead>
          <tbody data-breaks>${p.map(l=>`<tr data-q="${l}"><th scope="row">${l.toLocaleString("en-US")}</th><td>\u2014</td><td>\u2014</td></tr>`).join("")}</tbody></table>
        <a class="btn btn--accent btn--full" href="#rfq" data-use-est>${g("doc",16)} ${e(r.send)}</a>
        <p class="fine">${e(a(t.note)||r.note)}</p>
      </div>
    </form>
  </div>
</section>`}function Ee({site:t,t:n,L:a,url:c}){var o,m,f;let i=((o=t.certs)!=null?o:[]).filter(p=>a(p==null?void 0:p.name)),d=Ne(a(t.inspection)),s=((m=t.steps)!=null?m:[]).filter(p=>a(p==null?void 0:p.title)),r=((f=t.promises)!=null?f:[]).filter(p=>a(p==null?void 0:p.title));if(!i.length&&!s.length&&!r.length)return"";let h=n.quality;return`<section class="section" id="quality" aria-labelledby="ql-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(h.kicker)}</p><h2 id="ql-title" class="h2">${e(h.title)}</h2></div>
    ${i.length||d.length?`<div class="qual">
      ${i.length?`<ul class="certs">${i.map(p=>`<li>${g("shield",22)}<div><b>${e(a(p.name))}</b>${a(p.text)?`<p>${e(a(p.text))}</p>`:""}</div></li>`).join("")}</ul>`:""}
      ${d.length?`<div class="inspect"><p class="ticket-h">${e(h.inspect)}</p><ul>${d.map(p=>`<li>${g("check",16)} ${e(p)}</li>`).join("")}</ul></div>`:""}
    </div>`:""}
    ${s.length?`<ol class="steps">${s.map((p,u)=>`<li><span class="num">${String(u+1).padStart(2,"0")}</span><b>${e(a(p.title))}</b><p>${e(a(p.text))}</p></li>`).join("")}</ol>`:""}
    ${r.length?`<div class="promise">
      <img src="${e(P(c,t.qualityImage||"photos/inspect.webp"))}" alt="" width="1000" height="750" loading="lazy" sizes="${R.wide}">
      <ul>${r.map(p=>{var u;return`<li>${g((u=p.icon)!=null?u:"shield",24)}<div><b>${e(a(p.title))}</b><p>${e(a(p.text))}</p></div></li>`}).join("")}</ul>
    </div>`:""}
  </div>
</section>`}function Re({site:t,t:n,L:a,url:c}){var r,h;let i=((r=t.industries)!=null?r:[]).filter(o=>a(o==null?void 0:o.name)),d=((h=t.equipment)!=null?h:[]).filter(o=>a(o==null?void 0:o.name));if(!i.length&&!d.length)return"";let s=n.ind;return`<section class="section section--soft" id="industries" aria-labelledby="in-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(s.kicker)}</p><h2 id="in-title" class="h2">${e(s.title)}</h2></div>
    ${i.length?`<ul class="inds">${i.map(o=>`<li>${o.image?`<img src="${e(P(c,o.image))}" alt="" width="800" height="600" loading="lazy" sizes="${R.card}">`:""}<div><b>${e(a(o.name))}</b>${a(o.text)?`<p>${e(a(o.text))}</p>`:""}</div></li>`).join("")}</ul>`:""}
    ${d.length?`<div class="floor"><h3>${e(s.floor)}</h3><table class="equip"><thead><tr><th scope="col">${e(s.machine)}</th><th scope="col">${e(s.count)}</th><th scope="col">${e(s.spec)}</th></tr></thead><tbody>${d.map(o=>{var m,f;return`<tr><th scope="row">${e(a(o.name))}</th><td>${e(String((m=o.count)!=null?m:1))}</td><td>${e((f=a(o.spec))!=null?f:"")}</td></tr>`}).join("")}</tbody></table></div>`:""}
  </div>
</section>`}function Ve(t){var y;let{site:n,t:a,L:c,procs:i,channels:d,gform:s,market:r,contact:h}=t;if(!i.length)return"";let o=a.rfq,m=((y=n.materials)!=null?y:[]).filter(v=>(v==null?void 0:v.id)&&c(v.name)),f=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",p=a.orderText.replace(/\{\w+\}/g,"\u2026"),u=v=>d.map((x,w)=>{var M;return`<button type="submit" class="btn ${v!=null?v:w?"btn--line":"btn--accent"}" data-channel="${e(x)}" data-href="${e(F(x,h,p))}">${g(x,18)} ${e(x==="phone"?o.call:o.send.replace("{channel}",(M=a.via[x])!=null?M:x))}</button>`}).join("");return`<section class="section rfq-sec" id="rfq" aria-labelledby="q-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(o.kicker)}</p><h2 id="q-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <form class="quote" data-rfq novalidate${f} data-text="${e(a.orderText)}" data-subject="${e(o.subject)}" data-market="${e(`${r.id.toUpperCase()} \xB7 ${r.currency}`)}">
      <div class="q-main">
        <fieldset class="field"><legend><b>1</b> ${e(o.part)}</legend>
          <div class="row2">
            <label class="field"><span>${e(a.est.process)}</span><select name="proc">${i.map(v=>`<option value="${e(v.id)}">${e(c(v.name))}</option>`).join("")}<option value="other">${e(o.other)}</option></select></label>
            <label class="field"><span>${e(a.est.material)}</span><select name="mat">${m.map(v=>`<option value="${e(v.id)}">${e(c(v.name))}</option>`).join("")}<option value="other">${e(o.other)}</option></select></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(a.est.qty)}</span><input name="qty" type="number" min="1" max="1000000" value="100" inputmode="numeric"></label>
            <label class="field"><span>${e(o.need)}</span><input name="date" type="date" data-date></label>
          </div>
        </fieldset>
        <fieldset class="field"><legend><b>2</b> ${e(o.files)}</legend>
          <label class="field"><span>${e(o.link)}</span><input name="link" type="url" maxlength="300" placeholder="https://" inputmode="url"></label>
          <p class="hint">${g("lock",14)} ${e(o.linkHint)}</p>
          <label class="check"><input type="checkbox" name="nda"><span>${e(o.nda)}</span></label>
        </fieldset>
        <fieldset class="field"><legend><b>3</b> ${e(o.you)}</legend>
          <div class="row2">
            <label class="field"><span>${e(o.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(o.company)}</span><input name="company" autocomplete="organization" maxlength="100"></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(o.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
            <label class="field"><span>${e(o.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24"></label>
          </div>
          <label class="field"><span>${e(o.note2)}</span><textarea name="note" rows="3" maxlength="600" placeholder="${e(o.noteHint)}"></textarea></label>
        </fieldset>
      </div>
      <aside class="q-side">
        <div class="ticket">
          <p class="ticket-h">${e(o.summary)}</p>
          <dl class="lines">
            <div><dt>${e(a.est.process)}</dt><dd data-s="proc">\u2014</dd></div>
            <div><dt>${e(a.est.qty)}</dt><dd data-s="qty">\u2014</dd></div>
            <div><dt>${e(o.estL)}</dt><dd data-s="est">${e(o.noEst)}</dd></div>
            <div><dt>${e(o.shipL)}</dt><dd data-s="ship">\u2014</dd></div>
          </dl>
          <p class="hint" data-s="late" hidden>${e(o.late)}</p>
          <p class="fine">${e(o.fine)}</p>
        </div>
        <div class="order-fields">
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(o.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${g("doc",18)} ${e(o.submit)}</button>
          <p class="hint">${g("shield",14)} ${e(o.privacy)}</p>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${g(s?"check":"arrow",22)} ${e(s?o.done:o.stepTitle)}</p>
          <p>${e(s?o.doneText:o.stepText)}</p>
          <div class="buy">${u(s?"btn--line":void 0)}</div>
          ${s?"":`<button type="button" class="link" data-edit>${e(o.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </aside>
    </form>
  </div>
</section>`}function Be({site:t,t:n,L:a,lang:c}){let i=se(t,n,c,"btn btn--line"),d=ce(t);return t.showReviews===!1||!d.length&&!i?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(n.reviews.title)}</h2></div>
    ${pe(d,c,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(r,h)=>`<span class="${h<s.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(a(s.text))}</blockquote>
      <figcaption>${e(s.name)}${a(s.bought)?`<small>${e(a(s.bought))}</small>`:""}${de(s,c)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function Ae({site:t,t:n,L:a}){var i;let c=((i=t.faq)!=null?i:[]).filter(d=>a(d==null?void 0:d.q));return c.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${c.map((d,s)=>`<details${s===0?" open":""}><summary>${e(a(d.q))}</summary><p>${e(a(d.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Oe({site:t,t:n,L:a,channels:c,contact:i,tz:d}){var h,o;let s=encodeURIComponent((h=i.mapQuery)!=null?h:a(i.address)),r=m=>m.length===7?n.visit.everyDay:te(m,n.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(n.visit.title)}</h2>
      ${a(i.address)?`<p class="addr">${g("pin",18)} ${e(a(i.address))}</p>`:""}
      ${ie({...t,timezone:d},n)}
      ${((o=t.hours)!=null?o:[]).length?`<table class="hours"><tbody>${t.hours.map(m=>`<tr><th scope="row">${e(r(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${a(t.visitNote)?`<p class="areas">${e(a(t.visitNote))}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#rfq">${e(n.nav.quote)}</a>
        ${c.map(m=>{var f;return`<a class="btn btn--line" href="${e(F(m,i))}" ${oe(m)}>${g(m,18)} ${e((f=n.via[m])!=null?f:m)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${s}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Fe({site:t,t:n,L:a,market:c,contact:i}){var s;let d=Object.entries((s=t.social)!=null?s:{}).filter(([,r])=>r);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.legalName)?`<p class="muted small">${e(a(t.legalName))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${i.phone?`<li>${e(n.footer.sales)}: <a href="tel:${N(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${a(i.address)?`<li>${e(a(i.address))}</li>`:""}</ul></div>
    ${d.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${d.map(([r,h])=>`<li><a href="${e(h)}" target="_blank" rel="noopener">${e(r==="linkedin"?"LinkedIn":r==="youtube"?"YouTube":r[0].toUpperCase()+r.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${a(t.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(a(t.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${he(t,n,c.lang)}</div>
</footer>`}function He({site:t,market:n,L:a,abs:c,procs:i,contact:d}){var s;return{"@context":"https://schema.org","@type":"LocalBusiness",additionalType:"https://schema.org/Manufacturer",name:t.name,url:c(`${n.id}/`),description:a(t.intro),image:c(E(t.heroImage||"photos/hero.webp")),telephone:d.phone,email:d.email,address:{"@type":"PostalAddress",streetAddress:a(d.address)},openingHoursSpecification:ae((s=t.hours)!=null?s:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:t.name,itemListElement:i.map(r=>({"@type":"Offer",itemOffered:{"@type":"Service",name:a(r.name)}}))}}}var Ie=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{tt as renderSite,Se as unitsOf};
