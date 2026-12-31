var ce={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>ce[t]);function L(a,t,n="vi"){var s,r,c;return a==null?"":typeof a!="object"?String(a):(c=(r=(s=a[t])!=null?s:a[n])!=null?r:Object.values(a)[0])!=null?c:""}var le={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},R=a=>{var t;return(t=le[a])!=null?t:"en-US"};function pe(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function B(a,t){var s,r;if(t.default)return a.basePrice;let n=(r=(s=a.prices)==null?void 0:s[t.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:pe(a.basePrice*t.rate,t.rounding)}var de=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function G(a,t){let n={style:"currency",currency:t.currency};return de.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(R(t.lang),n).format(a)}function I(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var A=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,P=(a,t)=>{let n=A(t);return n==null?t:a(n)},q=(a="")=>String(a).replace(/\D/g,"");function F(a,t,n=""){switch(a){case"phone":return`tel:${q(t.phone)}`;case"zalo":return`https://zalo.me/${q(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${q(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var H=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,he=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function W(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let s={};for(let[r,c]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let i=c.trim().replace(/^\{|\}$/g,"").toLowerCase();he.includes(i)&&(s[i]=r)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var ue={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},g=(a,t=20,n="")=>{var s;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(s=ue[a])!=null?s:""}</svg>`},O=[1,2,3,4,5,6,0],me=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function _(a,t){let n=a.map(r=>O.indexOf(r)).sort((r,c)=>r-c);return n.every((r,c)=>c===0||r===n[c-1]+1)&&n.length>2?`${t[O[n[0]]]} \u2013 ${t[O[n.at(-1)]]}`:n.map(r=>t[O[r]]).join(", ")}var K=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>me[n]),opens:t.open,closes:t.close}));function J(a){var n,s;return(s=(n=new Intl.NumberFormat(R(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?s:a.currency}var Z=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',Y=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,Q=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},U={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ge=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,fe=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&ge.test(n.hostname)?n.href:""}catch{return""}},X=(a,t,n,s="btn btn--line")=>{var i;let r=fe(a);if(!r)return"";let c=typeof t.reviews=="object"&&((i=t.reviews)==null?void 0:i.google)||U[n]||U.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(r)}" target="_blank" rel="noopener">${g("star",16)} ${e(c)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ee={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},te=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ae(a,t){var c,i,o;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((c=a==null?void 0:a.date)!=null?c:"").trim());if(!n)return"";let s=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(s.getTime()))return"";let r=new Intl.DateTimeFormat((o=ee[t])!=null?o:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function ve(a,t){var i,o;let n=a.filter(l=>l.rating>=1&&l.rating<=5);if(n.length<2)return"";let s=n.reduce((l,h)=>l+Number(h.rating),0)/n.length,r=(i=V[t])!=null?i:V.en,c=new Intl.NumberFormat((o=ee[t])!=null?o:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${g("star",18)}</span><strong>${c}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function ne(a,t,n,s){var i;if(!a.length)return"";let r=(i=V[t])!=null?i:V.en,c=o=>`<button type="button" class="rv-btn" data-rv-${o} aria-label="${e(o==="prev"?r.prev:r.next)}">${g("arrow",18,o==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ve(a,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(s).join("")}</div>
      <div class="rv-nav" hidden>${c("prev")}${c("next")}</div>
    </div>${be}`}var be=`<style>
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
upd()}})()<\/script>`;var oe=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function re({site:a,markets:t,url:n,abs:s}){var i;let r=(i=t.find(o=>o.default))!=null?i:t[0],c=t.map(o=>({id:o.id,lang:o.lang,country:o.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${s(`${r.id}/`)}">
${t.map(o=>`<link rel="alternate" hreflang="${e(o.lang)}-${e(o.country)}" href="${s(`${o.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(c)}, root = ${JSON.stringify(n(""))};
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
`}var ye="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Public+Sans:wght@400;500;600;700&display=swap",se={mount:"monitor",assemble:"box",repair:"wrench",install:"bolt",outdoor:"house",paint:"roller"};function $e(a,t){var n;return((n=a.products)!=null?n:[]).map(s=>({...s,price:B(s,t)})).filter(s=>s.price!=null)}function _e({items:a=[],extraHours:t=0,rate:n=0,minHours:s=1,trip:r={},blocks:c=[]}){var x;let i=a.reduce((v,b)=>v+b.price*b.qty,0)+n*t,o=a.reduce((v,b)=>v+b.minutes*b.qty,0)+Math.round(t*60),l=Number(r.fee)||0,h=l>0&&!(Number(r.freeOver)>0&&i>=Number(r.freeOver)),u=n*s,f=i>0&&i<u,p=i>0?Math.max(i,u)+(h?l:0):0,$=o/60,y=(x=c.filter(v=>v.hours>=$&&v.price>0).sort((v,b)=>v.price-b.price)[0])!=null?x:null,k=y&&i>0&&y.price<p,M=Math.max(...c.map(v=>v.hours),8);return{work:i,minutes:o,trip:h?l:0,tripWaived:l>0&&!h,minCharge:u,minApplied:f,itemsTotal:p,block:y,best:k?y.id:"items",total:k?y.price:p,save:k?p-y.price:0,visits:Math.max(1,Math.ceil($/M))}}function Ke({site:a,catalog:t,i18n:n,template:s,basePath:r="/",siteUrl:c=a.domain}){let i=I(r),o=p=>new URL(i(p),c).href,l=t.markets,h=W(a.bookingForm),u=h&&!h.error?h:null,f=l.map(p=>{var w,S,D,N,d;let $=p.lang,y=(S=(w=n[$])!=null?w:n.en)!=null?S:n.vi,k=m=>L(m,$,"en"),M=(N=(D=a.bookingChannels)==null?void 0:D[p.id])!=null?N:["phone"],x=m=>Number.isInteger(m)?new Intl.NumberFormat(R($),{style:"currency",currency:p.currency,maximumFractionDigits:0}).format(m):G(m,p),v=$e(t,p),b=m=>{var j;return m&&Number(m.basePrice)&&(j=B(m,p))!=null?j:0},C=b(a.rate),z=((d=a.blocks)!=null?d:[]).filter(m=>(m==null?void 0:m.id)&&k(m.name)&&Number(m.hours)>0).map(m=>({...m,hours:Number(m.hours),price:b(m)})).filter(m=>m.price>0),T={site:a,catalog:t,market:p,markets:l,lang:$,t:y,L:k,url:i,abs:o,channels:M,money:x,tasks:v,template:s,gform:u,conv:b,rate:C,blocks:z};return{path:`${p.id}/index.html`,html:ke(T)}});return f.push({path:"index.html",html:re({site:a,markets:l,url:i,abs:o})}),f}var ie=(a,t)=>t>=60?a.tasks.hours.replace("{n}",String(Math.round(t/6)/10)):a.tasks.minutes.replace("{n}",String(t));function ke(a){var M,x,v,b,C,z,T,w,S,D,N;let{site:t,market:n,markets:s,lang:r,t:c,L:i,url:o,abs:l}=a,h=`${t.name} \xB7 ${i(t.tagline)}`,u=(M=t.theme)!=null?M:{},f=["primary","ink","bg","surface","soft","accent"].filter(d=>u[d]).map(d=>`--${d}:${u[d]}`).join(";"),p=(x=s.find(d=>d.default))!=null?x:s[0],$=s.map(d=>({id:d.id,lang:d.lang,country:d.country,currency:d.currency,href:o(`${d.id}/`)})),y=(v=t.contact)!=null?v:{},k=((b=t.windows)!=null?b:[]).filter(d=>/^\d{1,2}:\d{2}$/.test(d));return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(h)}</title>
<meta name="description" content="${e(i(t.intro))}">
<link rel="canonical" href="${l(`${n.id}/`)}">
${s.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${l(`${d.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${p.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(h)}">
<meta property="og:description" content="${e(i(t.intro))}">
<meta property="og:url" content="${l(`${n.id}/`)}">
<meta property="og:site_name" content="${e(t.name)}">
<meta property="og:image" content="${e(l(A(t.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((C=u.bg)!=null?C:"#F5F2EC")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${ye}">
<link rel="stylesheet" href="${o("assets/style.css")}">
<style>:root{${f}}</style>
${H(qe(a))}${((z=t.faq)!=null?z:[]).length?H(Re(a)):""}
<script src="${o("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify($))}' data-wa="${e(q((T=y.whatsapp)!=null?T:""))}" data-email="${e((w=y.email)!=null?w:"")}" data-copied="${e(c.copied)}" data-tz="${e((S=t.timezone)!=null?S:"America/New_York")}"
  data-hours='${e(JSON.stringify((D=t.hours)!=null?D:[]))}' data-slots='${e(JSON.stringify(k))}' data-closed='${e(JSON.stringify(((N=t.closedDays)!=null?N:[]).map(Number)))}' data-locale="${e(R(r))}">
<a class="skip" href="#main">${e(c.skip)}</a>
${Y(c)}
${xe(a)}
<main id="main">
${[Me,we,Se,De,Ne,ze,Pe,Ce,Te].map(d=>d(a)).join(`
`)}
</main>
${je(a)}
<a class="fab" href="#book" data-fab>${g("check",20)} <span>${e(c.nav.book)}</span> <b class="fab-n" data-fab-n hidden>0</b></a>
</body>
</html>
`}function xe({site:a,market:t,markets:n,t:s,url:r}){let c=[["#tasks",s.nav.tasks],["#blocks",s.nav.blocks],["#gallery",s.nav.gallery],["#contact",s.nav.contact]];return`<header class="header">
  <div class="pill">
    <a class="brand" href="${r(`${t.id}/`)}">
      ${a.logo?`<img src="${e(P(r,a.logo))}" alt="" width="32" height="32">`:`<span class="brand-mark" aria-hidden="true">${g("wrench",18)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${c.map(([i,o])=>`<a href="${i}">${e(o)}</a>`).join("")}</nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(s.market.label)}">${g("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(J(t))}</span></span></summary>
      <ul>${n.map(i=>`<li><a href="${r(`${i.id}/`)}" hreflang="${e(i.lang)}"${i.id===t.id?' aria-current="true"':""}>${e(i.country)} \xB7 ${e(i.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(s.nav.openMenu)}">${g("menu",20)}</summary>
      <nav aria-label="Menu">${c.map(([i,o])=>`<a href="${i}">${e(o)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#book">${e(s.nav.book)}</a>
  </div>
</header>`}function Me({site:a,t,L:n,url:s,rate:r,money:c,conv:i}){var h,u;let o=((h=a.trust)!=null?h:[]).filter(f=>n(f==null?void 0:f.text)),l=Number((u=a.minimum)==null?void 0:u.hours)||0;return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${n(a.heroKicker)?`<p class="kicker">${e(n(a.heroKicker))}</p>`:""}
      <h1>${e(n(a.tagline))}</h1>
      ${n(a.intro)?`<p class="lead">${e(n(a.intro))}</p>`:""}
      <a class="btn btn--accent btn--xl" href="#book">${g("check",22)} ${e(t.hero.cta)} ${g("arrow",20)}</a>
      <p class="next-slot" data-next-slot data-l='${e(JSON.stringify({today:t.hero.today,tomorrow:t.hero.tomorrow}))}' hidden>${g("clock",16)} <span>${e(t.hero.next)}</span> <b data-next-text></b></p>
      ${o.length?`<ul class="trust">${o.map(f=>{var p;return`<li>${g((p=f.icon)!=null?p:"check",18)} ${e(n(f.text))}</li>`}).join("")}</ul>`:""}
    </div>
    <figure class="hero-fig">
      <img src="${e(P(s,a.heroImage||"photos/hero.webp"))}" alt="" width="616" height="720" fetchpriority="high">
      ${r?`<figcaption class="from-tag"><span>${e(t.hero.rate)}</span><b>${e(c(r))}<small>${e(t.hero.perHour)}</small></b>${l?`<em>${e(t.hero.min.replace("{n}",String(l)))}</em>`:""}</figcaption>`:""}
    </figure>
  </div>
</section>`}function we({t:a,L:t,url:n,money:s,tasks:r}){if(!r.length)return"";let c=a.tasks,i=[...new Set(r.map(o=>o.kind).filter(o=>c.kinds[o]))];return`<section class="section section--soft" id="tasks" aria-labelledby="tk-title">
  <div class="wrap">
    <div class="sec-head sec-head--row"><div><p class="kicker">${e(c.kicker)}</p><h2 id="tk-title" class="h2">${e(c.title)}</h2><p class="lead">${e(c.text)}</p></div>
    ${i.length>1?`<div class="sizes" role="group" aria-label="${e(c.filter)}" data-kinds><button type="button" class="size-btn" data-kind="" aria-pressed="true"><b>${e(c.all)}</b></button>${i.map(o=>{var l;return`<button type="button" class="size-btn" data-kind="${e(o)}" aria-pressed="false">${g((l=se[o])!=null?l:"wrench",14)}<b>${e(c.kinds[o])}</b></button>`}).join("")}</div>`:""}</div>
    <ul class="svc" data-tasks>${r.map(o=>{var l,h,u;return`<li class="svc-card${o.badge?" is-hot":""}" data-kind="${e((l=o.kind)!=null?l:"")}">
      ${o.image?`<img src="${e(P(n,o.image))}" alt="" width="1000" height="750" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 380px">`:""}
      <div>
        <p class="svc-k">${g((h=se[o.kind])!=null?h:"wrench",14)} ${e((u=c.kinds[o.kind])!=null?u:"")}${t(o.badge)?`<span class="tag">${e(t(o.badge))}</span>`:""}</p>
        <h3>${e(t(o.name))}</h3>${t(o.description)?`<p>${e(t(o.description))}</p>`:""}
        <p class="price"><b>${e(s(o.price))}</b> <span>${e(t(o.unit)?`/ ${t(o.unit)}`:"")}</span></p>
        <p class="meta">${g("clock",14)} ${e(ie(a,Number(o.minutes)||60))}</p>
        <button type="button" class="link" data-add-task="${e(o.id)}">${g("plus",14)} ${e(c.add)}</button>
      </div>
    </li>`}).join("")}</ul>
    <p class="hint center">${e(c.custom)}</p>
  </div>
</section>`}function Se(a){var w,S,D,N;let{site:t,t:n,L:s,tasks:r,money:c,channels:i,gform:o,market:l,conv:h,rate:u,blocks:f}=a;if(!r.length)return"";let p=n.book,$=(w=t.contact)!=null?w:{},y=Number((S=t.minimum)==null?void 0:S.hours)||0,k=h(t.trip),M=Number((D=t.trip)==null?void 0:D.freeOver)?h({basePrice:t.trip.freeOver,prices:t.trip.freeOverPrices}):0,x=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",v=n.orderText.replace(/\{\w+\}/g,"\u2026"),b=d=>i.map((m,j)=>{var E;return`<button type="submit" class="btn ${d!=null?d:j?"btn--line":"btn--accent"}" data-channel="${e(m)}" data-href="${e(F(m,$,v))}">${g(m,18)} ${e(m==="phone"?p.call:p.send.replace("{channel}",(E=n.via[m])!=null?E:m))}</button>`}).join(""),C={tasks:r.map(d=>({id:d.id,n:s(d.name),p:d.price,m:Number(d.minutes)||60,max:Number(d.max)||10})),rate:u,minHours:y,trip:{fee:k,freeOver:M},blocks:f.map(d=>({id:d.id,n:s(d.name),hours:d.hours,price:d.price}))},z=((N=t.windows)!=null?N:[]).filter(d=>/^\d{1,2}:\d{2}$/.test(d)),T=d=>{let[m,j]=d.split(":").map(Number),E=m+2;return`${d}\u2013${String(E).padStart(2,"0")}:${String(j).padStart(2,"0")}`};return`<section class="section quote-sec" id="book" aria-labelledby="q-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(p.kicker)}</p><h2 id="q-title" class="h2">${e(p.title)}</h2><p class="lead">${e(p.text)}</p></div>
    <form class="quote" data-book novalidate${x} data-text="${e(n.orderText)}" data-market="${e(`${l.id.toUpperCase()} \xB7 ${l.currency}`)}"
      data-d='${e(JSON.stringify(C))}' data-currency="${e(l.currency)}"
      data-l='${e(JSON.stringify({hours:n.tasks.hours,minutes:n.tasks.minutes,other:p.otherLine,trip:p.tripL,tripFree:p.tripFree,min:p.minLine,items:p.byItem,block:p.byBlock,save:p.save,cheaper:p.cheaper,ready:p.readyAt,readyNext:p.readyNext,visits:p.visits,empty:p.empty,closed:p.closedWarn,past:p.pastWarn}))}'>
      <div class="q-main">
        <fieldset class="field"><legend><b>1</b> ${e(p.list)}</legend>
          <ul class="todo">${r.map(d=>`<li data-row="${e(d.id)}">
            <span class="todo-n"><b>${e(s(d.name))}</b><small>${e(c(d.price))}${s(d.unit)?` / ${e(s(d.unit))}`:""} \xB7 ${e(ie(n,Number(d.minutes)||60))}</small></span>
            <span class="qty"><button type="button" class="qty-b" data-step="-1" aria-label="${e(p.less)}">\u2212</button><input name="q_${e(d.id)}" type="number" min="0" max="${Number(d.max)||10}" value="0" inputmode="numeric" aria-label="${e(s(d.name))}"><button type="button" class="qty-b" data-step="1" aria-label="${e(p.more)}">+</button></span>
          </li>`).join("")}</ul>
        </fieldset>
        ${u?`<fieldset class="field"><legend><b>2</b> ${e(p.other)}</legend>
          <div class="row2">
            <label class="field"><span>${e(p.otherWhat)}</span><input name="other" maxlength="160" placeholder="${e(p.otherHint)}"></label>
            <label class="field"><span>${e(p.otherHours)} <small>(${e(c(u))}${e(n.hero.perHour)})</small></span><select name="otherHours">${[0,.5,1,1.5,2,3,4,6,8].map(d=>`<option value="${d}">${d?e(n.tasks.hours.replace("{n}",String(d)).replace(/^\D*/,"")):"\u2014"}</option>`).join("")}</select></label>
          </div>
        </fieldset>`:""}
        <fieldset class="field"><legend><b>${u?3:2}</b> ${e(p.when)}</legend>
          <div class="row2">
            <label class="field"><span>${e(p.date)}</span><input name="date" type="date" data-date></label>
            ${z.length?`<label class="field"><span>${e(p.slot)}</span><select name="slot">${z.map(d=>`<option value="${e(d)}">${e(T(d))}</option>`).join("")}</select></label>`:""}
          </div>
          <p class="hint" data-when-msg hidden></p>
          <label class="field"><span>${e(p.address)} *</span><input name="address" maxlength="200" autocomplete="street-address" required placeholder="${e(p.addressHint)}"></label>
          ${s(t.serviceArea)?`<p class="hint">${g("pin",14)} ${e(s(t.serviceArea))}</p>`:""}
        </fieldset>
      </div>
      <aside class="q-side">
        <div class="ticket">
          <p class="ticket-h">${e(p.estimate)}</p>
          <p class="hint" data-empty>${e(p.empty)}</p>
          <dl class="lines" data-lines></dl>
          <div class="compare" data-compare hidden>
            <p data-cmp-items><span>${e(p.byItem)}</span><b>\u2014</b></p>
            <p data-cmp-block><span>\u2014</span><b>\u2014</b></p>
          </div>
          <p class="total"><span>${e(p.total)}</span><b data-total>\u2014</b></p>
          <p class="save" data-save hidden></p>
          <p class="ready"><span>${g("clock",16)} <span data-dur>\u2014</span></span><b data-ready>\u2014</b></p>
          <p class="fine">${e(s(t.materials)||p.note)}</p>
        </div>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(p.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(p.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
          </div>
          <label class="field"><span>${e(p.note2)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(p.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(p.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${g("check",18)} ${e(p.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${g(o?"check":"arrow",22)} ${e(o?p.done:p.stepTitle)}</p>
          <p>${e(o?p.doneText:p.stepText)}</p>
          <div class="buy">${b(o?"btn--line":void 0)}</div>
          ${o?"":`<button type="button" class="link" data-edit>${e(p.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </aside>
    </form>
  </div>
</section>`}function De({site:a,t,L:n,url:s,money:r,blocks:c,rate:i}){if(!c.length)return"";let o=t.blocks;return`<section class="section" id="blocks" aria-labelledby="bl-title">
  <div class="wrap plan">
    <div class="plan-copy">
      <p class="kicker">${e(o.kicker)}</p>
      <h2 id="bl-title" class="h2">${e(o.title)}</h2>
      <p class="lead">${e(o.text)}</p>
      <img src="${e(P(s,a.blocksImage||"photos/blocks.webp"))}" alt="" width="1000" height="750" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 520px">
    </div>
    <ul class="blocks">${c.map(l=>{let h=i*l.hours;return`<li>
        <p class="b-h">${g("clock",18)} ${e(n(l.name))}</p>
        <p class="plan-price"><b>${e(r(l.price))}</b> <span>${e(t.tasks.hours.replace("{n}",String(l.hours)))}</span></p>
        ${n(l.text)?`<p>${e(n(l.text))}</p>`:""}
        ${i&&h>l.price?`<p class="b-save">${g("check",14)} ${e(o.vs.replace("{price}",r(h)).replace("{save}",r(h-l.price)))}</p>`:""}
        <a class="link" href="#book">${e(o.cta)} ${g("arrow",14)}</a>
      </li>`}).join("")}</ul>
  </div>
</section>`}function Ne({site:a,t,L:n,url:s}){var c;let r=((c=a.gallery)!=null?c:[]).filter(i=>i==null?void 0:i.image);return r.length?`<section class="section section--ink" id="gallery" aria-labelledby="gl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.gallery.kicker)}</p><h2 id="gl-title" class="h2">${e(t.gallery.title)}</h2></div>
    <ul class="gal">${r.map((i,o)=>{var l;return`<li${o===0?' class="big"':""}><img src="${e(P(s,i.image))}" alt="${e((l=n(i.caption))!=null?l:"")}" width="900" height="700" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 400px">${n(i.caption)?`<span>${e(n(i.caption))}</span>`:""}</li>`}).join("")}</ul>
  </div>
</section>`:""}function ze({site:a,t,L:n,url:s}){var i,o;let r=((i=a.steps)!=null?i:[]).filter(l=>n(l==null?void 0:l.title)),c=((o=a.promises)!=null?o:[]).filter(l=>n(l==null?void 0:l.title));return!r.length&&!c.length?"":`<section class="section" id="process" aria-labelledby="pc-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.process.kicker)}</p><h2 id="pc-title" class="h2">${e(t.process.title)}</h2></div>
    ${r.length?`<ol class="steps">${r.map((l,h)=>`<li><span class="num">${String(h+1).padStart(2,"0")}</span><b>${e(n(l.title))}</b><p>${e(n(l.text))}</p></li>`).join("")}</ol>`:""}
    ${c.length?`<div class="promise">
      <img src="${e(P(s,a.processImage||"photos/process.webp"))}" alt="" width="1000" height="750" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 520px">
      <ul>${c.map(l=>{var h;return`<li>${g((h=l.icon)!=null?h:"shield",24)}<div><b>${e(n(l.title))}</b><p>${e(n(l.text))}</p></div></li>`}).join("")}</ul>
    </div>`:""}
    ${n(a.license)?`<p class="disclaimer">${g("shield",16)} ${e(n(a.license))}</p>`:""}
  </div>
</section>`}function Pe({site:a,t,L:n,lang:s}){let r=X(a,t,s,"btn btn--line"),c=te(a);return a.showReviews===!1||!c.length&&!r?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${ne(c,s,"reviews",i=>`<figure class="review">
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(o,l)=>`<span class="${l<i.rating?"on":""}">${g("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(i.text))}</blockquote>
      <figcaption>${e(i.name)}${n(i.bought)?`<small>${e(n(i.bought))}</small>`:""}${ae(i,s)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ce({site:a,t,L:n}){var r;let s=((r=a.faq)!=null?r:[]).filter(c=>n(c==null?void 0:c.q));return s.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${s.map((c,i)=>`<details${i===0?" open":""}><summary>${e(n(c.q))}</summary><p>${e(n(c.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Te({site:a,t,L:n,channels:s}){var o,l,h;let r=(o=a.contact)!=null?o:{},c=encodeURIComponent((l=r.mapQuery)!=null?l:n(r.address)),i=u=>u.length===7?t.visit.everyDay:_(u,t.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(t.visit.title)}</h2>
      ${n(r.address)?`<p class="addr">${g("pin",18)} ${e(n(r.address))}</p>`:""}
      ${Q(a,t)}
      ${((h=a.hours)!=null?h:[]).length?`<table class="hours"><tbody>${a.hours.map(u=>`<tr><th scope="row">${e(i(u.days))}</th><td>${e(u.open)} \u2013 ${e(u.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(a.serviceArea)?`<p class="areas"><b>${e(t.visit.area)}</b> ${e(n(a.serviceArea))}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#book">${e(t.nav.book)}</a>
        ${s.map(u=>{var f;return`<a class="btn btn--line" href="${e(F(u,r))}" ${Z(u)}>${g(u,18)} ${e((f=t.via[u])!=null?f:u)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${c}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function je({site:a,t,L:n,market:s}){var i,o;let r=(i=a.contact)!=null?i:{},c=Object.entries((o=a.social)!=null?o:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p>${n(a.license)?`<p class="muted small">${e(n(a.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${q(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${c.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${c.map(([l,h])=>`<li><a href="${e(h)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l[0].toUpperCase()+l.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${n(a.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(n(a.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${oe(a,t,s.lang)}</div>
</footer>`}function qe({site:a,market:t,L:n,abs:s,tasks:r}){var i,o;let c=(i=a.contact)!=null?i:{};return{"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:a.name,url:s(`${t.id}/`),description:n(a.intro),image:s(A(a.heroImage||"photos/hero.webp")),telephone:c.phone,email:c.email,address:{"@type":"PostalAddress",streetAddress:n(c.address)},areaServed:n(a.serviceArea)||void 0,openingHoursSpecification:K((o=a.hours)!=null?o:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:r.map(l=>({"@type":"Offer",itemOffered:{"@type":"Service",name:n(l.name)},price:l.price,priceCurrency:t.currency}))}}}var Re=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{_e as handyQuote,Ke as renderSite,$e as tasksFor};
