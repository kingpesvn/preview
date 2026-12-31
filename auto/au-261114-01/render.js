var Ne={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,n=>Ne[n]);function G(a,n,t="vi"){var s,r,l;return a==null?"":typeof a!="object"?String(a):(l=(r=(s=a[n])!=null?s:a[t])!=null?r:Object.values(a)[0])!=null?l:""}var ze={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},C=a=>{var n;return(n=ze[a])!=null?n:"en-US"};function Pe(a,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(a)-.01);let t=Number(n)||1;return Math.max(t,Math.round(a/t)*t)}function E(a,n){var s,r;if(n.default)return a.basePrice;let t=(r=(s=a.prices)==null?void 0:s[n.id])!=null?r:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:Pe(a.basePrice*n.rate,n.rounding)}var Te=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function pe(a,n){let t={style:"currency",currency:n.currency};return Te.has(n.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(C(n.lang),t).format(a)}function de(a="/"){let n=a.endsWith("/")?a:`${a}/`;return(t="")=>n+String(t).replace(/^\//,"")}var B=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,F=(a,n)=>{let t=B(n);return t==null?n:a(t)},j=(a="")=>String(a).replace(/\D/g,"");function H(a,n,t=""){switch(a){case"phone":return`tel:${j(n.phone)}`;case"zalo":return`https://zalo.me/${j(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${j(n.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var I=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,je=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function he(a){if(!a||typeof a!="string")return null;let n;try{n=new URL(a.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let t=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let s={};for(let[r,l]of n.searchParams){if(!/^entry\.\d+$/.test(r))continue;let o=l.trim().replace(/^\{|\}$/g,"").toLowerCase();je.includes(o)&&(s[o]=r)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var Ce={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},y=(a,n=20,t="")=>{var s;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(s=Ce[a])!=null?s:""}</svg>`},V=[1,2,3,4,5,6,0],Re=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function me(a,n){let t=a.map(r=>V.indexOf(r)).sort((r,l)=>r-l);return t.every((r,l)=>l===0||r===t[l-1]+1)&&t.length>2?`${n[V[t[0]]]} \u2013 ${n[V[t.at(-1)]]}`:t.map(r=>n[V[r]]).join(", ")}var ge=a=>a.map(n=>({"@type":"OpeningHoursSpecification",dayOfWeek:n.days.map(t=>Re[t]),opens:n.open,closes:n.close}));function fe(a){var t,s;return(s=(t=new Intl.NumberFormat(C(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:t.value)!=null?s:a.currency}var ve=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',be=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`;var ue={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Le=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,qe=a=>{var n;try{let t=new URL(String((n=a.googleReview)!=null?n:"").trim());return t.protocol==="https:"&&Le.test(t.hostname)?t.href:""}catch{return""}},ye=(a,n,t,s="btn btn--line")=>{var o;let r=qe(a);if(!r)return"";let l=typeof n.reviews=="object"&&((o=n.reviews)==null?void 0:o.google)||ue[t]||ue.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(r)}" target="_blank" rel="noopener">${y("star",16)} ${e(l)}</a></p>`},O={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},$e={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},xe=a=>{var n;return((n=a.reviews)!=null?n:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ke(a,n){var l,o,i;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((l=a==null?void 0:a.date)!=null?l:"").trim());if(!t)return"";let s=new Date(Date.UTC(+t[1],+t[2]-1,+((o=t[3])!=null?o:1)));if(Number.isNaN(s.getTime()))return"";let r=new Intl.DateTimeFormat((i=$e[n])!=null?i:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function Ee(a,n){var o,i;let t=a.filter(d=>d.rating>=1&&d.rating<=5);if(t.length<2)return"";let s=t.reduce((d,c)=>d+Number(c.rating),0)/t.length,r=(o=O[n])!=null?o:O.en,l=new Intl.NumberFormat((i=$e[n])!=null?i:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${y("star",18)}</span><strong>${l}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function Me(a,n,t,s){var o;if(!a.length)return"";let r=(o=O[n])!=null?o:O.en,l=i=>`<button type="button" class="rv-btn" data-rv-${i} aria-label="${e(i==="prev"?r.prev:r.next)}">${y("arrow",18,i==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ee(a,n)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${t} rv-track" tabindex="0">${a.map(s).join("")}</div>
      <div class="rv-nav" hidden>${l("prev")}${l("next")}</div>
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
upd()}})()<\/script>`;var we=(a,n,t)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function De({site:a,markets:n,url:t,abs:s}){var o;let r=(o=n.find(i=>i.default))!=null?o:n[0],l=n.map(i=>({id:i.id,lang:i.lang,country:i.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${s(`${r.id}/`)}">
${n.map(i=>`<link rel="alternate" hreflang="${e(i.lang)}-${e(i.country)}" href="${s(`${i.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(l)}, root = ${JSON.stringify(t(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(i=>`<a href="${t(`${i.id}/`)}">${e(i.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Fe="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600&display=swap",Ve=["sedan","suv","truck","hatch","wagon","van","coupe"],A=1.609344,Oe=a=>{var n;return(n=a.units)!=null?n:a.country==="US"?"imperial":"metric"};function Ae(a,n,t){if(a<=0||t<=0)return 0;let s=n/100/12;return s?a*s/(1-Math.pow(1+s,-t)):a/t}function ua({site:a,catalog:n,i18n:t,template:s,basePath:r="/",siteUrl:l=a.domain}){let o=de(r),i=h=>new URL(o(h),l).href,d=n.markets,c=he(a.bookingForm),g=c&&!c.error?c:null,M=d.map(h=>{var U,W,_,K,J,Z,Y,Q,X,ee,ae,te,ne,oe,re,ie;let b=h.lang,v=(W=(U=t[b])!=null?U:t.en)!=null?W:t.vi,w=m=>G(m,b,"en"),N=C(b),u=Oe(h),p=((_=n.products)!=null?_:[]).map(m=>{var ce;let se=((ce=m.variants)!=null?ce:[])[0],le=se?E(se,h):null;return le==null?null:{...m,price:le}}).filter(Boolean),$=m=>Number.isInteger(m)?new Intl.NumberFormat(N,{style:"currency",currency:h.currency,maximumFractionDigits:0}).format(m):pe(m,h),x=m=>new Intl.NumberFormat(N,{maximumFractionDigits:0}).format(m),z=m=>u==="imperial"?`${x(m)} ${v.units.mi}`:`${x(Math.round(m*A/100)*100)} ${v.units.km}`,P=m=>m.fuel==="ev"?`${u==="imperial"?x(m.evRange)+" "+v.units.mi:x(Math.round(m.evRange*A/5)*5)+" "+v.units.km} ${v.units.evRange}`:m.mpg?u==="imperial"?`${m.mpg} ${v.units.mpg}`:`${new Intl.NumberFormat(N,{maximumFractionDigits:1}).format(235.215/m.mpg)} ${v.units.l100}`:"",k=(K=a.finance)!=null?K:{},D={terms:((J=k.loanTerms)!=null?J:[36,48,60,72]).map(Number).filter(m=>m>0),tiers:((Z=k.creditTiers)!=null?Z:[]).filter(m=>(m==null?void 0:m.id)&&Number(m.apr)>=0).map(m=>({id:m.id,n:w(m.name),apr:Number(m.apr)})),term:Number(k.defaultTerm)||60,down:Number(k.down)||10,tax:Number((Q=(Y=k.salesTax)==null?void 0:Y[h.id])!=null?Q:0),fees:k.docFee&&Number(k.docFee.basePrice)&&(X=E(k.docFee,h))!=null?X:0},S=(ee=a.deposit)!=null?ee:{},R={amount:S.basePrice&&(ae=E(S,h))!=null?ae:0,link:/^https:\/\//.test((te=S.payLink)!=null?te:"")?S.payLink:"",hours:Number(S.holdHours)||48,refundable:S.refundable!==!1},f=(oe=(ne=D.tiers[0])==null?void 0:ne.apr)!=null?oe:7,L=m=>Math.round(Ae(m*(1+D.tax/100)+D.fees-Math.round(m*D.down/100/100)*100,f,D.term)),q=(ie=(re=a.bookingChannels)==null?void 0:re[h.id])!=null?ie:["phone"],Se={site:a,catalog:n,market:h,markets:d,lang:b,t:v,L:w,url:o,abs:i,cars:p,money:$,num:x,dist:z,eco:P,fin:D,deposit:R,perMonth:L,channels:q,template:s,gform:g,sys:u,locale:N};return{path:`${h.id}/index.html`,html:Ge(Se)}});return M.push({path:"index.html",html:De({site:a,markets:d,url:o,abs:i})}),M}var T=(a,n)=>[a.year,a.brand,a.model,n(a.trim)].filter(Boolean).join(" ");function Ge(a){var x,z,P,k,D,S,R;let{site:n,market:t,markets:s,lang:r,t:l,L:o,url:i,abs:d,cars:c,fin:g,deposit:M,sys:h}=a,b=`${n.name} \xB7 ${o(n.tagline)}`,v=(x=n.theme)!=null?x:{},w=["primary","ink","bg","surface","soft","accent"].filter(f=>v[f]).map(f=>`--${f}:${v[f]}`).join(";"),N=(z=s.find(f=>f.default))!=null?z:s[0],u=s.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:i(`${f.id}/`)})),p=(P=n.contact)!=null?P:{},$=c.map(f=>{var L,q;return{id:f.id,n:T(f,o),b:(L=f.bodyType)!=null?L:"",f:(q=f.fuel)!=null?q:"gas",m:Number(f.miles)||0,y:Number(f.year)||0,p:f.price}});return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(b)}</title>
<meta name="description" content="${e(o(n.intro))}">
<link rel="canonical" href="${d(`${t.id}/`)}">
${s.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${d(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${d(`${N.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(b)}">
<meta property="og:description" content="${e(o(n.intro))}">
<meta property="og:url" content="${d(`${t.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(d(B(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((k=v.bg)!=null?k:"#F5F4F0")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Fe}">
<link rel="stylesheet" href="${i("assets/style.css")}">
<style>:root{${w}}</style>
${I(Xe(a))}${((D=n.faq)!=null?D:[]).length?I(ea(a)):""}
<script src="${i("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(u))}' data-wa="${e(j((S=p.whatsapp)!=null?S:""))}" data-email="${e((R=p.email)!=null?R:"")}" data-copied="${e(l.copied)}" data-currency="${e(t.currency)}" data-lang="${e(r)}" data-locale="${e(a.locale)}" data-sys="${e(h)}" data-fin='${e(JSON.stringify(g))}' data-deposit='${e(JSON.stringify(M))}'>
<script type="application/json" id="car-data">${JSON.stringify($).replace(/</g,"\\u003c")}<\/script>
<a class="skip" href="#main">${e(l.skip)}</a>
${be(l)}
${He(a)}
<main id="main">
  ${Ie(a)}
  ${Ue(a)}
  ${We(a)}
  ${_e(a)}
  ${Ke(a)}
  ${Je(a)}
  ${Ze(a)}
  ${Ye(a)}
</main>
${Qe(a)}
<a class="cartfab" href="#book" aria-label="${e(l.nav.book)}">${y("calendar",20)}</a>
</body>
</html>
`}function He({site:a,market:n,markets:t,t:s,url:r}){return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${r(`${n.id}/`)}">
      ${a.logo?`<img src="${e(F(r,a.logo))}" alt="" width="32" height="32">`:'<span class="brand-dot" aria-hidden="true"></span>'}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="${e(s.nav.label)}">
      <a href="#cars">${e(s.nav.cars)}</a>
      <a href="#finance">${e(s.nav.finance)}</a>
      <a href="#visit">${e(s.nav.visit)}</a>
      <a class="nav-cart" href="#book">${e(s.nav.book)}</a>
    </nav>
    ${t.length>1?`<details class="market">
      <summary aria-label="${e(s.market.label)}">${y("globe",16)}<span>${e(n.id.toUpperCase())}</span></summary>
      <ul>${t.map(l=>`<li><a href="${r(`${l.id}/`)}" hreflang="${e(l.lang)}"${l.id===n.id?' aria-current="true"':""}>${e(l.country)} \xB7 ${e(l.currency)} ${e(fe(l))}</a></li>`).join("")}</ul>
    </details>`:""}
  </div>
</header>`}function Ie({site:a,t:n,L:t,url:s}){var l;let r=((l=a.stats)!=null?l:[]).filter(o=>(o==null?void 0:o.value)&&t(o.label));return`<section class="hero wrap" aria-labelledby="h-title">
  <div class="hero-copy">
    ${t(a.heroKicker)?`<p class="kicker">${e(t(a.heroKicker))}</p>`:""}
    <h1 id="h-title">${e(t(a.tagline))}</h1>
    ${t(a.intro)?`<p class="lead">${e(t(a.intro))}</p>`:""}
    <p class="actions"><a class="btn btn--ink" href="#cars">${e(n.hero.cars)} ${y("arrow",16)}</a><a class="btn btn--line" href="#finance">${e(n.hero.finance)}</a></p>
  </div>
  <figure class="hero-img"><img src="${e(F(s,a.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="1500" fetchpriority="high"></figure>
  ${r.length?`<dl class="stats">${r.map(o=>{var i;return`<div><dt>${e((i=t(o.value))!=null?i:o.value)}</dt><dd>${e(t(o.label))}</dd></div>`}).join("")}</dl>`:""}
</section>`}function Ue(a){let{t:n,L:t,url:s,cars:r,money:l,dist:o,eco:i,perMonth:d,fin:c,sys:g}=a;if(!r.length)return"";let M=Ve.filter(p=>r.some($=>$.bodyType===p)),h=["gas","hybrid","ev","diesel"].filter(p=>r.some($=>{var x;return((x=$.fuel)!=null?x:"gas")===p})),b=(p,$,x,z)=>`<button type="button" class="chip" data-f="${p}" data-v="${e($)}" aria-pressed="${z?"true":"false"}">${e(x)}</button>`,v=Math.max(...r.map(p=>p.price)),w=[.25,.4,.6,.8].map(p=>Math.ceil(v*p/1e3)*1e3),N=g==="imperial"?[3e4,6e4,9e4]:[5e4,1e5,15e4],u=n.inv;return`<section class="sec wrap" id="cars" aria-labelledby="c-title">
  <div class="sec-head"><p class="eyebrow">01</p><h2 id="c-title" class="h2">${e(u.title)}</h2><p class="muted">${e(u.text)}</p></div>
  <div class="filters">
    <div class="chips" role="group" aria-label="${e(u.body)}">${b("b","all",u.all,!0)}${M.map(p=>{var $;return b("b",p,($=n.body[p])!=null?$:p,!1)}).join("")}</div>
    <div class="chips" role="group" aria-label="${e(u.fuel)}">${h.length>1?b("f","all",u.anyFuel,!0)+h.map(p=>{var $;return b("f",p,($=n.fuel[p])!=null?$:p,!1)}).join(""):""}</div>
    <div class="selects">
      <label class="field field--inline"><span>${e(u.maxPrice)}</span><select data-max-price><option value="">${e(u.any)}</option>${w.map(p=>`<option value="${p}">${e(l(p))}</option>`).join("")}</select></label>
      <label class="field field--inline"><span>${e(g==="imperial"?u.maxMiles:u.maxKm)}</span><select data-max-miles><option value="">${e(u.any)}</option>${N.map(p=>`<option value="${g==="imperial"?p:Math.round(p/A)}">${e(new Intl.NumberFormat(a.locale).format(p))}</option>`).join("")}</select></label>
      <label class="field field--inline"><span>${e(u.sort)}</span><select data-sort><option value="new">${e(u.sortNew)}</option><option value="low">${e(u.sortLow)}</option><option value="miles">${e(u.sortMiles)}</option></select></label>
    </div>
  </div>
  <p class="count" data-count data-tpl="${e(u.count)}" aria-live="polite">${e(u.count.replace("{n}",r.length))}</p>
  <ul class="rows cars" data-grid>${r.map(p=>{var $,x,z,P,k,D;return`<li class="prod car" id="car-${e(p.id)}" data-id="${e(p.id)}" data-b="${e(($=p.bodyType)!=null?$:"")}" data-f="${e((x=p.fuel)!=null?x:"gas")}">
    <div class="p-img">${p.image?`<img sizes="(max-width: 700px) 100vw, 320px" src="${e(F(s,p.image))}" alt="${e(T(p,t))}" width="800" height="600" loading="lazy">`:""}${t(p.badge)?`<span class="badge">${e(t(p.badge))}</span>`:""}</div>
    <div class="p-t">
      <p class="tags">${e((z=n.body[p.bodyType])!=null?z:"")} \xB7 ${e((k=n.fuel[(P=p.fuel)!=null?P:"gas"])!=null?k:"")}${p.clean?` \xB7 <span class="ok">${y("check",14)} ${e(u.clean)}</span>`:""}</p>
      <h3>${e(T(p,t))}</h3>
      <p class="mono specs">${[o(Number(p.miles)||0),i(p),(D=n.drive[p.drivetrain])!=null?D:"",p.owners?u.ownersN.replace("{n}",p.owners):""].filter(Boolean).map(S=>`<span>${e(S)}</span>`).join("")}</p>
      ${t(p.description)?`<p class="muted desc">${e(t(p.description))}</p>`:""}
    </div>
    <div class="p-buy">
      <span class="price">${e(l(p.price))}</span>
      ${c.tiers.length?`<span class="per mono">${e(u.perMonth.replace("{price}",l(d(p.price))).replace("{n}",c.term))}</span>`:""}
      <a class="btn btn--line btn--sm" href="#finance" data-calc="${e(p.id)}">${e(u.calcBtn)}</a>
      <a class="btn btn--ink btn--sm" href="#hold" data-hold="${e(p.id)}">${e(u.holdBtn)}</a>
      <a class="link" href="#book" data-drive="${e(p.id)}">${e(u.drive)}</a>
    </div>
  </li>`}).join("")}</ul>
  <p class="empty" data-empty hidden>${e(u.empty)}</p>
</section>`}function We(a){var c;let{site:n,t,L:s,cars:r,money:l,fin:o}=a;if(!r.length||!o.tiers.length)return"";let i=t.fin,d=r[0];return`<section class="sec sec--build" id="finance" aria-labelledby="f-title">
  <div class="wrap">
  <div class="sec-head"><p class="eyebrow">02</p><h2 id="f-title" class="h2">${e(i.title)}</h2><p class="muted">${e(i.text)}</p></div>
  <form class="build calc" data-calc-form onsubmit="return false" data-l='${e(JSON.stringify({downTooBig:i.downTooBig,months:i.termMonths}))}'>
    <div class="calc-in">
      <label class="field"><span>${e(i.car)}</span><select name="car">${r.map(g=>`<option value="${e(g.id)}" data-price="${g.price}">${e(T(g,s))} \xB7 ${e(l(g.price))}</option>`).join("")}</select></label>
      <div class="row2">
        <label class="field"><span>${e(i.price)}</span><input name="price" type="number" min="0" step="100" value="${d.price}" inputmode="numeric"></label>
        <label class="field"><span>${e(i.down)}</span><input name="down" type="number" min="0" step="100" value="${Math.round(d.price*o.down/100/100)*100}" inputmode="numeric"></label>
      </div>
      <div class="row2">
        <label class="field"><span>${e(i.trade)}</span><input name="trade" type="number" min="0" step="100" value="0" inputmode="numeric"></label>
        <label class="field"><span>${e(i.loanTerm)}</span><select name="term">${o.terms.map(g=>`<option value="${g}"${g===o.term?" selected":""}>${e(i.termMonths.replace("{n}",g))}</option>`).join("")}</select></label>
      </div>
      <fieldset class="field"><legend>${e(i.credit)}</legend><div class="seg seg--wrap">${o.tiers.map((g,M)=>`<label><input type="radio" name="tier" value="${g.apr}"${M?"":" checked"}><span>${e(g.n)} <small class="mono">${e(i.apr.replace("{n}",g.apr))}</small></span></label>`).join("")}</div></fieldset>
    </div>
    <aside class="summary" aria-live="polite">
      <p class="eyebrow">${e(i.result)}</p>
      <p class="big mono" data-r-month>\u2014</p>
      <p class="hint term" data-r-term></p>
      <dl class="sum">
        ${o.tax?`<div><dt>${e(i.salesTax.replace("{n}",o.tax))}</dt><dd data-r-tax>\u2014</dd></div>`:""}
        ${o.fees?`<div><dt>${e(i.fees)}</dt><dd>${e(l(o.fees))}</dd></div>`:""}
        <div><dt>${e(i.financed)}</dt><dd data-r-loan>\u2014</dd></div>
        <div><dt>${e(i.interest)}</dt><dd data-r-int>\u2014</dd></div>
        <div class="sum-total"><dt>${e(i.total)}</dt><dd data-r-total>\u2014</dd></div>
      </dl>
      <p class="warn" data-r-warn hidden></p>
      <p class="hint">${e(s((c=n.finance)==null?void 0:c.disclosure)||i.note)}</p>
      <a class="btn btn--ink btn--full" href="#book" data-use-calc>${y("calendar",16)} ${e(i.useResult)}</a>
    </aside>
  </form>
  </div>
</section>`}function _e({site:a,t:n,L:t,cars:s,money:r,deposit:l}){var d,c;if(!s.length||!l.amount)return"";let o=n.hold,i=String((c=t((d=a.deposit)==null?void 0:d.holdTerms))!=null?c:"").split(`
`).map(g=>g.trim()).filter(Boolean);return`<section class="sec wrap" id="hold" aria-labelledby="hd-title">
  <div class="hold">
    <div>
      <p class="eyebrow">03</p>
      <h2 id="hd-title" class="h2">${e(o.title)}</h2>
      <p class="muted lead">${e(o.text.replace("{price}",r(l.amount)).replace("{h}",l.hours))}</p>
      ${i.length?`<ul class="perks">${i.map(g=>`<li>${y("check",16)} ${e(g)}</li>`).join("")}</ul>`:""}
    </div>
    <div class="hold-box">
      <label class="field"><span>${e(o.car)}</span><select data-hold-car>${s.map(g=>`<option value="${e(g.id)}">${e(T(g,t))}</option>`).join("")}</select></label>
      <p class="big mono">${e(r(l.amount))}</p>
      <p class="hint">${e(l.refundable?o.refundable.replace("{h}",l.hours):o.nonRefundable)}</p>
      ${l.link?`<a class="btn btn--ink btn--full" href="${e(l.link)}" target="_blank" rel="noopener" data-pay>${y("card",18)} ${e(o.payDeposit)}</a><p class="hint small">${y("shield",14)} ${e(o.secure)}</p>`:`<a class="btn btn--ink btn--full" href="#book" data-hold-form>${y("calendar",18)} ${e(o.request)}</a><p class="hint small">${e(o.noLink)}</p>`}
    </div>
  </div>
</section>`}function Ke({site:a,t:n,L:t}){var l,o;let s=((l=a.services)!=null?l:[]).filter(i=>t(i==null?void 0:i.name)),r=String((o=t(a.perks))!=null?o:"").split(`
`).map(i=>i.trim()).filter(Boolean);return!s.length&&!r.length?"":`<section class="sec wrap" id="services" aria-labelledby="sv-title">
  <div class="sec-head"><p class="eyebrow">04</p><h2 id="sv-title" class="h2">${e(n.services.title)}</h2></div>
  ${s.length?`<ol class="svc">${s.map((i,d)=>`<li><span class="u-n">${String(d+1).padStart(2,"0")}</span><div><h3>${e(t(i.name))}</h3>${t(i.text)?`<p class="muted">${e(t(i.text))}</p>`:""}</div></li>`).join("")}</ol>`:""}
  ${r.length?`<ul class="perks">${r.map(i=>`<li>${y("check",16)} ${e(i)}</li>`).join("")}</ul>`:""}
</section>`}function Je({site:a,t:n,L:t,lang:s}){let r=ye(a,n,s,"btn btn--line"),l=xe(a);return a.showReviews===!1||!l.length&&!r?"":`<section class="sec wrap" aria-labelledby="rv-title">
  <div class="sec-head"><h2 id="rv-title" class="h2">${e(n.reviews.title)}</h2></div>
  ${Me(l,s,"reviews",o=>`<figure class="review">
    <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(i,d)=>`<span class="${d<o.rating?"on":""}">${y("star",14)}</span>`).join("")}</p>
    <blockquote>${e(t(o.text))}</blockquote>
    <figcaption>${e(o.name)}${t(o.bought)?`<small>${e(t(o.bought))}</small>`:""}${ke(o,s)}</figcaption>
  </figure>`)}${r}
</section>`}function Ze(a){var b;let{site:n,t,L:s,cars:r,channels:l,gform:o,market:i}=a;if(!r.length)return"";let d=(b=n.contact)!=null?b:{},c=t.form,g=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",M=t.orderText.replace(/\{\w+\}/g,"\u2026"),h=v=>l.map((w,N)=>{var u;return`<button type="submit" class="btn btn--full ${v!=null?v:N?"btn--line":"btn--ink"}" data-channel="${e(w)}" data-href="${e(H(w,d,M))}">${y(w,18)} ${e(w==="phone"?c.callBtn:c.send.replace("{channel}",(u=t.via[w])!=null?u:w))}</button>`}).join("");return`<section class="sec sec--cart" id="book" aria-labelledby="b-title">
  <div class="wrap">
  <div class="sec-head"><p class="eyebrow">05</p><h2 id="b-title" class="h2">${e(c.title)}</h2><p class="muted">${e(c.text)}</p></div>
  <form class="order" data-order novalidate${g} data-text="${e(t.orderText)}" data-market="${e(`${i.id.toUpperCase()} \xB7 ${i.currency}`)}">
    <div class="order-fields">
      <div class="order-l">
        <label class="field"><span>${e(c.car)}</span><select name="car">${r.map(v=>`<option value="${e(v.id)}">${e(T(v,s))}</option>`).join("")}</select></label>
        <fieldset class="field"><legend>${e(c.wantTo)}</legend><div class="seg seg--wrap">
          <label><input type="radio" name="want" value="drive" checked><span>${e(c.wantOpts.testDrive)}</span></label>
          <label><input type="radio" name="want" value="hold"><span>${e(c.wantOpts.holdCar)}</span></label>
          <label><input type="radio" name="want" value="ask"><span>${e(c.wantOpts.askCar)}</span></label>
        </div></fieldset>
        <div class="row2">
          <label class="field"><span>${e(c.date)}</span><input name="date" type="date" data-date></label>
          <label class="field"><span>${e(c.time)}</span><select name="time">${c.driveTimes.map(v=>`<option>${e(v)}</option>`).join("")}</select></label>
        </div>
        <label class="check"><input type="checkbox" name="trade"><span>${e(c.trade)}</span></label>
        <label class="check"><input type="checkbox" name="loan"><span>${e(c.loan)}</span></label>
        <p class="calc-note hint" data-calc-note hidden></p>
      </div>
      <div class="order-r">
        <label class="field"><span>${e(c.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(c.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        <label class="field"><span>${e(c.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(c.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(c.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(c.required)}</p>
        <button class="btn btn--ink btn--full" type="submit" data-submit>${y("check",18)} ${e(c.submit)}</button>
        <p class="hint">${e(c.privacy)}</p>
      </div>
    </div>
    <div class="done" data-done hidden tabindex="-1">
      <p class="done-title">${y(o?"check":"arrow",22)} ${e(o?c.done:c.stepTitle)}</p>
      <p>${e(o?c.doneText:c.stepText)}</p>
      <div class="buy">${h(o?"btn--line":void 0)}</div>
      ${o?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
    </div>
    <p class="form-msg" role="status" hidden></p>
  </form>
  </div>
</section>`}function Ye({site:a,t:n,L:t,channels:s}){var d,c,g,M;let r=(d=a.contact)!=null?d:{},l=encodeURIComponent((c=r.mapQuery)!=null?c:t(r.address)),o=h=>h.length===7?n.visit.everyDay:me(h,n.days),i=((g=a.faq)!=null?g:[]).filter(h=>t(h==null?void 0:h.q));return`<section class="sec wrap" id="visit" aria-labelledby="v-title">
  <div class="visit">
    <div>
      <p class="eyebrow">06</p>
      <h2 id="v-title" class="h2">${e(n.visit.title)}</h2>
      ${t(r.address)?`<p class="addr">${e(t(r.address))}</p>`:""}
      ${((M=a.hours)!=null?M:[]).length?`<table class="hours"><tbody>${a.hours.map(h=>`<tr><th scope="row">${e(o(h.days))}</th><td>${e(h.open)} \u2013 ${e(h.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <p class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${l}" target="_blank" rel="noopener">${e(n.visit.directions)} ${y("arrow",16)}</a>
        ${s.map(h=>{var b;return`<a class="btn btn--line" href="${e(H(h,r))}" ${ve(h)}>${y(h,18)} ${e((b=n.via[h])!=null?b:h)}</a>`}).join("")}
      </p>
    </div>
    <div class="map"><iframe title="${e(n.visit.title)}" src="https://www.google.com/maps?q=${l}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
  ${i.length?`<div class="faq"><h2 class="h3">${e(n.faq.title)}</h2>${i.map((h,b)=>`<details${b===0?" open":""}><summary>${e(t(h.q))}</summary><p>${e(t(h.a))}</p></details>`).join("")}</div>`:""}
</section>`}function Qe({site:a,t:n,L:t,market:s}){var o,i;let r=(o=a.contact)!=null?o:{},l=Object.entries((i=a.social)!=null?i:{}).filter(([,d])=>d);return`<footer class="footer"><div class="wrap">
  <p class="foot-name">${e(a.name)}</p>
  ${t(a.license)?`<p class="disclaimer">${e(t(a.license))}</p>`:""}
  ${t(a.disclaimer)?`<p class="disclaimer">${e(t(a.disclaimer))}</p>`:""}
  <p>${r.phone?`${e(n.footer.hotline)}: <a href="tel:${j(r.phone)}">${e(r.phone)}</a>`:""}${r.email?` \xB7 <a href="mailto:${e(r.email)}">${e(r.email)}</a>`:""}</p>
  ${l.length?`<p class="social">${l.map(([d,c])=>`<a href="${e(c)}" target="_blank" rel="noopener">${e(d==="tiktok"?"TikTok":d==="youtube"?"YouTube":d[0].toUpperCase()+d.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
  <p class="foot-bottom"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${we(a,n,s.lang)}</p>
</div></footer>`}function Xe({site:a,market:n,L:t,abs:s,cars:r,sys:l}){var i,d;let o=(i=a.contact)!=null?i:{};return{"@context":"https://schema.org","@type":"AutoDealer",name:a.name,url:s(`${n.id}/`),description:t(a.intro),image:s(B(a.heroImage||"photos/hero.webp")),telephone:o.phone,email:o.email,address:{"@type":"PostalAddress",streetAddress:t(o.address)},openingHoursSpecification:ge((d=a.hours)!=null?d:[]),makesOffer:r.map(c=>({"@type":"Offer",price:c.price,priceCurrency:n.currency,itemOffered:{"@type":"Car",name:T(c,t),brand:c.brand,model:c.model,vehicleModelDate:String(c.year),bodyType:c.bodyType,fuelType:c.fuel,mileageFromOdometer:{"@type":"QuantitativeValue",value:l==="imperial"?Number(c.miles):Math.round(Number(c.miles)*A),unitCode:l==="imperial"?"SMI":"KMT"}}}))}}var ea=({site:a,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(t=>n(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:n(t.q),acceptedAnswer:{"@type":"Answer",text:n(t.a)}}))});export{Ae as monthly,ua as renderSite,Oe as unitsOf};
