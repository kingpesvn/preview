var fe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>fe[n]);function U(t,n,a="vi"){var i,s,r;return t==null?"":typeof t!="object"?String(t):(r=(s=(i=t[n])!=null?i:t[a])!=null?s:Object.values(t)[0])!=null?r:""}var ve={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},P=t=>{var n;return(n=ve[t])!=null?n:"en-US"};function be(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function T(t,n){var i,s;if(n.default)return t.basePrice;let a=(s=(i=t.prices)==null?void 0:i[n.id])!=null?s:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:be(t.basePrice*n.rate,n.rounding)}var ye=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function X(t,n){let a={style:"currency",currency:n.currency};return ye.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(P(n.lang),a).format(t)}function Q(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var $e=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,D=(t,n)=>{let a=$e(n);return a==null?n:t(a)},C=(t="")=>String(t).replace(/\D/g,"");function G(t,n,a=""){switch(t){case"phone":return`tel:${C(n.phone)}`;case"zalo":return`https://zalo.me/${C(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${C(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var W=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,xe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ee(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let i={};for(let[s,r]of n.searchParams){if(!/^entry\.\d+$/.test(s))continue;let l=r.trim().replace(/^\{|\}$/g,"").toLowerCase();xe.includes(l)&&(i[l]=s)}return Object.keys(i).length?i.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:i}:{error:"no-phone"}:{error:"no-fields"}}var q={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ke={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(t,n=20,a="")=>{var i;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(i=ke[t])!=null?i:""}</svg>`},H=[1,2,3,4,5,6,0],Me=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function _(t,n){let a=t.map(s=>H.indexOf(s)).sort((s,r)=>s-r);return a.every((s,r)=>r===0||s===a[r-1]+1)&&a.length>2?`${n[H[a[0]]]} \u2013 ${n[H[a.at(-1)]]}`:a.map(s=>n[H[s]]).join(", ")}var ae=t=>t.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(a=>Me[a]),opens:n.open,closes:n.close}));function K(t){var a,i;return(i=(a=new Intl.NumberFormat(P(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:a.value)!=null?i:t.currency}var ne=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',oe=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,re=(t,n)=>{var a;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((a=t.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${e(n.visit.open)}" data-closed="${e(n.visit.closed)}" hidden></p>`},te={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},we=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Se=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&we.test(a.hostname)?a.href:""}catch{return""}},ie=(t,n,a,i="btn btn--line")=>{var l;let s=Se(t);if(!s)return"";let r=typeof n.reviews=="object"&&((l=n.reviews)==null?void 0:l.google)||te[a]||te.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${i}" href="${e(s)}" target="_blank" rel="noopener">${g("star",16)} ${e(r)}</a></p>`},I={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},se={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},le=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function ce(t,n){var r,l,d;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((r=t==null?void 0:t.date)!=null?r:"").trim());if(!a)return"";let i=new Date(Date.UTC(+a[1],+a[2]-1,+((l=a[3])!=null?l:1)));if(Number.isNaN(i.getTime()))return"";let s=new Intl.DateTimeFormat((d=se[n])!=null?d:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(i);return`<time class="rv-date" datetime="${e(t.date)}">${e(s)}</time>`}function De(t,n){var l,d;let a=t.filter(c=>c.rating>=1&&c.rating<=5);if(a.length<2)return"";let i=a.reduce((c,h)=>c+Number(h.rating),0)/a.length,s=(l=I[n])!=null?l:I.en,r=new Intl.NumberFormat((d=se[n])!=null?d:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(i);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${r}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(t.length)))}</span></p>`}function pe(t,n,a,i){var l;if(!t.length)return"";let s=(l=I[n])!=null?l:I.en,r=d=>`<button type="button" class="rv-btn" data-rv-${d} aria-label="${e(d==="prev"?s.prev:s.next)}">${g("arrow",18,d==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${De(t,n)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(i).join("")}</div>
      <div class="rv-nav" hidden>${r("prev")}${r("next")}</div>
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
upd()}})()<\/script>`;var de=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function he({site:t,markets:n,url:a,abs:i}){var l;let s=(l=n.find(d=>d.default))!=null?l:n[0],r=n.map(d=>({id:d.id,lang:d.lang,country:d.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${i(`${s.id}/`)}">
${n.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${i(`${d.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(r)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(d=>`<a href="${a(`${d.id}/`)}">${e(d.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var ze="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800&family=Public+Sans:wght@400;500;600;700&display=swap";var ue=t=>String(t!=null?t:"").split(/\n\s*\n/).map(n=>n.trim()).filter(Boolean),me=t=>{let n=/^(\d{1,2}):(\d{2})$/.exec(String(t!=null?t:""));return n?+n[1]*60+ +n[2]:null};function Pe(t,n){var a;return((a=t.products)!=null?a:[]).map(i=>{var l,d,c;let s=((l=i.goal)==null?void 0:l.basePrice)!=null?T(i.goal,n):null;if(s==null||s<=0)return null;let r=((d=i.raised)==null?void 0:d.basePrice)!=null&&(c=T(i.raised,n))!=null?c:0;return{...i,goalP:s,raisedP:r,pct:Math.floor(r/s*100)}}).filter(Boolean)}function Te(t,n){var i,s;let a=(i=t==null?void 0:t.prices)==null?void 0:i[n.id];return Array.isArray(a)&&a.length?a.map(Number).filter(r=>r>0):((s=t==null?void 0:t.amounts)!=null?s:[25,50,100,250]).map(r=>T({basePrice:Number(r)},n)).filter(r=>r>0)}function rt({site:t,catalog:n,i18n:a,template:i,basePath:s="/",siteUrl:r=t.domain}){let l=Q(s),d=o=>new URL(l(o),r).href,c=n.markets,h=ee(t.bookingForm),p=h&&!h.error?h:null,v=c.map(o=>{var E,A,L,V,B,O,m,$,z,F,Z,Y;let f=o.lang,M=(A=(E=a[f])!=null?E:a.en)!=null?A:a.vi,x=w=>U(w,f,"en"),u=(V=(L=t.bookingChannels)==null?void 0:L[o.id])!=null?V:["phone","email"],b=w=>Number.isInteger(w)?new Intl.NumberFormat(P(f),{style:"currency",currency:o.currency,maximumFractionDigits:0}).format(w):X(w,o),k={...(B=t.contact)!=null?B:{},...(m=(O=t.branches)==null?void 0:O[o.id])!=null?m:{}},S=(Z=(F=(z=($=t.branches)==null?void 0:$[o.id])==null?void 0:z.timezone)!=null?F:t.timezone)!=null?Z:"America/Los_Angeles",N=Pe(n,o),j=((Y=n.categories)!=null?Y:[]).filter(w=>x(w==null?void 0:w.name)&&N.some(ge=>ge.category===w.id)),y={site:t,catalog:n,market:o,markets:c,lang:f,t:M,L:x,url:l,abs:d,channels:u,money:b,template:i,gform:p,contact:k,tz:S,camps:N,progs:j};return{path:`${o.id}/index.html`,html:je(y)}});return v.push({path:"index.html",html:he({site:t,markets:c,url:l,abs:d})}),v}var J=(t,n)=>t.coverImage?D(n,t.coverImage):n("assets/photos/cover.webp");function je(t){var u,b,k,S,N,j;let{site:n,market:a,markets:i,lang:s,t:r,L:l,url:d,abs:c,contact:h,tz:p}=t,v=`${n.name} \xB7 ${l(n.tagline)}`,o=(u=n.theme)!=null?u:{},f=["primary","ink","bg","surface","soft","accent"].filter(y=>o[y]).map(y=>`--${y}:${o[y]}`).join(";"),M=(b=i.find(y=>y.default))!=null?b:i[0],x=i.map(y=>({id:y.id,lang:y.lang,country:y.country,currency:y.currency,href:d(`${y.id}/`)}));return`<!doctype html>
<html lang="${e(s)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(l(n.intro))}">
<link rel="canonical" href="${c(`${a.id}/`)}">
${i.map(y=>`<link rel="alternate" hreflang="${e(y.lang)}-${e(y.country)}" href="${c(`${y.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${M.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(l(n.intro))}">
<meta property="og:url" content="${c(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(new URL(J(n,d),c("")).href)}">
<meta name="theme-color" content="${e((k=o.bg)!=null?k:"#F4F0E8")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${ze}">
<link rel="stylesheet" href="${d("assets/style.css")}">
<style>:root{${f}}</style>
<noscript><style>.give-out,.spend-yours,.days-left,.shift-dates{display:none}</style></noscript>
${W(Ie(t))}${((S=n.faq)!=null?S:[]).length?W(Ue(t)):""}
<script src="${d("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(x))}' data-tz="${e(p)}" data-lang="${e(s)}" data-wa="${e(C((N=h.whatsapp)!=null?N:""))}" data-email="${e((j=h.email)!=null?j:"")}" data-copied="${e(r.copied)}" data-money='${e(JSON.stringify({locale:P(s),currency:a.currency}))}'>
<a class="skip" href="#main">${e(r.skip)}</a>
${oe(r)}
${qe(t)}
<main id="main">
${[Re,Ee,Ae,Le,Ve,Be,Oe,Fe,Ge].map(y=>y(t)).join(`
`)}
</main>
${He(t)}
<nav class="dock" aria-label="${e(r.nav.give)}">
  <a href="#campaigns">${g("list",20)}<span>${e(r.nav.campaigns)}</span></a>
  <a class="primary" href="#give">${g("heart",20)}<span>${e(r.nav.give)}</span></a>
</nav>
</body>
</html>
`}var Ce=t=>[["#campaigns",t.nav.campaigns],["#give",t.nav.give],["#spending",t.nav.spending],["#stories",t.nav.stories],["#volunteer",t.nav.volunteer],["#visit",t.nav.visit]];function qe({site:t,market:n,markets:a,t:i,L:s,url:r,lang:l}){let d=Ce(i);return`<header class="mast">
  <div class="wrap mast-top">
    <p class="mast-date" data-today data-lang="${e(P(l))}"></p>
    ${s(t.issue)?`<p class="mast-issue">${e(s(t.issue))}</p>`:""}
    <div class="mast-end">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(i.market.label)}">${g("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(K(n))}</span></span></summary>
        <ul>${a.map(c=>`<li><a href="${r(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===n.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm" href="#give">${g("heart",16)} ${e(i.nav.give)}</a>
    </div>
  </div>
  <div class="wrap mast-name"><a href="${r(`${n.id}/`)}">${t.logo?`<img src="${e(D(r,t.logo))}" alt="" width="56" height="56">`:""}<span>${e(t.name)}</span></a></div>
  <nav class="wrap mast-nav" aria-label="Menu">${d.map(([c,h],p)=>`<a href="${c}"><b>${String(p+1).padStart(2,"0")}</b> ${e(h)}</a>`).join("")}</nav>
  <details class="mnav wrap">
    <summary>${g("menu",20)} ${e(i.nav.openMenu)}</summary>
    <nav aria-label="Menu">${d.map(([c,h],p)=>`<a href="${c}"><b>${String(p+1).padStart(2,"0")}</b> ${e(h)}</a>`).join("")}</nav>
  </details>
</header>`}function Re({site:t,t:n,L:a,url:i,market:s}){var d,c,h;let r=a((c=(d=t.branches)==null?void 0:d[s.id])==null?void 0:c.kicker)||a(t.heroKicker),l=((h=t.stats)!=null?h:[]).filter(p=>(p==null?void 0:p.value)&&a(p.label));return`<section class="cover">
  <div class="wrap cover-in">
    <figure class="cover-fig">
      <img src="${e(J(t,i))}" alt="${e(a(t.coverAlt)||"")}" width="1600" height="1000" fetchpriority="high">
      ${a(t.coverCaption)?`<figcaption>${e(a(t.coverCaption))}</figcaption>`:""}
    </figure>
    <div class="cover-copy">
      ${r?`<p class="kicker">${e(r)}</p>`:""}
      <h1>${e(a(t.tagline))}</h1>
      ${a(t.intro)?`<p class="lead dropcap">${e(a(t.intro))}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent btn--lg" href="#give">${g("heart",18)} ${e(n.cover.give)}</a>
        <a class="link" href="#campaigns">${e(n.cover.campaigns)} ${g("arrow",16)}</a>
      </div>
    </div>
    ${l.length?`<aside class="inside" aria-label="${e(n.cover.inside)}">
      <p class="inside-h">${e(n.cover.inside)}</p>
      <ul>${l.map(p=>`<li><b>${e(p.value)}</b><span>${e(a(p.label))}</span></li>`).join("")}</ul>
      ${a(t.statsNote)?`<p class="small muted">${e(a(t.statsNote))}</p>`:""}
    </aside>`:""}
  </div>
</section>`}var R=(t,n,a,i,s)=>`<header class="sec-head"><p class="sec-no">${t}</p><div><p class="kicker">${e(n)}</p><h2 id="${i}" class="h2">${e(a)}</h2>${s?`<p class="lead">${e(s)}</p>`:""}</div></header>`;function Ee(t){var v;let{t:n,L:a,url:i,money:s,camps:r,progs:l,catalog:d}=t;if(!r.length)return"";let c=n.camp,h=(v=r.find(o=>o.featured))!=null?v:r[0],p=(o,f)=>{var x,u,b;let M=((x=d.categories)!=null?x:[]).find(k=>k.id===o.category);return`<article class="camp${f?" camp--big":""}" data-prog="${e((u=o.category)!=null?u:"")}">
    ${o.image?`<img src="${e(D(i,o.image))}" alt="" width="1200" height="800" loading="lazy" sizes="${f?q.wide:q.card}">`:""}
    <div class="camp-body">
      <p class="camp-tag">${M?`${g((b=M.icon)!=null?b:"heart",14)} ${e(a(M.name))}`:""}${a(o.place)?` \xB7 ${e(a(o.place))}`:""}</p>
      <h3>${e(a(o.name))}</h3>
      ${a(o.description)?`<p class="camp-text">${e(a(o.description))}</p>`:""}
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,o.pct)}" aria-label="${e(c.funded.replace("{n}",o.pct))}"><i style="width:${Math.min(100,o.pct)}%"></i></div>
      <p class="camp-nums"><b>${e(s(o.raisedP))}</b> ${e(c.of.replace("{goal}",s(o.goalP)))} \xB7 ${e(c.funded.replace("{n}",o.pct))}</p>
      <p class="camp-meta">${o.donors?`${g("users",14)} ${e(c.donors.replace("{n}",o.donors))}`:""}${o.ends?` <span class="days-left" data-ends="${e(o.ends)}"></span> <noscript>${e(c.endsOn.replace("{date}",o.ends))}</noscript>`:""}</p>
      <a class="btn ${f?"btn--accent":"btn--line"}" href="#give" data-give="${e(o.id)}">${e(o.pct>=100?c.extra:c.give)}</a>
    </div>
  </article>`};return`<section class="sec" id="campaigns" aria-labelledby="camp-title">
  <div class="wrap">
    ${R("01",c.kicker,c.title,"camp-title",c.text)}
    ${l.length>1?`<div class="chips" role="group" aria-label="${e(c.filter)}" data-progs><button type="button" class="chip is-on" data-prog-pick="">${e(c.all)}</button>${l.map(o=>{var f;return`<button type="button" class="chip" data-prog-pick="${e(o.id)}">${g((f=o.icon)!=null?f:"heart",14)} ${e(a(o.name))}</button>`}).join("")}</div>`:""}
    <div class="camps" data-l='${e(JSON.stringify({left:c.left,last:c.last,ended:c.ended}))}'>
      ${p(h,!0)}
      ${r.filter(o=>o!==h).map(o=>p(o,!1)).join("")}
    </div>
  </div>
</section>`}function Ae(t){var E,A,L,V,B,O;let{site:n,t:a,L:i,url:s,money:r,market:l,camps:d,gform:c,channels:h,contact:p}=t,v=(E=n.give)!=null?E:{},o=a.give,f=Te(v,l),M=((A=n.impacts)!=null?A:[]).map(m=>{var $,z;return{c:T(($=m.cost)!=null?$:{},l),t:i(m.text),i:(z=m.icon)!=null?z:"heart"}}).filter(m=>m.c>0&&m.t),x=v.fee&&Number(v.fee.pct)>0?{pct:Number(v.fee.pct),fixed:v.fee.fixed&&(L=T({basePrice:Number(v.fee.fixed)},l))!=null?L:0}:null,u=((V=v.accounts)!=null?V:[]).filter(m=>(m==null?void 0:m.number)&&(!m.markets||m.markets.includes(l.id))),b=c?` data-gform="${e(c.action)}" data-gmap='${e(JSON.stringify(c.fields))}'`:"",k=a.giveText.replace(/\{\w+\}/g,"\u2026"),S=m=>h.map(($,z)=>{var F;return`<button type="submit" class="btn ${m!=null?m:z?"btn--line":"btn--accent"}" data-channel="${e($)}" data-href="${e(G($,p,k))}">${g($,18)} ${e($==="phone"?o.call:o.send.replace("{channel}",(F=a.via[$])!=null?F:$))}</button>`}).join(""),N={imp:M,fee:x,mid:(B=f[Math.min(1,f.length-1)])!=null?B:50},j={once:o.onceL,monthly:o.monthlyL,year:o.year,match:o.matchL,total:o.total,fee:o.feeL,can:o.can,none:o.none,btn:o.btn,perMonth:o.perMonth},y=String((O=v.url)!=null?O:"").trim();return`<section class="sec sec--paper" id="give" aria-labelledby="give-title">
  <div class="wrap">
    ${R("02",o.kicker,o.title,"give-title",i(v.text)||o.text)}
    <div class="give">
      <form class="calc" data-calc data-d='${e(JSON.stringify(N))}' data-l='${e(JSON.stringify(j))}' onsubmit="return false">
        <label class="field"><span>${e(o.to)}</span><select name="to"><option value="">${e(o.general)}</option>${d.map(m=>`<option value="${e(m.id)}">${e(i(m.name))}</option>`).join("")}</select></label>
        ${v.monthly===!1?"":`<fieldset class="field"><legend>${e(o.how)}</legend><div class="seg"><label><input type="radio" name="freq" value="once" checked><span>${e(o.once)}</span></label><label><input type="radio" name="freq" value="monthly"><span>${e(o.monthly)}</span></label></div></fieldset>`}
        <fieldset class="field"><legend>${e(o.amount)}</legend><div class="amts">${f.map((m,$)=>`<label class="amt"><input type="radio" name="amt" value="${m}"${$===Math.min(1,f.length-1)?" checked":""}><span>${e(r(m))}</span></label>`).join("")}
          <label class="amt amt--other"><input type="radio" name="amt" value="other"><span>${e(o.other)}</span></label></div>
          <input class="other-in" name="other" type="number" min="1" step="1" inputmode="numeric" placeholder="${e(K(l))}" aria-label="${e(o.other)}" hidden></fieldset>
        ${v.match===!1?"":`<label class="field"><span>${e(o.match)}</span><select name="match"><option value="0">${e(o.noMatch)}</option><option value="1">1:1</option><option value="2">2:1</option></select></label>`}
        ${x?`<label class="tick"><input type="checkbox" name="fee"> <span>${e(o.cover)}</span></label>`:""}
        <div class="give-out" aria-live="polite">
          <p class="out-l" data-o="head">\u2014</p>
          <p class="out-big" data-o="big">\u2014</p>
          <p class="small" data-o="sub"></p>
          <ul class="can" data-o="can"></ul>
          <p class="small muted">${e(i(n.impactNote)||o.impactNote)}</p>
        </div>
      </form>
      <div class="ways">
        ${y?`<div class="way"><p class="way-h">${g("card",18)} ${e(o.online)}</p><p class="small muted">${e(o.onlineText)}</p><a class="btn btn--accent btn--lg btn--full" href="${e(y)}" target="_blank" rel="noopener" data-give-btn>${g("heart",18)} <span data-o="btn">${e(o.onlineBtn)}</span></a></div>`:""}
        ${u.length?`<div class="way"><p class="way-h">${g("home",18)} ${e(o.bank)}</p>${u.map(m=>`<div class="acc">
          ${m.qr?`<img src="${e(D(s,m.qr))}" alt="${e(o.qr)}" width="160" height="160" loading="lazy">`:""}
          <div><p class="acc-bank">${e(i(m.bank)||m.bank||"")}</p><p class="acc-no">${e(m.number)}</p>${m.holder?`<p class="small muted">${e(m.holder)}</p>`:""}
          <button type="button" class="btn btn--line btn--sm" data-copy="${e(String(m.number).replace(/\s+/g,""))}" data-done-label="${e(a.copied)}">${e(o.copy)}</button></div>
        </div>`).join("")}</div>`:""}
        <form class="way pledge" data-pledge novalidate${b} data-text="${e(a.giveText)}" data-market="${e(`${l.id.toUpperCase()} \xB7 ${l.currency}`)}">
          <p class="way-h">${g("doc",18)} ${e(o.tell)}</p>
          <p class="small muted">${e(o.tellText)}</p>
          <div class="order-fields">
            <div class="row2">
              <label class="field"><span>${e(o.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
              <label class="field"><span>${e(o.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
            </div>
            <label class="field"><span>${e(o.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24"></label>
            <label class="field"><span>${e(o.note)}</span><input name="note" maxlength="300" placeholder="${e(o.noteHint)}"></label>
            <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
            <p class="form-err" data-err hidden>${e(o.required)}</p>
            <button class="btn btn--primary btn--full" type="submit" data-submit>${g("check",18)} ${e(o.submit)}</button>
          </div>
          <div class="done" data-done hidden tabindex="-1">
            <p class="done-title">${g(c?"check":"arrow",20)} ${e(c?o.done:o.stepTitle)}</p>
            <p>${e(c?o.doneText:o.stepText)}</p>
            <div class="buy">${S(c?"btn--line":void 0)}</div>
            ${c?"":`<button type="button" class="link" data-edit>${e(o.edit)}</button>`}
          </div>
          <p class="form-msg" role="status" hidden></p>
        </form>
        ${i(n.taxNote)?`<p class="tax">${g("shield",16)} ${e(i(n.taxNote))}</p>`:""}
      </div>
    </div>
  </div>
</section>`}function Le({site:t,t:n,L:a,money:i,market:s}){var p,v;let r=((p=t.spending)!=null?p:[]).filter(o=>a(o==null?void 0:o.label)&&Number(o.pct)>0);if(!r.length)return"";let l=n.spend,d=r.reduce((o,f)=>o+Number(f.pct),0),c=T({basePrice:100},s),h=((v=t.reports)!=null?v:[]).filter(o=>(o==null?void 0:o.url)&&(a(o.title)||o.year));return`<section class="sec" id="spending" aria-labelledby="sp-title">
  <div class="wrap">
    ${R("03",l.kicker,l.title,"sp-title",a(t.spendingNote)||l.text)}
    <div class="spend">
      <div>
        <div class="stack" role="img" aria-label="${e(r.map(o=>`${a(o.label)} ${o.pct}%`).join(", "))}">${r.map((o,f)=>`<i class="c${f%5}" style="width:${Number(o.pct)/d*100}%"></i>`).join("")}</div>
        <ol class="legend" data-spend data-pcts='${e(JSON.stringify(r.map(o=>Number(o.pct)/d)))}' data-l="${e(l.yours)}">${r.map((o,f)=>`<li><i class="c${f%5}"></i><span>${e(a(o.label))}</span><b>${e(String(o.pct))}%</b><em data-sp="${f}">${e(i(Math.round(Number(o.pct)/d*c*100)/100))}</em></li>`).join("")}</ol>
        <p class="small muted spend-yours" data-spend-head>${e(l.per.replace("{amount}",i(c)))}</p>
      </div>
      ${h.length?`<aside class="reports"><p class="way-h">${g("doc",18)} ${e(l.reports)}</p><ul>${h.map(o=>{var f;return`<li><a href="${e(o.url)}" target="_blank" rel="noopener"><b>${e(String((f=o.year)!=null?f:""))}</b> ${e(a(o.title)||"")} ${g("arrow",14)}</a></li>`}).join("")}</ul></aside>`:""}
    </div>
  </div>
</section>`}function Ve({site:t,t:n,L:a,url:i}){var c;let s=((c=t.stories)!=null?c:[]).filter(h=>a(h==null?void 0:h.title));if(!s.length)return"";let[r,...l]=s,d=ue(a(r.text));return`<section class="sec sec--ink" id="stories" aria-labelledby="st-title">
  <div class="wrap">
    ${R("04",n.stories.kicker,n.stories.title,"st-title")}
    <article class="feature">
      ${r.image?`<img src="${e(D(i,r.image))}" alt="" width="1200" height="800" loading="lazy" sizes="${q.wide}">`:""}
      <div class="feature-body">
        <p class="kicker">${e(a(r.kicker)||"")}${a(r.place)?` \xB7 ${e(a(r.place))}`:""}</p>
        <h3>${e(a(r.title))}</h3>
        <div class="cols">${d.map((h,p)=>`<p${p===0?' class="dropcap"':""}>${e(h)}</p>`).join("")}${a(r.quote)?`<blockquote class="pull">\u201C${e(a(r.quote))}\u201D</blockquote>`:""}</div>
      </div>
    </article>
    ${l.length?`<div class="briefs">${l.map(h=>`<article class="brief">
      ${h.image?`<img src="${e(D(i,h.image))}" alt="" width="1200" height="800" loading="lazy" sizes="${q.card}">`:""}
      <p class="kicker">${e(a(h.kicker)||"")}${a(h.place)?` \xB7 ${e(a(h.place))}`:""}</p>
      <h3>${e(a(h.title))}</h3>
      ${ue(a(h.text)).slice(0,2).map(p=>`<p>${e(p)}</p>`).join("")}
      ${a(h.quote)?`<blockquote>\u201C${e(a(h.quote))}\u201D</blockquote>`:""}
    </article>`).join("")}</div>`:""}
  </div>
</section>`}function Be(t){var x;let{site:n,t:a,L:i,url:s,gform:r,channels:l,market:d,contact:c}=t,h=((x=n.shifts)!=null?x:[]).filter(u=>{var b;return i(u==null?void 0:u.title)&&me(u.start)!=null&&me(u.end)!=null&&(!((b=u.markets)!=null&&b.length)||u.markets.includes(d.id))});if(!h.length)return"";let p=a.vol,v=r?` data-gform="${e(r.action)}" data-gmap='${e(JSON.stringify(r.fields))}'`:"",o=a.volText.replace(/\{\w+\}/g,"\u2026"),f=u=>l.map((b,k)=>{var S;return`<button type="submit" class="btn ${u!=null?u:k?"btn--line":"btn--accent"}" data-channel="${e(b)}" data-href="${e(G(b,c,o))}">${g(b,18)} ${e(b==="phone"?p.call:p.send.replace("{channel}",(S=a.via[b])!=null?S:b))}</button>`}).join(""),M=h.map((u,b)=>{var k;return{i:b,n:i(u.title),p:i(u.place)||"",d:((k=u.days)!=null?k:[]).map(Number),s:u.start,e:u.end,spots:Number(u.spots)||0,age:Number(u.minAge)||0}});return`<section class="sec" id="volunteer" aria-labelledby="vol-title">
  <div class="wrap">
    ${R("05",p.kicker,p.title,"vol-title",i(n.volunteerText)||p.text)}
    <div class="vol">
      <div>
        ${n.volunteerImage?`<img class="vol-img" src="${e(D(s,n.volunteerImage))}" alt="" width="1200" height="800" loading="lazy" sizes="${q.wide}">`:""}
        <ul class="shifts">${h.map(u=>{var b;return`<li><p class="sh-h"><b>${e(i(u.title))}</b><span>${e(_(((b=u.days)!=null?b:[]).map(Number),a.days))} \xB7 ${e(u.start)}\u2013${e(u.end)}</span></p>
          <p class="small muted">${e([i(u.place),u.minAge?p.age.replace("{n}",u.minAge):"",u.spots?p.spots.replace("{n}",u.spots):""].filter(Boolean).join(" \xB7 "))}</p>
          ${i(u.text)?`<p class="small">${e(i(u.text))}</p>`:""}</li>`}).join("")}</ul>
      </div>
      <form class="vol-form" data-vol novalidate${v} data-text="${e(a.volText)}" data-market="${e(`${d.id.toUpperCase()}`)}" data-d='${e(JSON.stringify(M))}' data-weeks="${Number(n.shiftWeeks)||3}" data-l='${e(JSON.stringify({age:p.age,spots:p.spots,none:p.noDates}))}'>
        <p class="way-h">${g("calendar",18)} ${e(p.pick)}</p>
        <div class="shift-dates" data-dates role="radiogroup" aria-label="${e(p.pick)}"></div>
        <noscript><label class="field"><span>${e(p.when)}</span><input name="when" maxlength="80"></label></noscript>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(p.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(p.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24"></label>
          </div>
          <div class="row2">
            <label class="field"><span>${e(p.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
            <label class="field"><span>${e(p.people)}</span><input name="qty" type="number" min="1" max="20" value="1" inputmode="numeric"></label>
          </div>
          <label class="tick"><input type="checkbox" name="ageOk"> <span data-age-label>${e(p.ageOk)}</span></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(p.required)}</p>
          <button class="btn btn--primary btn--full" type="submit" data-submit>${g("check",18)} ${e(p.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${g(r?"check":"arrow",20)} ${e(r?p.done:p.stepTitle)}</p>
          <p>${e(r?p.doneText:p.stepText)}</p>
          <div class="buy">${f(r?"btn--line":void 0)}</div>
          ${r?"":`<button type="button" class="link" data-edit>${e(p.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
  </div>
</section>`}function Oe({site:t,t:n,L:a,lang:i}){let s=ie(t,n,i,"btn btn--line"),r=le(t);return t.showReviews===!1||!r.length&&!s?"":`<section class="sec sec--paper" aria-labelledby="rev-title">
  <div class="wrap">
    <h2 id="rev-title" class="h2 center">${e(n.reviews.title)}</h2>
    ${pe(r,i,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(d,c)=>`<span class="${c<l.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(a(l.text))}</blockquote>
      <figcaption>${e(l.name)}${a(l.bought)?`<small>${e(a(l.bought))}</small>`:""}${ce(l,i)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}function Fe({site:t,t:n,L:a}){var s;let i=((s=t.faq)!=null?s:[]).filter(r=>a(r==null?void 0:r.q));return i.length?`<section class="sec" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${i.map((r,l)=>`<details${l===0?" open":""}><summary>${e(a(r.q))}</summary><p>${e(a(r.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ge({site:t,t:n,L:a,channels:i,contact:s,tz:r}){var c,h;let l=encodeURIComponent((c=s.mapQuery)!=null?c:a(s.address)),d=p=>p.length===7?n.visit.everyDay:_(p,n.days);return`<section class="sec sec--paper" id="visit" aria-labelledby="vi-title">
  <div class="wrap">
    ${R("06",n.visit.kicker,n.visit.title,"vi-title")}
    <div class="visit">
      <div class="visit-info">
        ${a(s.address)?`<p class="addr">${g("pin",18)} ${e(a(s.address))}</p>`:""}
        ${re({...t,timezone:r},n)}
        ${((h=t.hours)!=null?h:[]).length?`<table class="hours"><tbody>${t.hours.map(p=>`<tr><th scope="row">${e(d(p.days))}</th><td>${e(p.open)} \u2013 ${e(p.close)}</td></tr>`).join("")}</tbody></table>`:""}
        <div class="actions">
          <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${l}" target="_blank" rel="noopener">${e(n.visit.directions)} ${g("arrow",16)}</a>
          ${i.map(p=>{var v;return`<a class="btn btn--line" href="${e(G(p,s))}" ${ne(p)}>${g(p,18)} ${e((v=n.via[p])!=null?v:p)}</a>`}).join("")}
        </div>
      </div>
      <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${l}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div>
  </div>
</section>`}function He({site:t,t:n,L:a,market:i,contact:s}){var l;let r=Object.entries((l=t.social)!=null?l:{}).filter(([,d])=>d);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.legal)?`<p class="small muted">${e(a(t.legal))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${s.phone?`<li><a href="tel:${C(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${a(s.address)?`<li>${e(a(s.address))}</li>`:""}</ul></div>
    ${r.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${r.map(([d,c])=>`<li><a href="${e(c)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${de(t,n,i.lang)}</div>
</footer>`}function Ie({site:t,market:n,L:a,abs:i,url:s,contact:r}){var l;return{"@context":"https://schema.org","@type":"NGO",name:t.name,url:i(`${n.id}/`),description:a(t.intro),image:new URL(J(t,s),i("")).href,telephone:r.phone,email:r.email,address:{"@type":"PostalAddress",streetAddress:a(r.address)},...t.ein?{taxID:t.ein}:{},openingHoursSpecification:ae((l=t.hours)!=null?l:[])}}var Ue=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{Te as amountsFor,Pe as campaignsFor,rt as renderSite};
