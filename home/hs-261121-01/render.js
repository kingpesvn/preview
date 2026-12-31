var Se={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>Se[t]);function U(a,t,n="vi"){var o,r,c;return a==null?"":typeof a!="object"?String(a):(c=(r=(o=a[t])!=null?o:a[n])!=null?r:Object.values(a)[0])!=null?c:""}var Ne={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},q=a=>{var t;return(t=Ne[a])!=null?t:"en-US"};function W(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function _(a,t){var o,r;if(t.default)return a.basePrice;let n=(r=(o=a.prices)==null?void 0:o[t.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:W(a.basePrice*t.rate,t.rounding)}var ze=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function re(a,t){let n={style:"currency",currency:t.currency};return ze.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(q(t.lang),n).format(a)}function se(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var B=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,L=(a,t)=>{let n=B(t);return n==null?t:a(n)},T=(a="")=>String(a).replace(/\D/g,"");function K(a,t,n=""){switch(a){case"phone":return`tel:${T(t.phone)}`;case"zalo":return`https://zalo.me/${T(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${T(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var J=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Pe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ie(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,c]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let i=c.trim().replace(/^\{|\}$/g,"").toLowerCase();Pe.includes(i)&&(o[i]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var je={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(a,t=20,n="")=>{var o;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=je[a])!=null?o:""}</svg>`},F=[1,2,3,4,5,6,0],Ce=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ce(a,t){let n=a.map(r=>F.indexOf(r)).sort((r,c)=>r-c);return n.every((r,c)=>c===0||r===n[c-1]+1)&&n.length>2?`${t[F[n[0]]]} \u2013 ${t[F[n.at(-1)]]}`:n.map(r=>t[F[r]]).join(", ")}var pe=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>Ce[n]),opens:t.open,closes:t.close}));function de(a){var n,o;return(o=(n=new Intl.NumberFormat(q(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:a.currency}var he=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',ue=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`;var le={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Te=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Le=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&Te.test(n.hostname)?n.href:""}catch{return""}},me=(a,t,n,o="btn btn--line")=>{var i;let r=Le(a);if(!r)return"";let c=typeof t.reviews=="object"&&((i=t.reviews)==null?void 0:i.google)||le[n]||le.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${v("star",16)} ${e(c)}</a></p>`},G={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ge={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},fe=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ve(a,t){var c,i,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((c=a==null?void 0:a.date)!=null?c:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((l=ge[t])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function Re(a,t){var i,l;let n=a.filter(s=>s.rating>=1&&s.rating<=5);if(n.length<2)return"";let o=n.reduce((s,m)=>s+Number(m.rating),0)/n.length,r=(i=G[t])!=null?i:G.en,c=new Intl.NumberFormat((l=ge[t])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${c}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function be(a,t,n,o){var i;if(!a.length)return"";let r=(i=G[t])!=null?i:G.en,c=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?r.prev:r.next)}">${v("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Re(a,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(o).join("")}</div>
      <div class="rv-nav" hidden>${c("prev")}${c("next")}</div>
    </div>${qe}`}var qe=`<style>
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
upd()}})()<\/script>`;var ye=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function $e({site:a,markets:t,url:n,abs:o}){var i;let r=(i=t.find(l=>l.default))!=null?i:t[0],c=t.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${t.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${o(`${l.id}/`)}">`).join(`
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
<body><p>${t.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ee="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Manrope:wght@400;500;600;700;800&display=swap",xe=10.764,Ae=3.281,De=["estimate","color","prep","paint","done"],I=(a,t)=>{var n,o;return(Array.isArray(a.serviceAreas)?a.serviceAreas:(o=(n=a.serviceAreas)==null?void 0:n[t.id])!=null?o:[]).map(String).filter(Boolean)},Ve=(a,t)=>!Array.isArray(a==null?void 0:a.only)||!a.only.length||a.only.includes(t.id),Z=(a,t,n)=>a&&typeof a=="object"&&!Array.isArray(a)&&t.id in a?n(a[t.id]):"",ke=a=>String(a!=null?a:"").split(`
`).map(t=>t.trim()).filter(Boolean);function ua({l:a=0,w:t=0,h:n=0,doors:o=0,windows:r=0,door:c=20,win:i=15,ceiling:l=!1}){let s=Math.max(0,2*(a+t)*n-o*c-r*i);return{walls:Math.round(s),ceiling:l?Math.round(a*t):0}}function ma({walls:a=0,ceiling:t=0,coats:n={paint:2,labor:1},cover:o=350,paintPrice:r=0,low:c=0,high:i=0,ceilingMult:l=1.2,trim:s=0,cond:m=1,lead:g=0,perDay:h=900}){let d=a+t,y=d?Math.ceil(d*n.paint/o*1.1):0,f=y*r,M=(a+t*l)*n.labor*m*(1+s/100)*(1+g/100),k=Math.round(M*c+f),z=Math.round(M*i+f);return{area:Math.round(d),qty:y,paint:Math.round(f),low:k,high:z,days:d?Math.max(1,Math.ceil(d*n.labor*m/h)):0}}function Me(a,t){var o;if(t.default)return a;let n=a*(t.area==="m2"?xe:1)*((o=t.rate)!=null?o:1);return n>=20?W(n,"1"):Math.round(n*100)/100}var we=(a,t)=>{var o,r,c;let n=(o=a==null?void 0:a.prices)==null?void 0:o[t.id];return{low:(r=n==null?void 0:n.low)!=null?r:Me(Number(a==null?void 0:a.low)||0,t),high:(c=n==null?void 0:n.high)!=null?c:Me(Number(a==null?void 0:a.high)||0,t)}};function ga({site:a,catalog:t,i18n:n,template:o,basePath:r="/",siteUrl:c=a.domain}){let i=se(r),l=d=>new URL(i(d),c).href,s=t.markets,m=ie(a.bookingForm),g=m&&!m.error?m:null,h=s.map(d=>{var u,$,R,j,E,A,V,H;let y=d.lang,f=($=(u=n[y])!=null?u:n.en)!=null?$:n.vi,M=w=>U(w,y,"en"),k=q(y),z=d.area==="m2",D=w=>Number.isInteger(w)?new Intl.NumberFormat(k,{style:"currency",currency:d.currency,maximumFractionDigits:0}).format(w):re(w,d),S=((R=t.products)!=null?R:[]).filter(w=>Ve(w,d)).map(w=>({...w,from:w.startPrice?_(w.startPrice,d):null})),x=(E=(j=a.bookingChannels)==null?void 0:j[d.id])!=null?E:["phone"],N={contact:{...(A=a.contact)!=null?A:{},...(H=(V=a.branches)==null?void 0:V[d.id])!=null?H:{}},site:a,catalog:t,market:d,markets:s,lang:y,t:f,L:M,url:i,abs:l,money:D,m2:z,services:S,channels:x,template:o,gform:g,locale:k};return{path:`${d.id}/index.html`,html:He(N)}});return h.push({path:"index.html",html:$e({site:a,markets:s,url:i,abs:l})}),h}function He(a){var z,D,S,x,P,N;let{site:t,market:n,markets:o,lang:r,t:c,L:i,url:l,abs:s,locale:m,contact:g}=a,h=`${t.name} \xB7 ${i(t.tagline)}`,d=(z=t.theme)!=null?z:{},y=["primary","ink","bg","surface","soft","accent"].filter(u=>d[u]).map(u=>`--${u}:${d[u]}`).join(";"),f=(D=o.find(u=>u.default))!=null?D:o[0],M=o.map(u=>({id:u.id,lang:u.lang,country:u.country,currency:u.currency,href:l(`${u.id}/`)})),k=g;return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(h)}</title>
<meta name="description" content="${e(i(t.intro))}">
<link rel="canonical" href="${s(`${n.id}/`)}">
${o.map(u=>`<link rel="alternate" hreflang="${e(u.lang)}-${e(u.country)}" href="${s(`${u.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${s(`${f.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(h)}">
<meta property="og:description" content="${e(i(t.intro))}">
<meta property="og:url" content="${s(`${n.id}/`)}">
<meta property="og:site_name" content="${e(t.name)}">
<meta property="og:image" content="${e(s(B(t.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((S=d.primary)!=null?S:"#1E4D57")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ee}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${y}}</style>
${J(Xe(a))}${((x=t.faq)!=null?x:[]).length?J(ea(a)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(M))}' data-wa="${e(T((P=k.whatsapp)!=null?P:""))}" data-email="${e((N=k.email)!=null?N:"")}" data-copied="${e(c.copied)}" data-currency="${e(n.currency)}" data-lang="${e(r)}" data-locale="${e(m)}">
<a class="skip" href="#main">${e(c.skip)}</a>
${ue(c)}
${Oe(a)}
${Be(a)}
<main id="main">
  ${Fe(a)}
  ${Ge(a)}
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
</body>
</html>
`}function Oe({contact:a,site:t,market:n,markets:o,t:r,url:c}){let i=a;return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${c(`${n.id}/`)}">
      ${t.logo?`<img src="${e(L(c,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${v("roller",22)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <div class="top-act">
      ${o.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${v("globe",16)}<span>${e(n.id.toUpperCase())}</span></summary>
        <ul>${o.map(l=>`<li><a href="${c(`${l.id}/`)}" hreflang="${e(l.lang)}"${l.id===n.id?' aria-current="true"':""}>${e(l.country)} \xB7 ${e(l.currency)} ${e(de(l))}</a></li>`).join("")}</ul>
      </details>`:""}
      ${i.phone?`<a class="top-call" href="tel:${T(i.phone)}">${v("phone",18)}<span>${e(i.phone)}</span></a>`:""}
      <a class="btn btn--accent top-cta" href="#book">${e(r.nav.cta)}</a>
    </div>
  </div>
</header>`}function Be({t:a}){return`<nav class="rail" aria-label="${e(a.nav.chapters)}" data-rail>
  <span class="rail-bar" aria-hidden="true"><i data-rail-fill></i></span>
  <ol>${De.map((t,n)=>`<li><a href="#${t}" data-rail-to="${t}"><b>${String(n+1).padStart(2,"0")}</b><span>${e(a.ch[t].short)}</span></a></li>`).join("")}</ol>
</nav>`}function Fe({contact:a,site:t,t:n,L:o,url:r}){var l;let c=((l=t.stats)!=null?l:[]).filter(s=>o(s==null?void 0:s.value)&&o(s==null?void 0:s.label)),i=o(a.kicker)||o(t.heroKicker);return`<section class="hero" aria-labelledby="hero-title">
  <img class="hero-img" src="${e(L(r,t.heroImage||"photos/hero.webp"))}" alt="" width="1920" height="1080" fetchpriority="high">
  <div class="wrap hero-in">
    ${i?`<p class="kicker">${e(i)}</p>`:""}
    <h1 id="hero-title">${e(o(t.tagline))}</h1>
    ${o(t.intro)?`<p class="hero-lead">${e(o(t.intro))}</p>`:""}
    <p class="actions"><a class="btn btn--accent btn--lg" href="#estimate">${v("ruler",18)} ${e(n.hero.estimate)}</a><a class="btn btn--ghost btn--lg" href="#color">${v("roller",18)} ${e(n.hero.color)}</a></p>
    <ol class="hero-steps" aria-label="${e(n.nav.chapters)}">${De.map((s,m)=>`<li><a href="#${s}"><b>${String(m+1).padStart(2,"0")}</b> ${e(n.ch[s].short)}</a></li>`).join("")}</ol>
  </div>
  ${c.length?`<div class="stats"><ul class="wrap stats-in">${c.map(s=>`<li><b>${e(o(s.value))}</b><span>${e(o(s.label))}</span></li>`).join("")}</ul></div>`:""}
</section>`}function Ge({t:a,L:t,url:n,services:o,money:r}){return o.length?`<section class="sec" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.services.kicker)}</p><h2 id="sv-title" class="h2">${e(a.services.title)}</h2></div>
    <ul class="svc-grid">${o.map(c=>`<li class="svc">
      ${c.image?`<img src="${e(L(n,c.image))}" alt="" width="800" height="560" loading="lazy">`:""}
      <div class="svc-body">
        <h3 class="h3">${e(t(c.name))}</h3>
        ${t(c.description)?`<p class="muted">${e(t(c.description))}</p>`:""}
        ${c.from!=null?`<p class="svc-from">${e(c.from===0?a.services.free:a.services.from.replace("{price}",r(c.from)))}</p>`:""}
      </div>
    </li>`).join("")}</ul>
  </div>
</section>`:""}function O({site:a,t,L:n,url:o},r,c){var s;let i=(s=a.chapterImages)==null?void 0:s[r],l=t.ch[r];return`<header class="ch-head${i?" has-img":""}">
    ${i?`<img class="ch-img" src="${e(L(o,i))}" alt="" width="1920" height="800" loading="lazy">`:""}
    <div class="wrap ch-title"><span class="ch-n">${String(c).padStart(2,"0")}</span><div><p class="eyebrow">${e(l.kicker)}</p><h2 class="h2" id="${r}-title">${e(l.title)}</h2>${l.text?`<p class="lead">${e(l.text)}</p>`:""}</div></div>
  </header>`}function Ie(a){var A,V,H,w,Y,Q,X,ee,ae,te;let{site:t,market:n,t:o,L:r,money:c,m2:i}=a,l=(A=t.estimator)!=null?A:{},s=o.est,m=p=>i?Math.round(p/Ae*10)/10:p,g=p=>i?Math.round(p/xe*100)/100:p,h=((V=l.rooms)!=null?V:[]).filter(p=>(p==null?void 0:p.id)&&r(p.name)).map(p=>({id:p.id,n:r(p.name),l:m(Number(p.l)||0),w:m(Number(p.w)||0)})),d=((H=l.coats)!=null?H:[]).filter(p=>r(p==null?void 0:p.name)).map(p=>({n:r(p.name),paint:Number(p.paint)||2,labor:Number(p.labor)||1})),y=((w=l.conditions)!=null?w:[]).filter(p=>r(p==null?void 0:p.name)).map(p=>({n:r(p.name),mult:Number(p.mult)||1})),f=((Y=l.paints)!=null?Y:[]).filter(p=>(p==null?void 0:p.id)&&r(p.name)).map(p=>{var ne,oe;let b=(ne=p.prices)==null?void 0:ne[n.id],C=(b==null?void 0:b.mode)==="manual"?b.amount:i?Math.round((Number(p.basePrice)||0)/3.785*((oe=n.rate)!=null?oe:1)*100)/100:_(p,n);return{id:p.id,n:r(p.name),text:r(p.text),price:C}}),M=we(l.labor,n),k=(Q=l.exterior)!=null?Q:{},z=we(k,n),D=((X=k.stories)!=null?X:[]).filter(p=>r(p==null?void 0:p.name)).map(p=>({n:r(p.name),h:m(Number(p.h)||9)})),S=((ee=k.sidings)!=null?ee:[]).filter(p=>r(p==null?void 0:p.name)).map(p=>({n:r(p.name),mult:Number(p.mult)||1})),x=(ae=t.lead)==null?void 0:ae[n.id];if(!h.length||!f.length)return"";let P=i?o.units.m2:o.units.ft2,N=i?o.units.m:o.units.ft,u=i?o.units.l:o.units.gal,$={h:m(Number(l.height)||8),door:g(Number(l.door)||20),win:g(Number(l.window)||15),cover:i?Number(l.coverageM2)||10:Number(l.coverage)||350,extCover:i?Number(k.coverageM2)||8:Number(k.coverage)||300,ceil:Number(l.ceilingMult)||1.2,trim:Number(l.trimAdd)||0,perDay:g(Number(l.perDay)||900),extPerDay:g(Number(k.perDay)||700),low:M.low,high:M.high,extLow:z.low,extHigh:z.high,lead:x?{year:Number(x.year)||0,add:Number(x.add)||0}:null,rooms:h,coats:d,conds:y,paints:f.map(({id:p,n:b,price:C})=>({id:p,n:b,price:C})),stories:D,sidings:S,m2:i},R={unit:P,len:N,vol:u,days:s.days,day:s.day,room:s.room,leadOn:s.leadOn,perVol:s.perVol},j=h[0],E=(p,b)=>`<li class="room" data-room>
      <label class="field f-type"><span>${e(s.room)} <b data-room-n>${b+1}</b></span><select name="type" data-type>${h.map(C=>`<option value="${e(C.id)}"${C.id===p.id?" selected":""}>${e(C.n)}</option>`).join("")}</select></label>
      <label class="field f-num"><span>${e(s.length)} (${e(N)})</span><input type="number" name="l" min="1" max="200" step="${i?.1:.5}" value="${p.l}" inputmode="decimal"></label>
      <label class="field f-num"><span>${e(s.width)} (${e(N)})</span><input type="number" name="w" min="1" max="200" step="${i?.1:.5}" value="${p.w}" inputmode="decimal"></label>
      <label class="field f-num"><span>${e(s.doors)}</span><input type="number" name="doors" min="0" max="12" step="1" value="1" inputmode="numeric"></label>
      <label class="field f-num"><span>${e(s.windows)}</span><input type="number" name="windows" min="0" max="20" step="1" value="${b?1:2}" inputmode="numeric"></label>
      <label class="check f-ceil"><input type="checkbox" name="ceiling"${b?"":" checked"}><span>${e(s.ceiling)}</span></label>
      <button type="button" class="x" data-del aria-label="${e(s.remove)}">\xD7</button>
    </li>`;return`<section class="ch" id="estimate" aria-labelledby="estimate-title" data-ch>
  ${O(a,"estimate",1)}
  <div class="wrap">
    <div class="est" data-est data-cfg='${e(JSON.stringify($))}' data-l='${e(JSON.stringify(R))}'>
      <form class="est-form card" data-est-form onsubmit="return false">
        <div class="tabs" role="radiogroup" aria-label="${e(s.mode)}">
          <label class="tab"><input type="radio" name="mode" value="in" checked><span>${v("home",16)} ${e(s.inside)}</span></label>
          ${D.length&&S.length?`<label class="tab"><input type="radio" name="mode" value="out"><span>${v("sun",16)} ${e(s.outside)}</span></label>`:""}
        </div>
        <div data-pane="in">
          <ul class="rooms" data-rooms>${E(j,0)}</ul>
          <template data-room-tpl>${E((te=h[1])!=null?te:j,1)}</template>
          <button type="button" class="btn btn--line" data-add-room>${v("plus",16)} ${e(s.addRoom)}</button>
          <div class="row3">
            <label class="field"><span>${e(s.height)} (${e(N)})</span><input type="number" name="h" min="${i?2:7}" max="${i?6:20}" step="${i?.1:.5}" value="${$.h}" inputmode="decimal"></label>
            ${d.length?`<label class="field"><span>${e(s.coats)}</span><select name="coats">${d.map((p,b)=>`<option value="${b}"${b===1?" selected":""}>${e(p.n)}</option>`).join("")}</select></label>`:""}
            ${y.length?`<label class="field"><span>${e(s.cond)}</span><select name="cond">${y.map((p,b)=>`<option value="${b}">${e(p.n)}</option>`).join("")}</select></label>`:""}
          </div>
          ${$.trim?`<label class="check"><input type="checkbox" name="trim" checked><span>${e(s.trim)} <small>${e(s.trimHint.replace("{n}",$.trim))}</small></span></label>`:""}
        </div>
        ${D.length&&S.length?`<div data-pane="out" hidden>
          <div class="row3">
            <label class="field"><span>${e(s.footprint)} (${e(P)})</span><input type="number" name="fp" min="${i?30:300}" max="${i?1500:15e3}" step="${i?5:50}" value="${i?90:1e3}" inputmode="numeric"></label>
            <label class="field"><span>${e(s.stories)}</span><select name="stories">${D.map((p,b)=>`<option value="${b}"${b===1?" selected":""}>${e(p.n)}</option>`).join("")}</select></label>
            <label class="field"><span>${e(s.siding)}</span><select name="siding">${S.map((p,b)=>`<option value="${b}">${e(p.n)}</option>`).join("")}</select></label>
          </div>
          <p class="hint">${e(s.outHint)}</p>
        </div>`:""}
        <fieldset class="field"><legend>${e(s.paint)}</legend>
          <div class="paints">${f.map((p,b)=>`<label class="pt"><input type="radio" name="paint" value="${e(p.id)}"${b===1||f.length===1?" checked":""}><span><b>${e(p.n)}</b>${p.text?`<small>${e(p.text)}</small>`:""}<em>${e(s.perVol.replace("{price}",c(p.price)).replace("{unit}",u))}</em></span></label>`).join("")}</div>
        </fieldset>
        ${$.lead?`<label class="field f-year"><span>${e(s.year)}</span><input type="number" name="year" min="1700" max="2030" step="1" placeholder="${$.lead.year+12}" inputmode="numeric"><small class="hint">${e(s.yearHint)}</small></label>`:""}
      </form>
      <div class="est-out card" aria-live="polite">
        <p class="eyebrow">${e(s.result)}</p>
        <p class="est-price" data-e-price>\u2014</p>
        <dl class="est-dl">
          <div><dt>${e(s.areaOut)}</dt><dd data-e-area>\u2014</dd></div>
          <div><dt>${e(s.buy)}</dt><dd data-e-qty>\u2014</dd></div>
          <div><dt>${e(s.paintCost)}</dt><dd data-e-paint>\u2014</dd></div>
          <div><dt>${e(s.time)}</dt><dd data-e-days>\u2014</dd></div>
        </dl>
        <p class="warn" data-e-lead hidden>${v("alert",16)} <span>${e(x?r(x.text):"")}</span></p>
        <p class="hint">${e(Z(t.priceNote,n,r)||s.note)}</p>
        <a class="btn btn--accent btn--lg btn--full" href="#book" data-to-book>${v("calendar",18)} ${e(s.book)}</a>
      </div>
    </div>
  </div>
</section>`}function Ue(a){var m,g;let{site:t,t:n,L:o}=a,r=((m=t.palettes)!=null?m:[]).filter(h=>{var d;return o(h==null?void 0:h.name)&&((d=h.colors)!=null?d:[]).length}),c=((g=t.sheens)!=null?g:[]).filter(h=>o(h==null?void 0:h.name));if(!r.length)return"";let i=n.color,l=r[0].colors[0],s=h=>/^#[0-9a-f]{6}$/i.test(h!=null?h:"")?h:"#CCCCCC";return`<section class="ch ch--soft" id="color" aria-labelledby="color-title" data-ch>
  ${O(a,"color",2)}
  <div class="wrap">
    <div class="colors" data-colors>
      <div class="scene" style="--wall:${s(l.hex)}" data-scene aria-hidden="true">
        <span class="sc-wall"></span><span class="sc-win"></span><span class="sc-art"></span><span class="sc-trim"></span><span class="sc-floor"></span>
        <svg class="sc-sofa" viewBox="0 0 300 110"><path d="M20 40h260v50H20z" fill="#3E3A36"/><path d="M40 10h220v40H40z" fill="#4A4540"/><path d="M8 34h34v58H8zM258 34h34v58h-34z" fill="#36322E"/><path d="M30 92h8v14h-8zM262 92h8v14h-8z" fill="#2A2724"/></svg>
        <svg class="sc-lamp" viewBox="0 0 60 200"><path d="M10 10h40l-8 40H18z" fill="#F4E9D2"/><path d="M29 50h2v140h-2z" fill="#2A2724"/><path d="M14 190h32v6H14z" fill="#2A2724"/></svg>
      </div>
      <div class="pal-side">
        <p class="sel"><span class="sel-dot" data-sel-dot style="background:${s(l.hex)}"></span><span><b data-sel-name>${e(o(l.name))}</b><small data-sel-hex>${e(s(l.hex))}</small></span></p>
        ${r.map(h=>`<div class="pal"><p class="pal-n">${e(o(h.name))}</p><div class="sw">${h.colors.filter(d=>o(d==null?void 0:d.name)).map((d,y)=>`<button type="button" class="swatch" style="background:${s(d.hex)}" data-hex="${e(s(d.hex))}" data-name="${e(o(d.name))}" aria-pressed="${d===l?"true":"false"}" title="${e(o(d.name))}"><span class="sr">${e(o(d.name))}</span></button>`).join("")}</div></div>`).join("")}
        <p class="hint">${e(i.hint)}</p>
        <a class="btn btn--line" href="#book" data-use-color>${v("check",16)} ${e(i.use)}</a>
      </div>
    </div>
    ${c.length?`<h3 class="h3 mt">${e(i.sheens)}</h3><ul class="sheens">${c.map((h,d)=>`<li><span class="sh-chip" style="--g:${(d+1)/c.length}" aria-hidden="true"></span><b>${e(o(h.name))}</b><small>${e(o(h.where))}</small></li>`).join("")}</ul>`:""}
  </div>
</section>`}function We(a){var m;let{site:t,market:n,t:o,L:r}=a,c=ke(r(t.prepWe)),i=ke(r(t.prepYou));if(!c.length&&!i.length)return"";let l=(m=t.lead)==null?void 0:m[n.id],s=o.prep;return`<section class="ch" id="prep" aria-labelledby="prep-title" data-ch>
  ${O(a,"prep",3)}
  <div class="wrap">
    <div class="prep">
      ${c.length?`<div class="card"><h3 class="h3">${v("roller",22)} ${e(s.we)}</h3><ul class="ticks">${c.map(g=>`<li>${v("check",16)} ${e(g)}</li>`).join("")}</ul></div>`:""}
      ${i.length?`<div class="card"><h3 class="h3">${v("home",22)} ${e(s.you)}</h3><ul class="ticks">${i.map(g=>`<li>${v("check",16)} ${e(g)}</li>`).join("")}</ul></div>`:""}
    </div>
    ${l&&r(l.text)?`<p class="lead-box">${v("shield",20)} <span><b>${e(s.lead.replace("{year}",l.year))}</b> ${e(r(l.text))}</span></p>`:""}
  </div>
</section>`}function _e(a){var h,d,y;let{site:t,market:n,t:o,L:r,url:c,lang:i}=a,l=((h=t.days)!=null?h:[]).filter(f=>r(f==null?void 0:f.title)),s=((y=(d=t.window)==null?void 0:d[n.id])!=null?y:[]).map(Number);if(!l.length&&!s.length)return"";let m=o.paint,g=f=>new Intl.DateTimeFormat(q(i),{month:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2026,f-1,15)));return`<section class="ch ch--soft" id="paint" aria-labelledby="paint-title" data-ch>
  ${O(a,"paint",4)}
  <div class="wrap">
    ${l.length?`<ol class="story">${l.map((f,M)=>`<li class="st${M%2?" st--r":""}">
      ${f.image?`<img src="${e(L(c,f.image))}" alt="${e(r(f.title))}" width="900" height="640" loading="lazy">`:""}
      <div class="st-t">${r(f.day)?`<p class="st-day">${e(r(f.day))}</p>`:""}<h3>${e(r(f.title))}</h3><p class="muted">${e(r(f.text))}</p></div>
    </li>`).join("")}</ol>`:""}
    ${s.length?`<div class="win card" data-win='${e(JSON.stringify(s))}'>
      <h3 class="h3">${v("sun",22)} ${e(m.window)}</h3>
      <ol class="months">${Array.from({length:12},(f,M)=>M+1).map(f=>`<li data-m="${f}" class="${s.includes(f)?"ok":""}"><span>${e(g(f))}</span><i class="sr">${e(s.includes(f)?m.good:m.bad)}</i></li>`).join("")}</ol>
      <p class="win-now" data-win-now data-ok="${e(m.nowOk)}" data-bad="${e(m.nowBad)}" hidden></p>
      <p class="hint">${e(Z(t.windowNote,n,r)||m.note)}</p>
    </div>`:""}
  </div>
</section>`}function Ke(a){var h;let{site:t,market:n,t:o,L:r,lang:c}=a,i=Z(t.licenses,n,r),l=((h=t.warranty)!=null?h:[]).filter(d=>r(d==null?void 0:d.title)),s=me(t,o,c,"btn btn--line"),m=fe(t),g=t.showReviews!==!1&&(m.length||s);return!i&&!l.length&&!g?"":`<section class="ch" id="done" aria-labelledby="done-title" data-ch>
  ${O(a,"done",5)}
  <div class="wrap">
    ${l.length||i?`<div class="trust">
      ${l.length?`<ul class="war">${l.map(d=>`<li><b>${e(r(d.value))}</b><span><strong>${e(r(d.title))}</strong>${r(d.text)?`<small>${e(r(d.text))}</small>`:""}</span></li>`).join("")}</ul>`:""}
      ${i?`<p class="lic">${v("shield",18)} ${e(i)}</p>`:""}
    </div>`:""}
    ${g?`<h3 class="h3 mt" id="reviews">${e(o.reviews.title)}</h3>
    ${be(m,c,"reviews",d=>`<figure class="review">
      <p class="stars" aria-label="${e(d.rating)}/5">${Array.from({length:5},(y,f)=>`<span class="${f<d.rating?"on":""}">${v("star",16)}</span>`).join("")}</p>
      <blockquote>${e(r(d.text))}</blockquote>
      <figcaption>${e(d.name)}${r(d.bought)?`<small>${e(r(d.bought))}</small>`:""}${ve(d,c)}</figcaption>
    </figure>`)}${s}`:""}
  </div>
</section>`}function Je({site:a,t,L:n,url:o}){var c;let r=((c=a.projects)!=null?c:[]).filter(i=>(i==null?void 0:i.image)&&n(i.title));return r.length?`<section class="sec sec--dark" id="projects" aria-labelledby="pj-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.projects.kicker)}</p><h2 id="pj-title" class="h2">${e(t.projects.title)}</h2></div>
    <ul class="proj">${r.map((i,l)=>`<li class="${l===0?"proj-big":""}"><figure>
      <img src="${e(L(o,i.image))}" alt="${e(n(i.title))}" width="900" height="640" loading="lazy">
      <figcaption><b>${e(n(i.title))}</b>${n(i.place)?`<span>${e(n(i.place))}</span>`:""}</figcaption>
    </figure></li>`).join("")}</ul>
  </div>
</section>`:""}function Ze({site:a,t,L:n}){var r;let o=((r=a.faq)!=null?r:[]).filter(c=>n(c==null?void 0:c.q));return o.length?`<section class="sec sec--soft" id="faq" aria-labelledby="fq-title">
  <div class="wrap faq-wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.faq.kicker)}</p><h2 id="fq-title" class="h2">${e(t.faq.title)}</h2></div>
    <div class="faq">${o.map((c,i)=>`<details${i===0?" open":""}><summary>${e(n(c.q))}</summary><p>${e(n(c.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ye(a){var D,S,x,P,N;let{site:t,market:n,t:o,L:r,channels:c,gform:i,contact:l,services:s}=a,m=l,g=o.form,h=o.book,d=i?` data-gform="${e(i.action)}" data-gmap='${e(JSON.stringify(i.fields))}'`:"",y=o.orderText.replace(/\{\w+\}/g,"\u2026"),f=u=>c.map(($,R)=>{var j;return`<button type="submit" class="btn btn--lg btn--full ${u!=null?u:R?"btn--line":"btn--accent"}" data-channel="${e($)}" data-href="${e(K($,m,y))}">${v($,18)} ${e($==="phone"?g.callBtn:g.send.replace("{channel}",(j=o.via[$])!=null?j:$))}</button>`}).join(""),M=encodeURIComponent((D=m.mapQuery)!=null?D:r(m.address)),k=u=>u.length===7?o.visit.everyDay:ce(u,o.days),z=((x=(S=t.window)==null?void 0:S[n.id])!=null?x:[]).map(Number);return`<section class="sec" id="book" aria-labelledby="bk-title">
  <div class="wrap inspect">
    <div>
      <div class="sec-head"><p class="eyebrow">${e(h.kicker)}</p><h2 id="bk-title" class="h2">${e(h.title)}</h2><p class="lead">${e(h.text)}</p></div>
      <form class="card form" data-req novalidate${d} data-text="${e(o.orderText)}" data-market="${e(`${n.id.toUpperCase()} \xB7 ${n.currency}`)}"
        data-areas='${e(JSON.stringify(I(t,n)))}' data-closed='${e(JSON.stringify((P=t.closedDays)!=null?P:[]))}' data-win='${e(JSON.stringify(z))}'
        data-l='${e(JSON.stringify({inArea:h.inArea,out:h.out,closed:h.closed,cold:h.cold}))}'>
        <div class="order-fields">
          <p class="chosen" data-chosen hidden></p>
          <div class="row2">
            <label class="field"><span>${e(h.zip)}</span><input name="zip" maxlength="40" autocomplete="postal-code" placeholder="${e(n.id==="us"?"23220":h.zipHint)}" data-zip></label>
            ${s.length?`<label class="field"><span>${e(h.job)}</span><select name="job" data-job>${s.map(u=>`<option data-out="${u.outdoor?1:0}">${e(r(u.name))}</option>`).join("")}</select></label>`:""}
          </div>
          <p class="area-msg" data-area-msg hidden></p>
          <div class="row2">
            <label class="field"><span>${e(h.date)}</span><input name="date" type="date" data-date></label>
            <label class="field"><span>${e(h.color)}</span><input name="color" maxlength="80" placeholder="${e(h.colorHint)}" data-color></label>
          </div>
          <p class="hint warn" data-date-msg hidden></p>
          <label class="field"><span>${e(h.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
          <div class="row2">
            <label class="field"><span>${e(g.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(g.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
          </div>
          <label class="field"><span>${e(g.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${e(g.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(g.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(g.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${v("calendar",18)} ${e(g.submit)}</button>
          <p class="hint">${e(g.privacy)}</p>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${v(i?"check":"arrow",22)} ${e(i?g.done:g.stepTitle)}</p>
          <p>${e(i?g.doneText:g.stepText)}</p>
          <div class="buy">${f(i?"btn--line":void 0)}</div>
          ${i?"":`<button type="button" class="link back" data-edit>${e(g.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
    <aside class="card visit">
      <h3 class="h3">${e(o.visit.title)}</h3>
      ${r(m.address)?`<p class="addr">${v("pin",18)} <span>${e(r(m.address))}</span></p>`:""}
      ${I(t,n).length?`<p class="areas">${v("route",18)} <span>${e(o.visit.areas)}: ${e(I(t,n).filter(u=>!/^\d/.test(u)).join(", "))}</span></p>`:""}
      ${((N=t.hours)!=null?N:[]).length?`<table class="hours"><tbody>${t.hours.map(u=>`<tr><th scope="row">${e(k(u.days))}</th><td>${e(u.open)} \u2013 ${e(u.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="map"><iframe title="${e(o.visit.title)}" src="https://www.google.com/maps?q=${M}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${c.map(u=>{var $;return`<a class="btn btn--line" href="${e(K(u,m))}" ${he(u)}>${v(u,18)} ${e(($=o.via[u])!=null?$:u)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Qe({contact:a,site:t,t:n,L:o,market:r}){var l;let c=a,i=Object.entries((l=t.social)!=null?l:{}).filter(([,s])=>s);return`<footer class="footer">
  <div class="wrap foot-in">
    <div>
      <p class="foot-name">${e(t.name)}</p>
      ${o(c.address)?`<p>${e(o(c.address))}</p>`:""}
      <p>${c.phone?`${e(n.footer.hotline)}: <a href="tel:${T(c.phone)}">${e(c.phone)}</a>`:""}${c.email?` \xB7 <a href="mailto:${e(c.email)}">${e(c.email)}</a>`:""}</p>
      ${i.length?`<p class="social">${i.map(([s,m])=>`<a href="${e(m)}" target="_blank" rel="noopener">${e(s==="tiktok"?"TikTok":s==="youtube"?"YouTube":s[0].toUpperCase()+s.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    </div>
    ${o(t.disclaimer)?`<p class="disclaimer">${e(o(t.disclaimer))}</p>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ye(t,n,r.lang)}</div>
</footer>`}function Xe({contact:a,site:t,market:n,L:o,abs:r,services:c}){var l;let i=a;return{"@context":"https://schema.org","@type":"HousePainter",name:t.name,url:r(`${n.id}/`),description:o(t.intro),image:r(B(t.heroImage||"photos/hero.webp")),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:o(i.address)},areaServed:I(t,n),openingHoursSpecification:pe((l=t.hours)!=null?l:[]),makesOffer:c.map(s=>({"@type":"Offer",name:o(s.name),...s.from!=null?{priceSpecification:{"@type":"PriceSpecification",minPrice:s.from,priceCurrency:n.currency}}:{}}))}}var ea=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{ma as paintEstimate,ga as renderSite,ua as roomArea};
