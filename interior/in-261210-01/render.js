var Be={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>Be[t]);function _(a,t,n="vi"){var o,r,p;return a==null?"":typeof a!="object"?String(a):(p=(r=(o=a[t])!=null?o:a[n])!=null?r:Object.values(a)[0])!=null?p:""}var Oe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},G=a=>{var t;return(t=Oe[a])!=null?t:"en-US"};function Fe(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function ee(a,t){var o,r;if(t.default)return a.basePrice;let n=(r=(o=a.prices)==null?void 0:o[t.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:Fe(a.basePrice*t.rate,t.rounding)}var He=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function re(a,t){let n={style:"currency",currency:t.currency};return He.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(G(t.lang),n).format(a)}function oe(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var U=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,R=(a,t)=>{let n=U(t);return n==null?t:a(n)},I=(a="")=>String(a).replace(/\D/g,"");function te(a,t,n=""){switch(a){case"phone":return`tel:${I(t.phone)}`;case"zalo":return`https://zalo.me/${I(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${I(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var K=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,Ie=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function se(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,p]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let l=p.trim().replace(/^\{|\}$/g,"").toLowerCase();Ie.includes(l)&&(o[l]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var J={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var Ge={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(a,t=20,n="")=>{var o;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=Ge[a])!=null?o:""}</svg>`},Z=[1,2,3,4,5,6,0],We=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ce(a,t){let n=a.map(r=>Z.indexOf(r)).sort((r,p)=>r-p);return n.every((r,p)=>p===0||r===n[p-1]+1)&&n.length>2?`${t[Z[n[0]]]} \u2013 ${t[Z[n.at(-1)]]}`:n.map(r=>t[Z[r]]).join(", ")}var de=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>We[n]),opens:t.open,closes:t.close}));function X(a){var n,o;return(o=(n=new Intl.NumberFormat(G(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:a.currency}var pe=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',he=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,ue=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},ie={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ue=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,_e=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&Ue.test(n.hostname)?n.href:""}catch{return""}},me=(a,t,n,o="btn btn--line")=>{var l;let r=_e(a);if(!r)return"";let p=typeof t.reviews=="object"&&((l=t.reviews)==null?void 0:l.google)||ie[n]||ie.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${f("star",16)} ${e(p)}</a></p>`},Y={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ge={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},fe=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function be(a,t){var p,l,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((p=a==null?void 0:a.date)!=null?p:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((l=n[3])!=null?l:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=ge[t])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function Ke(a,t){var l,c;let n=a.filter(s=>s.rating>=1&&s.rating<=5);if(n.length<2)return"";let o=n.reduce((s,m)=>s+Number(m.rating),0)/n.length,r=(l=Y[t])!=null?l:Y.en,p=new Intl.NumberFormat((c=ge[t])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${p}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function ve(a,t,n,o){var l;if(!a.length)return"";let r=(l=Y[t])!=null?l:Y.en,p=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?r.prev:r.next)}">${f("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ke(a,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(o).join("")}</div>
      <div class="rv-nav" hidden>${p("prev")}${p("next")}</div>
    </div>${Je}`}var Je=`<style>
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
upd()}})()<\/script>`,le={vi:{label:"Chia s\u1EBB",native:"G\u1EEDi qua Zalo, Messenger\u2026",copy:"Sao ch\xE9p link",copied:"\u0110\xE3 sao ch\xE9p"},en:{label:"Share",native:"Send via apps\u2026",copy:"Copy link",copied:"Copied"},ja:{label:"\u30B7\u30A7\u30A2",native:"\u30A2\u30D7\u30EA\u3067\u9001\u308B\u2026",copy:"\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F"},ko:{label:"\uACF5\uC720",native:"\uC571\uC73C\uB85C \uBCF4\uB0B4\uAE30\u2026",copy:"\uB9C1\uD06C \uBCF5\uC0AC",copied:"\uBCF5\uC0AC\uB428"},zh:{label:"\u5206\u4EAB",native:"\u901A\u8FC7\u5E94\u7528\u53D1\u9001\u2026",copy:"\u590D\u5236\u94FE\u63A5",copied:"\u5DF2\u590D\u5236"},th:{label:"\u0E41\u0E0A\u0E23\u0E4C",native:"\u0E2A\u0E48\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E41\u0E2D\u0E1B\u2026",copy:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C",copied:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27"},id:{label:"Bagikan",native:"Kirim lewat aplikasi\u2026",copy:"Salin tautan",copied:"Tersalin"},es:{label:"Compartir",native:"Enviar por apps\u2026",copy:"Copiar enlace",copied:"Copiado"},fr:{label:"Partager",native:"Envoyer via une app\u2026",copy:"Copier le lien",copied:"Copi\xE9"},de:{label:"Teilen",native:"Per App senden\u2026",copy:"Link kopieren",copied:"Kopiert"},pt:{label:"Compartilhar",native:"Enviar por apps\u2026",copy:"Copiar link",copied:"Copiado"},ru:{label:"\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F",native:"\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435\u2026",copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E"}};function ye(a){var o;let t=(o=le[a])!=null?o:le.en,n="display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;font:inherit;font-size:13px;text-decoration:none;cursor:pointer;opacity:.85";return`<div class="kp-share" data-share data-copied="${e(t.copied)}" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:18px;font-size:13px">
      <span style="opacity:.65">${e(t.label)}</span>
      <button type="button" data-share-native hidden style="${n}">${f("share",15)} ${e(t.native)}</button>
      <a data-share-fb href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener" style="${n}">${f("facebook",15)} Facebook</a>
      <button type="button" data-share-copy style="${n}">${f("link",15)} <span>${e(t.copy)}</span></button>
    </div>`}var $e=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function ke({site:a,markets:t,url:n,abs:o}){var l;let r=(l=t.find(c=>c.default))!=null?l:t[0],p=t.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${t.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(p)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ze="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Be+Vietnam+Pro:wght@400;500;600&display=swap",xe=12;function we(a,t){var n;return((n=a.products)!=null?n:[]).filter(o=>!Array.isArray(o.onlyIn)||!o.onlyIn.length||o.onlyIn.includes(t.id)).map(o=>{var r;return{...o,variants:((r=o.variants)!=null?r:[]).map(p=>({...p,price:ee(p,t)})).filter(p=>p.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(r=>r.price))}))}var ze=a=>String(a).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();function Se(a){var r;let t='fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"',n=(p,l,c,s,m,b)=>Array.from({length:m-1},(v,h)=>`<path d="M${p+c/m*(h+1)} ${l}v${s}"/>`).join("")+Array.from({length:b-1},(v,h)=>`<path d="M${p} ${l+s/b*(h+1)}h${c}"/>`).join("");return`<svg class="art" viewBox="0 0 400 300" role="img" aria-hidden="true">${(r={station:`<rect x="90" y="95" width="220" height="150" rx="22" ${t}/><path d="M140 95V70a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v25" ${t}/><rect x="115" y="120" width="80" height="50" rx="8" class="fill-a"/><circle cx="245" cy="140" r="14" ${t}/><circle cx="280" cy="140" r="14" ${t}/><path d="M120 205h40M180 205h40M240 205h40" ${t}/>`,wall:`<rect x="140" y="40" width="120" height="220" rx="16" ${t}/><rect x="190" y="70" width="20" height="90" rx="10" class="fill-a"/><path d="M165 220h70" ${t}/>`,tower:`<rect x="120" y="60" width="160" height="70" rx="12" ${t}/><rect x="120" y="140" width="160" height="70" rx="12" ${t}/><path d="M110 225h180v25H110z" ${t}/><rect x="140" y="82" width="40" height="10" rx="5" class="fill-a"/><rect x="140" y="162" width="40" height="10" rx="5" class="fill-a"/>`,battery:`<rect x="90" y="100" width="220" height="140" rx="14" ${t}/><path d="M130 100V80h40v20M230 100V80h40v20" ${t}/><path d="M140 160h30M155 145v30M235 160h30" ${t}/><rect x="110" y="205" width="180" height="14" rx="7" class="fill-a"/>`,inverter:`<rect x="100" y="50" width="200" height="200" rx="16" ${t}/><rect x="130" y="80" width="90" height="50" rx="6" class="fill-a"/><path d="M130 170h140M130 195h140M130 220h140" ${t}/><circle cx="255" cy="105" r="10" ${t}/>`,micro:`<rect x="110" y="110" width="180" height="80" rx="10" ${t}/><path d="M110 150H60M290 150h50M60 150v50M340 150v-50" ${t}/><rect x="140" y="135" width="40" height="10" rx="5" class="fill-a"/>`,flex:`<path d="M60 200c60-40 220-40 280 0l-20-110c-60-25-180-25-240 0z" ${t}/><g ${t} stroke-width="3" opacity=".7"><path d="M120 172l-10-92M180 164l-4-90M240 164l4-90M300 172l10-92"/><path d="M75 125c70-25 180-25 250 0"/></g><path d="M80 100l60-20" class="stroke-a" stroke-width="6" fill="none" stroke-linecap="round"/>`,bracket:`<path d="M70 210h60v-90h60" ${t}/><path d="M210 210h60v-90h60" ${t}/><circle cx="100" cy="210" r="6" class="fill-a"/><circle cx="160" cy="120" r="6" class="fill-a"/><circle cx="240" cy="210" r="6" class="fill-a"/><circle cx="300" cy="120" r="6" class="fill-a"/>`,rv:`<path d="M50 220V120a20 20 0 0 1 20-20h200l60 50v70z" ${t}/><circle cx="110" cy="225" r="22" ${t}/><circle cx="280" cy="225" r="22" ${t}/><path d="M90 85h70l-6-20H96zM180 85h70l-6-20h-58z" class="fill-a"/><path d="M80 140h60M170 140h60" ${t}/>`,panel:`<path d="M80 70h240l-30 170H110z" ${t}/><g ${t} stroke-width="3">${n(95,70,210,170,4,4)}</g>`}[a])!=null?r:""}</svg>`}function zt({site:a,catalog:t,i18n:n,template:o,basePath:r="/",siteUrl:p=a.domain}){var g,k,u,$,D,z,M,S,j,C,P,T,L,i,d,w,A,E,V,B,W,y,q,O;let l=oe(r),c=x=>new URL(l(x),p).href,s=t.markets,m=(x,F)=>`${F.id}/${_(x.slug,F.lang,"en")||x.id}/`,b=se(a.orderForm),v=b&&!b.error?b:null,h=[];for(let x of s){let F=x.lang,Ne=(k=(g=n[F])!=null?g:n.en)!=null?k:n.vi,Pe=N=>_(N,F,"en"),ae=we(t,x),je=($=(u=a.orderChannels)==null?void 0:u[x.id])!=null?$:["phone"],Ce=N=>Number.isInteger(N)?new Intl.NumberFormat(G(F),{style:"currency",currency:x.currency,maximumFractionDigits:0}).format(N):re(N,x),Te=(N,Ee)=>(N!=null?N:[]).find(Ve=>Ve.id===Ee),H=(D=a.shipping)!=null?D:{},Q=N=>N==null||N===""?null:ee({basePrice:Number(N)},x),Le={fee:(j=(S=(M=(z=H.prices)==null?void 0:z[x.id])==null?void 0:M.fee)!=null?S:Q(H.fee))!=null?j:0,free:(T=(P=(C=H.prices)==null?void 0:C[x.id])==null?void 0:P.freeFrom)!=null?T:Q(H.freeFrom),freight:(w=(d=(i=(L=H.prices)==null?void 0:L[x.id])==null?void 0:i.freight)!=null?d:Q(H.freight))!=null?w:0},qe={...(A=a.contact)!=null?A:{},...(V=(E=a.branches)==null?void 0:E[x.id])!=null?V:{}},Re=(q=(y=(W=(B=a.branches)==null?void 0:B[x.id])==null?void 0:W.timezone)!=null?y:a.timezone)!=null?q:"America/Phoenix",Ae=((O=x.units)!=null?O:x.country==="US"?"imperial":"metric")==="metric",ne={site:a,catalog:t,market:x,markets:s,lang:F,t:Ne,L:Pe,url:l,abs:c,channels:je,money:Ce,items:ae,productPath:m,template:o,gform:v,byId:Te,ship:Le,contact:qe,tz:Re,metric:Ae};h.push({path:`${x.id}/index.html`,html:Me(ne,{kind:"home"})});for(let N of ae)h.push({path:`${m(N,x)}index.html`,html:Me(ne,{kind:"product",product:N})})}return h.push({path:"index.html",html:ke({site:a,markets:s,url:l,abs:c})}),h}function Me(a,t){var w,A,E,V,B,W;let{site:n,market:o,markets:r,lang:p,t:l,L:c,url:s,abs:m,catalog:b,productPath:v,gform:h,contact:g,tz:k}=a,u=t.kind==="home",$=t.product,D=u?`${o.id}/`:v($,o),z=u?`${n.name} \xB7 ${c(n.tagline)}`:`${c($.name)} \xB7 ${n.name}`,M=u?c(n.intro):`${c($.description)} ${a.money($.from)}.`,S=r.map(y=>{var q;return u?{m:y,href:`${y.id}/`}:we({products:[((q=b.products)!=null?q:[]).find(O=>O.id===$.id)]},y).length?{m:y,href:v($,y)}:null}).filter(Boolean),j=y=>{var q,O;return(O=(q=S.find(x=>x.m.id===y.id))==null?void 0:q.href)!=null?O:`${y.id}/`},C=(w=r.find(y=>y.default))!=null?w:r[0],P=(A=n.theme)!=null?A:{},T=["primary","ink","bg","surface","soft","accent"].filter(y=>P[y]).map(y=>`--${y}:${P[y]}`).join(";"),L=r.map(y=>({id:y.id,lang:y.lang,country:y.country,currency:y.currency,href:s(j(y))})),i=m(U((u?n.heroImage:$.image)||n.heroImage||"photos/hero.webp")),d=h?` data-gform="${e(h.action)}" data-gmap='${e(JSON.stringify(h.fields))}'`:"";return`<!doctype html>
<html lang="${e(p)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(z)}</title>
<meta name="description" content="${e(M)}">
<link rel="canonical" href="${m(D)}">
${S.map(({m:y,href:q})=>`<link rel="alternate" hreflang="${e(y.lang)}-${e(y.country)}" href="${m(q)}">`).join(`
`)}
${S.some(y=>y.m.id===C.id)?`<link rel="alternate" hreflang="x-default" href="${m(j(C))}">`:""}
<meta property="og:type" content="${u?"website":"product"}">
<meta property="og:title" content="${e(z)}">
<meta property="og:description" content="${e(M)}">
<meta property="og:url" content="${m(D)}">
<meta property="og:image" content="${e(i)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta name="theme-color" content="${e((E=P.bg)!=null?E:"#FAFAF6")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ze}">
<link rel="stylesheet" href="${s("assets/style.css")}">
<style>:root{${T}}</style>
<noscript><style>.calc-out,.bk-out,[data-cart-open]{display:none}</style></noscript>
${u?K(dt(a))+(((V=n.faq)!=null?V:[]).length?K(pt(a)):""):K(ht(a,$))}
<script src="${s("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(o.id)}" data-markets='${e(JSON.stringify(L))}' data-copied="${e(l.copied)}" data-wa="${e(I((B=g.whatsapp)!=null?B:""))}" data-email="${e((W=g.email)!=null?W:"")}" data-store="${e(`kp-solar-${ze(n.name).replace(/[^a-z0-9]+/g,"")}-${o.id}`)}" data-currency="${e(o.currency)}" data-locale="${e(G(p))}" data-tz="${e(k)}">
<a class="skip" href="#main">${e(l.skip)}</a>
${he(l)}
${c(n.announcement)?`<p class="announce">${e(c(n.announcement))}</p>`:""}
${Ye(a,u)}
<main id="main">
${u?[Xe,et,tt,at,nt,rt,ot,st].map(y=>y(a)).join(`
`):it(a,$)}
</main>
${ct(a)}
${lt(a,d)}
</body>
</html>
`}function Ye({site:a,market:t,markets:n,t:o,url:r,L:p},l){var b,v;let c=l?"":r(`${t.id}/`),s=[["#shop",o.nav.shop],["#sizer",o.nav.sizer],["#backup",o.nav.backup],["#visit",o.nav.visit]],m=p((v=(b=a.branches)==null?void 0:b[t.id])==null?void 0:v.kicker);return`<header class="header">
  ${m?`<p class="branch">${e(m)}</p>`:""}
  <div class="wrap bar">
    <a class="brand" href="${r(`${t.id}/`)}">
      ${a.logo?`<img src="${e(R(r,a.logo))}" alt="" width="36" height="36">`:`<span class="brand-mark" aria-hidden="true">${f("sun",20)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${s.map(([h,g])=>`<a href="${c}${h}">${e(g)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${f("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(X(t))}</span></span></summary>
        <ul>${n.map(h=>`<li><a href="${r(`${h.id}/`)}" hreflang="${e(h.lang)}"${h.id===t.id?' aria-current="true"':""}>${e(h.country)} \xB7 ${e(h.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <button type="button" class="cart-btn" data-cart-open aria-label="${e(o.cart.title)}">${f("bag",20)}<b class="cart-n" data-cart-count hidden>0</b></button>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${s.map(([h,g])=>`<a href="${c}${h}">${e(g)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Xe({site:a,t,L:n,url:o}){var p;let r=((p=a.facts)!=null?p:[]).filter(l=>n(l==null?void 0:l.big));return`<section class="hero">
  <div class="wrap">
    ${n(a.heroKicker)?`<p class="kicker">${e(n(a.heroKicker))}</p>`:""}
    <h1 class="mega">${e(n(a.tagline))}</h1>
    <div class="hero-row">
      ${n(a.intro)?`<p class="lead">${e(n(a.intro))}</p>`:""}
      <div class="ctas"><a class="btn btn--accent btn--lg" href="#sizer">${f("gauge",20)} ${e(t.hero.ctaSize)}</a><a class="btn btn--line btn--lg" href="#shop">${e(t.hero.ctaShop)} ${f("arrow",18)}</a></div>
    </div>
    ${r.length?`<ul class="facts">${r.map(l=>`<li><b>${e(n(l.big))}</b><span>${e(n(l.text))}</span></li>`).join("")}</ul>`:""}
  </div>
  <figure class="hero-fig"><img src="${e(R(o,a.heroImage||"photos/hero.webp"))}" alt="" width="1600" height="1000" fetchpriority="high"></figure>
</section>`}var Qe=(a,t,n="")=>t.image?`<img class="${n}" src="${e(R(a.url,t.image))}" alt="${e(a.L(t.name))}" width="1200" height="900" loading="lazy" sizes="${J.card}">`:`<span class="art-box ${n}">${Se(t.art||"panel")}</span>`;function De(a,t){var h,g,k,u,$,D,z;let{t:n,L:o,url:r,money:p,market:l,productPath:c,byId:s,catalog:m}=a,b=((h=t.tiers)!=null?h:[]).filter(M=>Number(M.min)>1&&Number(M.off)>0).sort((M,S)=>S.off-M.off)[0],v=ze([o(t.name),o(t.description),o((g=s(m.categories,t.category))==null?void 0:g.name),...((k=t.variants)!=null?k:[]).map(M=>o(M.label))].join(" "));return`<li class="card" data-cat="${e(t.category)}" data-stock="${e((u=t.stock)!=null?u:"in")}" data-price="${t.from}" data-name="${e(v)}">
    <a href="${r(c(t,l))}">
      ${Qe(a,t)}
      <span class="card-b">
        <span class="card-top">${o(t.badge)?`<em class="tag">${e(o(t.badge))}</em>`:""}<em class="stock stock--${e(($=t.stock)!=null?$:"in")}">${e((z=n.shop.stock[(D=t.stock)!=null?D:"in"])!=null?z:"")}</em></span>
        <b class="card-name">${e(o(t.name))}</b>
        <span class="card-price">${t.variants.length>1?`<small>${e(n.shop.from)}</small> `:""}${e(p(t.from))}</span>
        ${b?`<small class="card-tier">${e(n.shop.pallet.replace("{off}",b.off).replace("{n}",b.min))}</small>`:""}
      </span>
    </a>
  </li>`}function et(a){var c;let{catalog:t,t:n,L:o,items:r}=a,p=((c=t.categories)!=null?c:[]).filter(s=>r.some(m=>m.category===s.id)),l=n.shop;return`<section class="section" id="shop" aria-labelledby="shop-title">
  <div class="wrap">
    <div class="sec-head"><span class="num">01</span><div><p class="kicker">${e(l.kicker)}</p><h2 id="shop-title" class="h2">${e(l.title)}</h2></div></div>
    <ol class="cats" data-cats>
      <li><button type="button" data-cat="" aria-pressed="true"><span>${e(l.all)}</span><small>${r.length}</small></button></li>
      ${p.map((s,m)=>{var b;return`<li><button type="button" data-cat="${e(s.id)}" aria-pressed="false"><i>${String(m+1).padStart(2,"0")}</i>${f((b=s.icon)!=null?b:"box",18)}<span>${e(o(s.name))}</span><small>${r.filter(v=>v.category===s.id).length}</small></button></li>`}).join("")}
    </ol>
    <div class="tools">
      <label class="search">${f("search",18)}<input type="search" data-search placeholder="${e(l.search)}" aria-label="${e(l.search)}"></label>
      <label class="tick"><input type="checkbox" data-instock> <span>${e(l.inStock)}</span></label>
      <label class="sort"><span>${e(l.sort)}</span><select data-sort><option value="">${e(l.sortPop)}</option><option value="asc">${e(l.sortLow)}</option><option value="desc">${e(l.sortHigh)}</option></select></label>
    </div>
    <ul class="grid" data-grid data-show="${xe}">${r.map(s=>De(a,s)).join("")}</ul>
    <p class="empty" data-empty hidden>${e(l.empty)}</p>
    ${r.length>xe?`<p class="more-row"><button type="button" class="btn btn--line" data-more>${e(l.more)}</button></p>`:""}
  </div>
</section>`}function tt(a){var S,j,C,P,T,L,i;let{site:t,t:n,L:o,market:r,items:p,money:l,metric:c}=a,s=(S=t.sizer)!=null?S:{},m=((j=s.zones)!=null?j:[]).filter(d=>(d==null?void 0:d.id)&&Number(d.yield)>0&&(!Array.isArray(d.markets)||!d.markets.length||d.markets.includes(r.id))),b=d=>p.find(w=>w.id===d),v=((C=s.panels)!=null?C:[]).map(b).filter(d=>d&&Number(d.watts)>0);if(!m.length||!v.length)return"";let h=n.sizer,g=d=>{var w;return d?{id:d.id,n:o(d.name),p:d.from,w:Number(d.watts)||0,a:Number(d.areaSqft)||0,dc:Number(d.maxDcW)||0,per:Number(d.perPanels)||0,tiers:(w=d.tiers)!=null?w:[],v:d.variants.length>1?o(d.variants[d.variants.length-1].label):"",vp:d.variants[d.variants.length-1].price,img:d.image?R(a.url,d.image):"",fr:!!d.freight,href:a.url(a.productPath(d,r))}:null},k=Object.fromEntries(Object.entries((P=s.inverters)!=null?P:{}).map(([d,w])=>[d,g(b(w))]).filter(([,d])=>d)),u={panels:v.map(g),inv:k,rails:g(b(s.rails)),wire:g(b(s.wire)),mc4:g(b(s.connectors)),battery:g(b(s.battery)),metric:c},$=Number((T=s.rate)==null?void 0:T[r.id])||.17,D=Number((L=s.use)==null?void 0:L[r.id])||900,z=(i=s.link)==null?void 0:i[r.id],M=Object.keys(k);return`<section class="section section--soft" id="sizer" aria-labelledby="sz-title">
  <div class="wrap">
    <div class="sec-head"><span class="num">02</span><div><p class="kicker">${e(h.kicker)}</p><h2 id="sz-title" class="h2">${e(h.title)}</h2><p class="lead">${e(h.text)}</p></div></div>
    <form class="calc" data-sizer data-d='${e(JSON.stringify(u))}' data-l='${e(JSON.stringify({panelsN:h.panelsN,kw:h.kw,years:h.years,never:h.never,line:h.line,covers:h.covers,added:h.added}))}' onsubmit="return false">
      <div class="calc-in">
        <fieldset class="seg"><legend>${e(h.by)}</legend>
          <label><input type="radio" name="by" value="kwh" checked><span>${e(h.byKwh)}</span></label>
          <label><input type="radio" name="by" value="bill"><span>${e(h.byBill)}</span></label>
        </fieldset>
        <label class="field" data-by="kwh"><span>${e(h.use)}</span><span class="unit"><input name="use" type="number" min="50" max="20000" step="10" value="${D}" inputmode="numeric"><i>kWh / ${e(h.month)}</i></span></label>
        <label class="field" data-by="bill" hidden><span>${e(h.bill)}</span><span class="unit"><input name="bill" type="number" min="10" max="5000" step="5" value="${Math.round(D*$)}" inputmode="numeric"><i>${e(X(r))} / ${e(h.month)}</i></span></label>
        <label class="field"><span>${e(h.rate)}</span><span class="unit"><input name="rate" type="number" min="0.03" max="2" step="0.01" value="${$}" inputmode="decimal"><i>${e(X(r))} / kWh</i></span></label>
        <label class="field"><span>${e(h.zone)}</span><select name="zone">${m.map(d=>`<option value="${Number(d.yield)}">${e(o(d.name))}</option>`).join("")}</select></label>
        <label class="field"><span>${e(h.target)} <b data-target-out>100 %</b></span><input name="target" type="range" min="25" max="120" step="5" value="100"></label>
        <label class="field"><span>${e(h.panel)}</span><select name="panel">${v.map((d,w)=>`<option value="${w}">${e(o(d.name))} \xB7 ${e(l(d.from))}</option>`).join("")}</select></label>
        ${M.length?`<fieldset class="seg seg--col"><legend>${e(h.inverter)}</legend>${M.map((d,w)=>{var A,E,V,B;return`<label><input type="radio" name="inv" value="${e(d)}"${w?"":" checked"}><span><b>${e((E=(A=h.inv[d])==null?void 0:A.name)!=null?E:d)}</b><small>${e((B=(V=h.inv[d])==null?void 0:V.hint)!=null?B:"")}</small></span></label>`}).join("")}</fieldset>`:""}
        ${u.battery?`<label class="field"><span>${e(h.battery)}</span><select name="bat"><option value="0">${e(h.batteryNone)}</option>${[1,2,3].map(d=>`<option value="${d}">${d} \xD7 ${e(o(b(s.battery).name))}</option>`).join("")}</select></label>`:""}
      </div>
      <div class="calc-out" aria-live="polite">
        <p class="big-num"><b data-o-kw>\u2014</b><span data-o-panels>\u2014</span></p>
        <dl class="stats">
          <div><dt>${e(h.area)}</dt><dd data-o-area>\u2014</dd></div>
          <div><dt>${e(h.prod)}</dt><dd data-o-prod>\u2014</dd></div>
          <div><dt>${e(h.save)}</dt><dd data-o-save>\u2014</dd></div>
          <div><dt>${e(h.payback)}</dt><dd data-o-pay>\u2014</dd></div>
        </dl>
        <p class="covers" data-o-covers></p>
        <h3 class="h4">${e(h.parts)}</h3>
        <ul class="parts" data-o-parts></ul>
        <p class="total"><span>${e(h.cost)}</span><b data-o-cost>\u2014</b></p>
        <button type="button" class="btn btn--accent btn--full" data-sizer-add>${f("bag",18)} ${e(h.add)}</button>
        <p class="ok" data-sizer-added hidden>${f("check",16)} ${e(h.added)} <button type="button" class="link" data-cart-open>${e(n.product.viewCart)}</button></p>
        <p class="fine">${e(h.note)}${z?` <a href="${e(z)}" target="_blank" rel="noopener">${e(h.check)}</a>`:""}</p>
      </div>
    </form>
  </div>
</section>`}function at(a){var z,M,S,j,C,P,T,L;let{site:t,t:n,L:o,items:r,money:p,market:l,url:c,productPath:s,byId:m}=a,b=(z=t.backup)!=null?z:{},v=((M=b.loads)!=null?M:[]).filter(i=>(i==null?void 0:i.id)&&o(i.name)&&Number(i.w)>0),h=r.filter(i=>Number(i.capWh)>0&&Number(i.outW)>0&&["stations","kits"].includes(i.category)).flatMap(i=>i.variants.map(d=>{var w;return{id:i.id,n:o(i.name)+(i.variants.length>1&&o(d.label)?` \xB7 ${o(d.label)}`:""),v:i.variants.length>1?o(d.label):"",cap:Number(d.capWh)||Number(i.capWh),out:Number(i.outW),p:d.price,href:c(s(i,l)),tiers:(w=i.tiers)!=null?w:[],img:i.image?R(c,i.image):"",fr:!!i.freight}})).sort((i,d)=>i.cap-d.cap||i.p-d.p);if(!v.length||!h.length)return"";let g=m(r,b.panel),k=((j=(S=t.sizer)==null?void 0:S.zones)!=null?j:[]).filter(i=>Number(i.yield)>0&&(!Array.isArray(i.markets)||!i.markets.length||i.markets.includes(l.id))),u=n.backup,$=i=>{var d;return i?{id:i.id,n:o(i.name),p:i.from,cap:Number(i.capWh)||0,href:c(s(i,l)),tiers:(d=i.tiers)!=null?d:[]}:null},D={packs:h,wall:$(m(r,(C=t.sizer)==null?void 0:C.battery)),hyb:$(m(r,(T=(P=t.sizer)==null?void 0:P.inverters)==null?void 0:T.hybrid)),usable:Number(b.usable)||.85,panel:g?{id:g.id,n:o(g.name),w:Number(g.watts)||200,p:g.from,href:c(s(g,l)),tiers:(L=g.tiers)!=null?L:[]}:null,sun:k.length?k.reduce((i,d)=>i+Number(d.yield),0)/k.length/365:4};return`<section class="section" id="backup" aria-labelledby="bk-title">
  <div class="wrap">
    <div class="sec-head"><span class="num">03</span><div><p class="kicker">${e(u.kicker)}</p><h2 id="bk-title" class="h2">${e(u.title)}</h2><p class="lead">${e(u.text)}</p></div></div>
    <form class="calc calc--bk" data-backup data-d='${e(JSON.stringify(D))}' data-l='${e(JSON.stringify({pick:u.pick,none:u.none,panels:u.panels,wh:u.wh,add:u.add,added:u.added,view:u.view}))}' onsubmit="return false">
      <div class="calc-in">
        <table class="loads">
          <thead><tr><th scope="col">${e(u.load)}</th><th scope="col">${e(u.watts)}</th><th scope="col">${e(u.hours)}</th></tr></thead>
          <tbody>${v.map(i=>`<tr><th scope="row"><label class="tick"><input type="checkbox" name="on" value="${e(i.id)}"${i.on?" checked":""}> <span>${e(o(i.name))}</span></label></th>
            <td><input type="number" name="w-${e(i.id)}" value="${Number(i.w)}" min="1" max="5000" inputmode="numeric" aria-label="${e(o(i.name))} \xB7 W"></td>
            <td><input type="number" name="h-${e(i.id)}" value="${Number(i.h)}" min="0" max="24" step="0.25" inputmode="decimal" aria-label="${e(o(i.name))} \xB7 h"></td></tr>`).join("")}</tbody>
        </table>
        <fieldset class="seg"><legend>${e(u.days)}</legend>${[1,2,3].map(i=>`<label><input type="radio" name="days" value="${i}"${i===1?" checked":""}><span>${i}</span></label>`).join("")}</fieldset>
      </div>
      <div class="calc-out bk-out" aria-live="polite">
        <dl class="stats">
          <div><dt>${e(u.daily)}</dt><dd data-b-day>\u2014</dd></div>
          <div><dt>${e(u.peak)}</dt><dd data-b-peak>\u2014</dd></div>
          <div class="wide"><dt>${e(u.need)}</dt><dd data-b-need>\u2014</dd></div>
        </dl>
        <div class="pick" data-b-pick></div>
        <p class="hint" data-b-panels></p>
        <p class="ok" data-b-added hidden>${f("check",16)} ${e(u.added)} <button type="button" class="link" data-cart-open>${e(n.product.viewCart)}</button></p>
        <p class="fine">${e(u.note)}</p>
      </div>
    </form>
  </div>
</section>`}function nt({site:a,t,L:n,url:o}){var l,c;let r=((l=a.steps)!=null?l:[]).filter(s=>n(s==null?void 0:s.title)),p=((c=a.promises)!=null?c:[]).filter(s=>n(s==null?void 0:s.title));return!r.length&&!p.length?"":`<section class="section section--ink" id="how" aria-labelledby="how-title">
  <div class="wrap">
    <div class="sec-head"><span class="num">04</span><div><p class="kicker">${e(t.how.kicker)}</p><h2 id="how-title" class="h2">${e(t.how.title)}</h2></div></div>
    ${r.length?`<ol class="steps">${r.map((s,m)=>`<li><span class="step-n">${String(m+1).padStart(2,"0")}</span><b>${e(n(s.title))}</b><p>${e(n(s.text))}</p></li>`).join("")}</ol>`:""}
    ${p.length?`<div class="promise">
      <img src="${e(R(o,a.processImage||"photos/process.webp"))}" alt="" width="1200" height="900" loading="lazy" sizes="${J.wide}">
      <ul>${p.map(s=>{var m;return`<li>${f((m=s.icon)!=null?m:"shield",24)}<div><b>${e(n(s.title))}</b><p>${e(n(s.text))}</p></div></li>`}).join("")}</ul>
    </div>`:""}
    ${n(a.disclaimer)?`<p class="disclaimer">${f("alert",16)} ${e(n(a.disclaimer))}</p>`:""}
  </div>
</section>`}function rt({site:a,t,L:n,lang:o}){let r=me(a,t,o,"btn btn--line"),p=fe(a);return a.showReviews===!1||!p.length&&!r?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><span class="num">05</span><div><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div></div>
    ${ve(p,o,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(c,s)=>`<span class="${s<l.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(l.text))}</blockquote>
      <figcaption>${e(l.name)}${n(l.bought)?`<small>${e(n(l.bought))}</small>`:""}${be(l,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function ot({site:a,t,L:n}){var r;let o=((r=a.faq)!=null?r:[]).filter(p=>n(p==null?void 0:p.q));return o.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${o.map((p,l)=>`<details${l===0?" open":""}><summary>${e(n(p.q))}</summary><p>${e(n(p.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function st({site:a,t,L:n,channels:o,contact:r}){var c,s;let p=encodeURIComponent((c=r.mapQuery)!=null?c:n(r.address)),l=m=>m.length===7?t.visit.everyDay:ce(m,t.days);return`<section class="section section--ink" id="visit" aria-labelledby="vs-title">
  <div class="wrap visit">
    <div>
      <h2 id="vs-title" class="h2">${e(t.visit.title)}</h2>
      ${n(r.address)?`<p class="addr">${f("pin",18)} ${e(n(r.address))}</p>`:""}
      ${ue(a,t)}
      ${((s=a.hours)!=null?s:[]).length?`<table class="hours"><tbody>${a.hours.map(m=>`<tr><th scope="row">${e(l(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(a.pickup)?`<p class="areas">${f("box",16)} ${e(n(a.pickup))}</p>`:""}
      <div class="actions">${o.map((m,b)=>{var v;return`<a class="btn ${b?"btn--line":"btn--accent"}" href="${e(te(m,r))}" ${pe(m)}>${f(m,18)} ${e((v=t.via[m])!=null?v:m)}</a>`}).join("")}</div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${p}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function it(a,t){var M,S,j,C,P,T,L;let{site:n,t:o,L:r,url:p,money:l,market:c,items:s,catalog:m,byId:b}=a,v=b(m.categories,t.category),h=[...s.filter(i=>i.id!==t.id&&i.category===t.category),...s.filter(i=>i.id!==t.id&&i.category!==t.category&&i.category==="kits")].slice(0,4),g=p(`${c.id}/`),k=t.variants[0],u=o.product,$=((M=t.tiers)!=null?M:[]).filter(i=>Number(i.min)>1&&Number(i.off)>0).sort((i,d)=>i.min-d.min),D=((S=t.specs)!=null?S:[]).filter(i=>Array.isArray(i)&&r(i[0])&&r(i[1])),z=[t.image,...(j=t.images)!=null?j:[]].filter(Boolean);return`<div class="wrap crumbs"><a href="${g}">${e(o.nav.home)}</a>${f("chevron",14)}<a href="${g}?cat=${e(t.category)}#shop">${e(r(v==null?void 0:v.name))}</a>${f("chevron",14)}<span aria-current="page">${e(r(t.name))}</span></div>
<section class="wrap pdp-grid">
  <div class="pdp-media">${z.length?z.map((i,d)=>`<img src="${e(R(p,i))}" alt="${e(r(t.name))}${d?` \u2013 ${d+1}`:""}" width="1200" height="900"${d?' loading="lazy"':' fetchpriority="high"'} sizes="${J.wide}">`).join(""):`<span class="art-box art-box--lg">${Se(t.art||"panel")}</span>`}</div>
  <div class="pdp" data-product data-id="${e(t.id)}" data-name="${e(r(t.name))}" data-img="${e(t.image?R(p,t.image):"")}" data-art="${e((C=t.art)!=null?C:"")}" data-href="${e(p(a.productPath(t,c)))}" data-price="${k.price}" data-tiers='${e(JSON.stringify($))}' data-freight="${t.freight?1:0}">
    <p class="kicker">${f((P=v==null?void 0:v.icon)!=null?P:"box",16)} ${e(r(v==null?void 0:v.name))}${r(t.badge)?` \xB7 <em class="tag">${e(r(t.badge))}</em>`:""}</p>
    <h1 class="pdp-title">${e(r(t.name))}</h1>
    <p class="pdp-price"><strong data-pdp-unit>${e(l(k.price))}</strong> <span class="muted">${e(u.each)}</span></p>
    <p class="lead">${e(r(t.description))}</p>
    ${t.variants.length>1?`<fieldset class="opts"><legend>${e(u.option)}</legend><div class="vars">
      ${t.variants.map((i,d)=>`<label class="var"><input type="radio" name="var" value="${e(r(i.label)||String(d+1))}" data-price="${i.price}"${d?"":" checked"}><span><b>${e(r(i.label)||String(d+1))}</b><em>${e(l(i.price))}</em></span></label>`).join("")}
    </div></fieldset>`:""}
    ${$.length?`<table class="tiers"><caption>${e(u.tiers)}</caption><tbody>
      <tr data-tier="0"><th scope="row">1\u2013${$[0].min-1}</th><td data-tier-price="0" data-v="${k.price}">${e(l(k.price))}</td></tr>
      ${$.map((i,d)=>`<tr data-tier="${i.min}"><th scope="row">${e(u.tierRow.replace("{n}",i.min))}</th><td><span data-tier-price="${i.min}">${e(l(Math.round(k.price*(100-i.off))/100))}</span> <small>\u2212${i.off}%</small></td></tr>`).join("")}
    </tbody></table>`:""}
    <div class="buyrow">
      <div class="qty" data-qty><button type="button" data-d="-1" aria-label="\u2212">${f("minus",16)}</button><input type="number" name="qty" min="1" max="999" value="1" inputmode="numeric" aria-label="${e(u.qty)}"><button type="button" data-d="1" aria-label="+">${f("plus",16)}</button></div>
      <button type="button" class="btn btn--accent btn--lg" data-add>${f("bag",18)} ${e(u.add)}</button>
    </div>
    <p class="line-total muted"><span>${e(u.lineTotal)}</span> <b data-line-total>${e(l(k.price))}</b> <span data-line-save></span></p>
    <p class="ok" data-added hidden>${f("check",16)} ${e(u.added)} <button type="button" class="link" data-cart-open>${e(u.viewCart)}</button></p>
    <ul class="ship-notes">
      <li>${f(t.freight?"truck":"box",18)} ${e(t.freight?u.freight:u.parcel)}</li>
      <li>${f(t.stock==="order"?"clock":"check",18)} ${e((L=o.shop.stock[(T=t.stock)!=null?T:"in"])!=null?L:"")}</li>
      ${r(n.pickup)?`<li>${f("pin",18)} ${e(r(n.pickup))}</li>`:""}
    </ul>
    ${D.length?`<div class="specs"><h2 class="h4">${e(u.specs)}</h2><table><tbody>${D.map(([i,d])=>`<tr><th scope="row">${e(r(i))}</th><td>${e(r(d))}</td></tr>`).join("")}</tbody></table><p class="small muted">${f("doc",14)} ${e(u.datasheet)}</p></div>`:""}
    ${ye(c.lang)}
  </div>
</section>
${h.length?`<section class="section section--soft"><div class="wrap"><h2 class="h3">${e(u.related)}</h2><ul class="grid grid--related">${h.map(i=>De(a,i)).join("")}</ul></div></section>`:""}`}function lt({site:a,t,L:n,channels:o,ship:r,market:p,contact:l},c){var v;let s=t.cart,m=t.orderText.replace(/\{\w+\}/g,"\u2026"),b=h=>o.map((g,k)=>{var u;return`<button type="submit" class="btn ${h!=null?h:k?"btn--line":"btn--accent"} btn--full" data-channel="${e(g)}" data-href="${e(te(g,l,m))}">${f(g,18)} ${e(g==="phone"?s.call:s.send.replace("{channel}",(u=t.via[g])!=null?u:g))}</button>`}).join("");return`<dialog class="cart" data-cart aria-labelledby="cart-title" data-fee="${r.fee}" data-free="${(v=r.free)!=null?v:""}" data-freight="${r.freight}" data-free-tpl="${e(s.freeLeft)}" data-free-ok="${e(s.freeOk)}">
  <form class="cart-in" data-checkout novalidate${c} data-text="${e(t.orderText)}" data-market="${e(`${p.id.toUpperCase()} \xB7 ${p.currency}`)}" data-l='${e(JSON.stringify({remove:s.remove,off:s.off,freightL:s.freight,pickupL:s.pickupFree}))}'>
    <header class="cart-head"><h2 id="cart-title" class="h3">${f("bag",22)} ${e(s.title)}</h2><button type="button" class="cart-x" data-cart-close aria-label="${e(s.close)}">\u2715</button></header>
    <p class="cart-empty muted" data-cart-empty>${e(s.empty)}</p>
    <ul class="cart-list" data-cart-list></ul>
    <div class="cart-body" data-cart-body hidden>
      <fieldset class="seg"><legend>${e(s.how)}</legend>
        <label><input type="radio" name="how" value="ship" checked><span>${f("truck",16)} ${e(s.ship)}</span></label>
        <label><input type="radio" name="how" value="pickup"><span>${f("pin",16)} ${e(s.pickup)}</span></label>
      </fieldset>
      <p class="freebar" data-freebar hidden><span data-freebar-text></span><i><b data-freebar-fill></b></i></p>
      <dl class="sum">
        <div><dt>${e(s.subtotal)}</dt><dd data-s-sub>\u2014</dd></div>
        <div data-s-off-row hidden><dt>${e(s.savings)}</dt><dd data-s-off>\u2014</dd></div>
        <div><dt data-s-ship-l>${e(s.shipping)}</dt><dd data-s-ship data-free-label="${e(s.free)}">\u2014</dd></div>
        <div class="sum-total"><dt>${e(s.total)}</dt><dd data-s-total>\u2014</dd></div>
      </dl>
      <p class="small muted">${e(n(a.taxNote)||s.tax)}</p>
      <div class="order-fields">
        <label class="field"><span>${e(s.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(s.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        <label class="field" data-addr><span>${e(s.address)} *</span><input name="address" autocomplete="street-address" maxlength="200"></label>
        <label class="field"><span>${e(s.note)}</span><input name="note" maxlength="300" placeholder="${e(s.noteHint)}"></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(s.required)}</p>
        <button type="submit" class="btn btn--accent btn--lg btn--full" data-submit>${f("check",18)} ${e(s.submit)}</button>
        <p class="muted small">${e(s.reply)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${f("check",22)} ${e(s.doneTitle)}</p>
        <p>${e(s.doneText)}</p>
        <div class="buy">${b()}</div>
        <button type="button" class="link back" data-edit>${e(s.edit)}</button>
      </div>
      <p class="form-msg" role="status" hidden></p>
    </div>
  </form>
</dialog>`}function ct({site:a,t,L:n,market:o,contact:r}){var l;let p=Object.entries((l=a.social)!=null?l:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p></div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${I(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${p.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${p.map(([c,s])=>`<li><a href="${e(s)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${$e(a,t,o.lang)}</div>
</footer>`}function dt({site:a,market:t,L:n,abs:o,contact:r}){var p;return{"@context":"https://schema.org","@type":"Store",additionalType:"https://schema.org/HomeAndConstructionBusiness",name:a.name,url:o(`${t.id}/`),description:n(a.intro),image:o(U(a.heroImage||"photos/hero.webp")),telephone:r.phone,email:r.email,address:{"@type":"PostalAddress",streetAddress:n(r.address)},openingHoursSpecification:de((p=a.hours)!=null?p:[]),currenciesAccepted:t.currency}}var pt=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});function ht({site:a,market:t,L:n,abs:o,productPath:r,catalog:p,byId:l},c){var v,h;let s=c.variants.map(g=>g.price),m=c.stock==="order"?"https://schema.org/BackOrder":"https://schema.org/InStock",b=[c.image,...(v=c.images)!=null?v:[]].filter(Boolean);return{"@context":"https://schema.org","@type":"Product",name:n(c.name),description:n(c.description),...b.length?{image:b.map(g=>o(U(g)))}:{},url:o(r(c,t)),category:n((h=l(p.categories,c.category))==null?void 0:h.name),brand:{"@type":"Brand",name:a.name},offers:c.variants.length>1?{"@type":"AggregateOffer",lowPrice:Math.min(...s),highPrice:Math.max(...s),offerCount:c.variants.length,priceCurrency:t.currency,availability:m}:{"@type":"Offer",price:s[0],priceCurrency:t.currency,availability:m,itemCondition:"https://schema.org/NewCondition",seller:{"@type":"Organization",name:a.name}}}}export{Se as art,zt as renderSite};
