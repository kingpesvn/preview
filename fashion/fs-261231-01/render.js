var je={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(n="")=>String(n).replace(/[&<>"']/g,t=>je[t]);function K(n,t,a="vi"){var i,r,o;return n==null?"":typeof n!="object"?String(n):(o=(r=(i=n[t])!=null?i:n[a])!=null?r:Object.values(n)[0])!=null?o:""}var Ce={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},J=n=>{var t;return(t=Ce[n])!=null?t:"en-US"};function ee(n,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(n)-.01);let a=Number(t)||1;return Math.max(a,Math.round(n/a)*a)}function O(n,t){var i,r;if(t.default)return n.basePrice;let a=(r=(i=n.prices)==null?void 0:i[t.id])!=null?r:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:ee(n.basePrice*t.rate,t.rounding)}function oe(n="/"){let t=n.endsWith("/")?n:`${n}/`;return(a="")=>t+String(a).replace(/^\//,"")}var H=(n="")=>n.startsWith("uploads/")?n:/^([a-z]+:|\/)/i.test(n)?null:`assets/${n}`,N=(n,t)=>{let a=H(t);return a==null?t:n(a)},A=(n="")=>String(n).replace(/\D/g,"");function te(n,t,a=""){switch(n){case"phone":return`tel:${A(t.phone)}`;case"zalo":return`https://zalo.me/${A(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${A(t.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var Z=n=>`<script type="application/ld+json">${JSON.stringify(n).replace(/</g,"\\u003c")}<\/script>`,Te=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function se(n){if(!n||typeof n!="string")return null;let t;try{t=new URL(n.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let a=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let i={};for(let[r,o]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let l=o.trim().replace(/^\{|\}$/g,"").toLowerCase();Te.includes(l)&&(i[l]=r)}return Object.keys(i).length?i.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:i}:{error:"no-phone"}:{error:"no-fields"}}var ae={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var Re={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},u=(n,t=20,a="")=>{var i;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(i=Re[n])!=null?i:""}</svg>`},Y=[1,2,3,4,5,6,0],qe=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ce(n,t){let a=n.map(r=>Y.indexOf(r)).sort((r,o)=>r-o);return a.every((r,o)=>o===0||r===a[o-1]+1)&&a.length>2?`${t[Y[a[0]]]} \u2013 ${t[Y[a.at(-1)]]}`:a.map(r=>t[Y[r]]).join(", ")}var de=n=>n.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(a=>qe[a]),opens:t.open,closes:t.close}));function pe(n){var a,i;return(i=(a=new Intl.NumberFormat(J(n.lang),{style:"currency",currency:n.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:a.value)!=null?i:n.currency}var he=n=>n==="phone"||n==="email"?"":'target="_blank" rel="noopener"',ue=n=>`<div class="suggest" id="market-suggest" data-suggest="${e(n.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(n.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(n.market.dismiss)}">\xD7</button>
</div>`,me=(n,t)=>{var a;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(n.hours))}' data-tz="${e((a=n.timezone)!=null?a:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},ie={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ee=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Be=n=>{var t;try{let a=new URL(String((t=n.googleReview)!=null?t:"").trim());return a.protocol==="https:"&&Ee.test(a.hostname)?a.href:""}catch{return""}},ge=(n,t,a,i="btn btn--line")=>{var l;let r=Be(n);if(!r)return"";let o=typeof t.reviews=="object"&&((l=t.reviews)==null?void 0:l.google)||ie[a]||ie.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${i}" href="${e(r)}" target="_blank" rel="noopener">${u("star",16)} ${e(o)}</a></p>`},Q={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},fe={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},be=n=>{var t;return((t=n.reviews)!=null?t:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function ve(n,t){var o,l,s;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((o=n==null?void 0:n.date)!=null?o:"").trim());if(!a)return"";let i=new Date(Date.UTC(+a[1],+a[2]-1,+((l=a[3])!=null?l:1)));if(Number.isNaN(i.getTime()))return"";let r=new Intl.DateTimeFormat((s=fe[t])!=null?s:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(i);return`<time class="rv-date" datetime="${e(n.date)}">${e(r)}</time>`}function Le(n,t){var l,s;let a=n.filter(c=>c.rating>=1&&c.rating<=5);if(a.length<2)return"";let i=a.reduce((c,h)=>c+Number(h.rating),0)/a.length,r=(l=Q[t])!=null?l:Q.en,o=new Intl.NumberFormat((s=fe[t])!=null?s:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(i);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${u("star",18)}</span><strong>${o}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(n.length)))}</span></p>`}function ye(n,t,a,i){var l;if(!n.length)return"";let r=(l=Q[t])!=null?l:Q.en,o=s=>`<button type="button" class="rv-btn" data-rv-${s} aria-label="${e(s==="prev"?r.prev:r.next)}">${u("arrow",18,s==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Le(n,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${a} rv-track" tabindex="0">${n.map(i).join("")}</div>
      <div class="rv-nav" hidden>${o("prev")}${o("next")}</div>
    </div>${Ve}`}var Ve=`<style>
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
upd()}})()<\/script>`,le={vi:{label:"Chia s\u1EBB",native:"G\u1EEDi qua Zalo, Messenger\u2026",copy:"Sao ch\xE9p link",copied:"\u0110\xE3 sao ch\xE9p"},en:{label:"Share",native:"Send via apps\u2026",copy:"Copy link",copied:"Copied"},ja:{label:"\u30B7\u30A7\u30A2",native:"\u30A2\u30D7\u30EA\u3067\u9001\u308B\u2026",copy:"\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F"},ko:{label:"\uACF5\uC720",native:"\uC571\uC73C\uB85C \uBCF4\uB0B4\uAE30\u2026",copy:"\uB9C1\uD06C \uBCF5\uC0AC",copied:"\uBCF5\uC0AC\uB428"},zh:{label:"\u5206\u4EAB",native:"\u901A\u8FC7\u5E94\u7528\u53D1\u9001\u2026",copy:"\u590D\u5236\u94FE\u63A5",copied:"\u5DF2\u590D\u5236"},th:{label:"\u0E41\u0E0A\u0E23\u0E4C",native:"\u0E2A\u0E48\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E41\u0E2D\u0E1B\u2026",copy:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C",copied:"\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27"},id:{label:"Bagikan",native:"Kirim lewat aplikasi\u2026",copy:"Salin tautan",copied:"Tersalin"},es:{label:"Compartir",native:"Enviar por apps\u2026",copy:"Copiar enlace",copied:"Copiado"},fr:{label:"Partager",native:"Envoyer via une app\u2026",copy:"Copier le lien",copied:"Copi\xE9"},de:{label:"Teilen",native:"Per App senden\u2026",copy:"Link kopieren",copied:"Kopiert"},pt:{label:"Compartilhar",native:"Enviar por apps\u2026",copy:"Copiar link",copied:"Copiado"},ru:{label:"\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F",native:"\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435\u2026",copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E"}};function $e(n){var i;let t=(i=le[n])!=null?i:le.en,a="display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;font:inherit;font-size:13px;text-decoration:none;cursor:pointer;opacity:.85";return`<div class="kp-share" data-share data-copied="${e(t.copied)}" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:18px;font-size:13px">
      <span style="opacity:.65">${e(t.label)}</span>
      <button type="button" data-share-native hidden style="${a}">${u("share",15)} ${e(t.native)}</button>
      <a data-share-fb href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener" style="${a}">${u("facebook",15)} Facebook</a>
      <button type="button" data-share-copy style="${a}">${u("link",15)} <span>${e(t.copy)}</span></button>
    </div>`}var xe=(n,t,a)=>n.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function ke({site:n,markets:t,url:a,abs:i}){var l;let r=(l=t.find(s=>s.default))!=null?l:t[0],o=t.map(s=>({id:s.id,lang:s.lang,country:s.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(n.name)}</title>
<link rel="canonical" href="${i(`${r.id}/`)}">
${t.map(s=>`<link rel="alternate" hreflang="${e(s.lang)}-${e(s.country)}" href="${i(`${s.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(o)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(s=>`<a href="${a(`${s.id}/`)}">${e(s.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ae="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap",ne=n=>Math.round(n*100)/100,Me=n=>String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();function Oe({rate:n=0,grams:t=0,making:a=0,tax:i=0,rounding:r="1"}){let o=ne(n*t),l=ne(o*(Number(a)||0)/100),s=ne((o+l)*(Number(i)||0)/100);return{metal:o,making:l,tax:s,total:ee(o+l+s,r)}}function yt(n){let t=Number(n)||0;if(t<38||t>80)return null;let a=t/Math.PI,i=Math.min(16,Math.max(1,Math.round((a-11.63)/.8128*2)/2)),r=Math.min(35,Math.max(1,Math.round(t-40)));return{diameter:Math.round(a*10)/10,us:i,in:r}}function $t(n,t=[]){var r;let a=Number(n)||0;return a&&(r=[...t].sort((o,l)=>o.mm-l.mm).find(o=>o.mm>=a))!=null?r:null}function Fe(n,t,a){var l,s,c;let i=(l=n.metalRates)==null?void 0:l[t.id],r=Number((s=n.making)==null?void 0:s[t.id])||0,o=Number((c=n.tax)==null?void 0:c[t.id])||0;return{rates:i,making:r,tax:o,live:!!i}}function Ge(n,t,a){var i;return((i=n.products)!=null?i:[]).map(r=>{var h;let o=a.live&&Number(a.rates[r.metal])||0,l=((h=r.variants)!=null?h:[]).map(p=>{var f,m;if(a.live&&o&&Number(p.grams)){let v=Oe({rate:o,grams:Number(p.grams),making:(f=r.making)!=null?f:a.making,tax:a.tax,rounding:(m=t.rounding)!=null?m:"1"});return{...p,price:v.total,breakdown:v,rate:o}}return{...p,price:O(p,t)}}).filter(p=>p.price!=null);if(!l.length)return null;let s=Math.min(...l.map(p=>p.price)),c=r.was&&!a.live?O({basePrice:r.was,prices:r.wasPrices},t):null;return{...r,variants:l,from:s,was:c&&c>s?c:null}}).filter(Boolean)}function xt({site:n,catalog:t,i18n:a,template:i,basePath:r="/",siteUrl:o=n.domain}){var v,w,$,y,g,M,z,D,P,j,S,R,q,C,E;let l=oe(r),s=d=>new URL(l(d),o).href,c=t.markets,h=(d,k)=>`${k.id}/${K(d.slug,k.lang,"en")}/`,p=se(n.orderForm),f=p&&!p.error?p:null,m=[];for(let d of c){let k=(w=(v=n.branches)==null?void 0:v[d.id])!=null?w:{},B={...n,...Object.fromEntries(["timezone","hours","heroKicker","announcement","storeName"].filter(x=>k[x]).map(x=>[x,k[x]])),contact:{...($=n.contact)!=null?$:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(x=>k[x]).map(x=>[x,k[x]]))}},T=d.lang,I=(g=(y=a[T])!=null?y:a.en)!=null?g:a.vi,U=x=>K(x,T,"en"),F=(M=d.locale)!=null?M:T==="en"&&d.country?`en-${d.country}`:J(T),W=new Intl.NumberFormat(F,{style:"currency",currency:d.currency,maximumFractionDigits:/^(INR|JPY|KRW|VND|IDR)$/.test(d.currency)?0:2}),b=x=>W.format(x),L=Fe(B,d,t),G=Ge(t,d,L),X=(D=(z=B.orderChannels)==null?void 0:z[d.id])!=null?D:["phone"],De=(x,_)=>(x!=null?x:[]).find(Pe=>Pe.id===_),Se=x=>{var _;return x&&Number(x.basePrice)&&(_=O(x,d))!=null?_:0},V=(P=B.shipping)!=null?P:{},Ne={fee:(R=(S=(j=V.prices)==null?void 0:j[d.id])==null?void 0:S.fee)!=null?R:V.fee!=null?O({basePrice:V.fee},d):0,free:(E=(C=(q=V.prices)==null?void 0:q[d.id])==null?void 0:C.freeFrom)!=null?E:V.freeFrom!=null?O({basePrice:V.freeFrom},d):null},re={site:B,catalog:t,market:d,markets:c,lang:T,t:I,L:U,url:l,abs:s,channels:X,money:b,items:G,productPath:h,template:i,gform:f,byId:De,ship:Ne,conv:Se,pr:L,locale:F};m.push({path:`${d.id}/index.html`,html:we(re,{kind:"home"})});for(let x of G)m.push({path:`${h(x,d)}index.html`,html:we(re,{kind:"product",product:x})})}return m.push({path:"index.html",html:ke({site:n,markets:c,url:l,abs:s})}),m}function we(n,t){var k,B,T,I,U,F,W;let{site:a,market:i,markets:r,lang:o,t:l,L:s,url:c,abs:h,catalog:p,productPath:f,gform:m,money:v,locale:w}=n,$=t.kind==="home",y=t.product,g=$?`${i.id}/`:f(y,i),M=$?`${a.name} \xB7 ${s(a.tagline)}`:`${s(y.name)} \xB7 ${a.name}`,z=$?s(a.intro):`${s(y.description)} ${v(y.from)}.`,D=r.map(b=>({m:b,href:$?`${b.id}/`:f(y,b)})),P=b=>{var L,G;return(G=(L=D.find(X=>X.m.id===b.id))==null?void 0:L.href)!=null?G:`${b.id}/`},j=(k=r.find(b=>b.default))!=null?k:r[0],S=(B=a.theme)!=null?B:{},R=["primary","ink","bg","surface","soft","accent"].filter(b=>S[b]).map(b=>`--${b}:${S[b]}`).join(";"),q=r.map(b=>({id:b.id,lang:b.lang,country:b.country,currency:b.currency,href:c(P(b))})),C=(T=a.contact)!=null?T:{},E=h(H($||!y.image?a.heroImage||"photos/hero.webp":y.image)),d=m?` data-gform="${e(m.action)}" data-gmap='${e(JSON.stringify(m.fields))}'`:"";return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(M)}</title>
<meta name="description" content="${e(z)}">
<link rel="canonical" href="${h(g)}">
${D.map(({m:b,href:L})=>`<link rel="alternate" hreflang="${e(b.lang)}-${e(b.country)}" href="${h(L)}">`).join(`
`)}
${D.some(b=>b.m.id===j.id)?`<link rel="alternate" hreflang="x-default" href="${h(P(j))}">`:""}
<meta property="og:type" content="${$?"website":"product"}">
<meta property="og:title" content="${e(M)}">
<meta property="og:description" content="${e(z)}">
<meta property="og:url" content="${h(g)}">
<meta property="og:image" content="${e(E)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((I=S.primary)!=null?I:"#3B1F2B")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ae}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${R}}</style>
${$?Z(rt(n))+(((U=a.faq)!=null?U:[]).length?Z(ot(n)):""):Z(st(n,y))}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(i.id)}" data-markets='${e(JSON.stringify(q))}' data-copied="${e(l.copied)}" data-wa="${e(A((F=C.whatsapp)!=null?F:""))}" data-email="${e((W=C.email)!=null?W:"")}" data-store="${e(`kp-jewel-${Me(a.name).replace(/[^a-z0-9]+/g,"")}-${i.id}`)}" data-currency="${e(i.currency)}" data-locale="${e(w)}">
<a class="skip" href="#main">${e(l.skip)}</a>
${ue(l)}
${s(a.announcement)?`<p class="announce">${e(s(a.announcement))}</p>`:""}
${He(n,$)}
<main id="main">
${$?[Ie,Ue,We,_e,Ke,Je,Ze,Ye,Qe,Xe].map(b=>b(n)).join(`
`):tt(n,y)}
</main>
${nt(n)}
${at(n,d)}
</body>
</html>
`}function He({site:n,market:t,markets:a,t:i,url:r},o){let l=o?"":r(`${t.id}/`),s=[["shop",i.nav.shop],["collections",i.nav.collections],["sizes",i.nav.sizes],["services",i.nav.services],["visit",i.nav.visit]];return`<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="${r(`${t.id}/`)}">${n.logo?`<img src="${e(N(r,n.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${u("gem",20)}</span>`}<span>${e(n.name)}</span></a>
    <nav class="nav" aria-label="${e(i.nav.label)}">${s.map(([c,h])=>`<a href="${l}#${c}">${e(h)}</a>`).join("")}</nav>
    <div class="tools">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(i.market.label)}">${u("globe",16)}<span>${e(t.id.toUpperCase())}</span></summary>
        <ul>${a.map(c=>`<li><a href="${r(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===t.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)} ${e(pe(c))}</a></li>`).join("")}</ul>
      </details>`:""}
      <button type="button" class="bag-btn" data-bag-open aria-label="${e(i.bag.title)}">${u("bag",20)}<b class="bag-n" data-bag-count hidden>0</b></button>
    </div>
  </div>
</header>`}function Ie({site:n,t,L:a,url:i,items:r}){var l;let o=((l=n.heroSide)!=null?l:[]).slice(0,2);return`<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <figure class="hero-main"><img src="${e(N(i,n.heroImage||"photos/hero.webp"))}" alt="${e(a(n.heroAlt)||"")}" width="1200" height="800" fetchpriority="high"></figure>
    <div class="hero-copy">
      ${a(n.heroKicker)?`<p class="kicker">${e(a(n.heroKicker))}</p>`:""}
      <h1 id="hero-title">${e(a(n.tagline))}</h1>
      ${a(n.intro)?`<p class="lead">${e(a(n.intro))}</p>`:""}
      <p class="actions"><a class="btn btn--primary" href="#shop">${e(t.hero.shop)}</a><a class="btn btn--line" href="#sizes">${u("ruler",18)} ${e(t.hero.sizes)}</a></p>
    </div>
    ${o.map((s,c)=>`<figure class="hero-side hero-side--${c+1}"><img src="${e(N(i,s))}" alt="" width="900" height="900" loading="lazy"></figure>`).join("")}
  </div>
</section>`}function Ue({site:n,market:t,t:a,L:i,pr:r,catalog:o,money:l,locale:s}){var p;if(!r.live)return i(n.promise)?`<p class="strip"><span class="wrap">${u("shield",16)} ${e(i(n.promise))}</span></p>`:"";let c=((p=o.metals)!=null?p:[]).filter(f=>Number(r.rates[f.id]));if(!c.length)return"";let h=r.rates.date?new Intl.DateTimeFormat(s,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(`${r.rates.date}T12:00:00Z`)):"";return`<section class="rates" aria-label="${e(a.rates.title)}">
  <div class="wrap rates-in">
    <p class="rates-h">${u("scale",18)} <b>${e(a.rates.title)}</b>${h?` <small>${e(a.rates.updated.replace("{date}",h))}</small>`:""}</p>
    <ul>${c.map(f=>{var m;return`<li><i class="dot" style="background:${e((m=f.hex)!=null?m:"#C9A227")}"></i><span>${e(i(f.name))}</span><b>${e(l(Number(r.rates[f.id])))}</b><small>${e(a.rates.perGram)}</small></li>`}).join("")}</ul>
    <p class="rates-note">${e(a.rates.note.replace("{making}",r.making).replace("{tax}",r.tax))}</p>
  </div>
</section>`}function We({site:n,t,L:a,url:i,items:r}){var l;let o=((l=n.collections)!=null?l:[]).filter(s=>a(s==null?void 0:s.name)&&r.some(c=>c.category===s.id));return o.length?`<section class="section" id="collections" aria-labelledby="col-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${e(t.collections.eyebrow)}</p><h2 id="col-title">${e(t.collections.title)}</h2></div>
    <ul class="mosaic">${o.map((s,c)=>`<li class="tile tile--${c%5+1}"><a href="#shop" data-jump="type" data-value="${e(s.id)}">
      <img src="${e(N(i,s.image))}" alt="" width="900" height="900" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 600px">
      <span><b>${e(a(s.name))}</b><small>${e(t.collections.count.replace("{n}",r.filter(h=>h.category===s.id).length))}</small></span>
    </a></li>`).join("")}</ul>
  </div>
</section>`:""}function ze(n,t){var v,w,$,y;let{L:a,url:i,money:r,productPath:o,market:l,catalog:s,byId:c,pr:h}=n,p=c(s.metals,t.metal),f=[a(t.name),(v=t.name)==null?void 0:v.en,a((w=c(s.categories,t.category))==null?void 0:w.name),a(p==null?void 0:p.name),a(t.stone)].filter(Boolean).join(" "),m=t.variants[0];return`<li class="card" data-type="${e(t.category)}" data-metal="${e(($=t.metal)!=null?$:"")}" data-price="${t.from}" data-grams="${Number(m.grams)||0}" data-name="${e(Me(f))}">
  <a class="card-link" href="${i(o(t,l))}">
    <div class="card-img">
      ${t.image?`<img sizes="${ae.card}" src="${e(N(i,t.image))}" alt="${e(a(t.name))}" width="900" height="900" loading="lazy">`:u("gem",48)}
      ${t.was?`<span class="tag tag--sale">-${Math.round((1-t.from/t.was)*100)}%</span>`:a(t.badge)?`<span class="tag">${e(a(t.badge))}</span>`:""}
    </div>
    <p class="card-meta">${p?`<i class="dot" style="background:${e((y=p.hex)!=null?y:"#C9A227")}"></i>${e(a(p.name))}`:""}${Number(m.grams)?` \xB7 ${e(String(m.grams))} g`:""}</p>
    <h3>${e(a(t.name))}</h3>
    <p class="card-price">${t.variants.length>1?`<small>${e(n.t.shop.from)}</small> `:""}<b>${e(r(t.from))}</b>${t.was?` <s>${e(r(t.was))}</s>`:""}</p>
  </a>
</li>`}function _e(n){var s,c;let{items:t,catalog:a,t:i,L:r}=n,o=i.shop,l=(h,p,f)=>{let m=p.filter(v=>t.some(w=>f(w)===v.id));return m.length<2?"":`<div class="chips" role="group" aria-label="${e(h==="type"?o.type:o.metal)}"><button type="button" class="chip is-on" data-f="${h}" data-v="">${e(o.all)}</button>${m.map(v=>`<button type="button" class="chip" data-f="${h}" data-v="${e(v.id)}">${v.hex?`<i class="dot" style="background:${e(v.hex)}"></i>`:""}${e(r(v.name))}</button>`).join("")}</div>`};return`<section class="section section--soft" id="shop" aria-labelledby="shop-title">
  <div class="wrap">
    <div class="head head--row"><div><p class="eyebrow">${e(o.eyebrow)}</p><h2 id="shop-title">${e(o.title)}</h2></div><p class="muted" data-count="${e(o.count)}">${e(o.count.replace("{n}",t.length))}</p></div>
    <div class="filters" data-filters>
      ${l("type",(s=a.categories)!=null?s:[],h=>h.category)}
      ${l("metal",(c=a.metals)!=null?c:[],h=>h.metal)}
      <div class="toolbar">
        <label class="search">${u("search",18)}<input type="search" placeholder="${e(o.search)}" aria-label="${e(o.search)}" data-search></label>
        <label class="select"><span>${e(o.sort)}</span><select data-sort><option value="">${e(o.sortPop)}</option><option value="asc">${e(o.sortLow)}</option><option value="desc">${e(o.sortHigh)}</option><option value="light">${e(o.sortLight)}</option></select></label>
      </div>
    </div>
    <ul class="grid" data-grid>${t.map(h=>ze(n,h)).join("")}</ul>
    <p class="empty muted" data-empty hidden>${e(o.empty)} <button type="button" class="link" data-reset>${e(o.reset)}</button></p>
  </div>
</section>`}function Ke({site:n,t}){var r;let a=t.sizer,i=((r=n.bangleSizes)!=null?r:[]).filter(o=>Number(o.mm));return`<section class="section" id="sizes" aria-labelledby="sz-title">
  <div class="wrap sizer">
    <div class="head"><p class="eyebrow">${e(a.eyebrow)}</p><h2 id="sz-title">${e(a.title)}</h2><p class="muted">${e(a.text)}</p></div>
    <div class="sz-grid">
      <form class="sz-card" data-ring novalidate data-l='${e(JSON.stringify({out:a.ringOut,bad:a.ringBad}))}'>
        <h3>${u("gem",20)} ${e(a.ring)}</h3>
        <ol class="howto"><li>${e(a.ring1)}</li><li>${e(a.ring2)}</li></ol>
        <label class="field"><span>${e(a.circ)}</span><span class="unit"><input type="number" min="38" max="80" step="0.5" value="54" inputmode="decimal" data-circ><em>mm</em></span></label>
        <p class="sz-out" data-ring-out aria-live="polite"></p>
      </form>
      ${i.length?`<form class="sz-card" data-bangle novalidate data-sizes='${e(JSON.stringify(i.map(o=>({label:o.label,mm:Number(o.mm)}))))}' data-l='${e(JSON.stringify({out:a.bangleOut,big:a.bangleBig}))}'>
        <h3>${u("refresh",20)} ${e(a.bangle)}</h3>
        <ol class="howto"><li>${e(a.bangle1)}</li><li>${e(a.bangle2)}</li></ol>
        <label class="field"><span>${e(a.width)}</span><span class="unit"><input type="number" min="40" max="90" step="0.5" value="58" inputmode="decimal" data-width><em>mm</em></span></label>
        <p class="sz-out" data-bangle-out aria-live="polite"></p>
        <table class="sz-table"><thead><tr><th>${e(a.size)}</th><th>${e(a.inner)}</th></tr></thead><tbody>${i.map(o=>`<tr data-mm="${Number(o.mm)}"><td>${e(o.label)}</td><td>${Number(o.mm)} mm \xB7 ${(Number(o.mm)/25.4).toFixed(2)}\u2033</td></tr>`).join("")}</tbody></table>
      </form>`:""}
    </div>
    <p class="hint">${e(a.note)}</p>
  </div>
</section>`}function Je({site:n,t,L:a,url:i}){var l,s;let r=(l=n.story)!=null?l:{};if(!a(r.title))return"";let o=((s=r.facts)!=null?s:[]).filter(c=>a(c==null?void 0:c.label));return`<section class="section section--dark" aria-labelledby="st-title">
  <div class="wrap story">
    <img src="${e(N(i,r.image||"photos/wide.webp"))}" alt="" width="1200" height="800" loading="lazy" sizes="auto, (max-width: 900px) 100vw, 600px">
    <div>
      <p class="eyebrow">${e(t.story.eyebrow)}</p>
      <h2 id="st-title">${e(a(r.title))}</h2>
      ${a(r.text)?`<p>${e(a(r.text))}</p>`:""}
      ${o.length?`<ul class="facts">${o.map(c=>`<li><b>${e(a(c.value)||c.value)}</b><span>${e(a(c.label))}</span></li>`).join("")}</ul>`:""}
    </div>
  </div>
</section>`}function Ze({site:n,t,L:a}){var r;let i=((r=n.services)!=null?r:[]).filter(o=>a(o==null?void 0:o.name));return i.length?`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${e(t.services.eyebrow)}</p><h2 id="sv-title">${e(t.services.title)}</h2></div>
    <ul class="svc">${i.map(o=>`<li>${u(o.icon||"gem",24)}<b>${e(a(o.name))}</b>${a(o.text)?`<p>${e(a(o.text))}</p>`:""}</li>`).join("")}</ul>
  </div>
</section>`:""}function Ye({site:n,t,L:a,lang:i}){let r=ge(n,t,i,"btn btn--line"),o=be(n);return n.showReviews===!1||!o.length&&!r?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="head"><h2 id="rev-title">${e(t.reviews.title)}</h2></div>
    ${ye(o,i,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(s,c)=>`<span class="${c<l.rating?"on":""}">${u("star",14)}</span>`).join("")}</p>
      <blockquote>${e(a(l.text))}</blockquote>
      <figcaption>${e(l.name)}${a(l.bought)?`<small>${e(a(l.bought))}</small>`:""}${ve(l,i)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Qe({site:n,t,L:a}){var r;let i=((r=n.faq)!=null?r:[]).filter(o=>a(o==null?void 0:o.q));return i.length?`<section class="section" id="faq" aria-labelledby="fq-title"><div class="wrap narrow faq"><h2 id="fq-title">${e(t.faq.title)}</h2>${i.map((o,l)=>`<details${l===0?" open":""}><summary>${e(a(o.q))}</summary><p>${e(a(o.a))}</p></details>`).join("")}</div></section>`:""}function Xe({site:n,t,L:a,channels:i}){var s,c,h;let r=(s=n.contact)!=null?s:{},o=encodeURIComponent((c=r.mapQuery)!=null?c:a(r.address)),l=p=>p.length===7?t.visit.everyDay:ce(p,t.days);return`<section class="section section--soft" id="visit" aria-labelledby="vi-title">
  <div class="wrap visit">
    <div>
      <p class="eyebrow">${e(t.visit.eyebrow)}</p>
      <h2 id="vi-title">${e(t.visit.title)}</h2>
      ${me(n,t)}
      ${a(r.address)?`<p class="addr">${u("pin",18)} <span>${e(a(r.address))}</span></p>`:""}
      ${((h=n.hours)!=null?h:[]).length?`<table class="hours"><tbody>${n.hours.map(p=>`<tr><th scope="row">${e(l(p.days))}</th><td>${e(p.open)} \u2013 ${e(p.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${a(n.appointment)?`<p class="muted">${u("calendar",16)} ${e(a(n.appointment))}</p>`:""}
      <div class="actions">${i.map(p=>{var f;return`<a class="btn btn--line btn--sm" href="${e(te(p,r))}" ${he(p)}>${u(p,16)} ${e((f=t.via[p])!=null?f:p)}</a>`}).join("")}</div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${o}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function et({t:n,L:t,catalog:a,byId:i},r){let o=n.specs,l=i(a.metals,r.metal);return[l?[o.metal,t(l.name)]:null,l!=null&&l.purity?[o.purity,l.purity]:null,Number(r.variants[0].grams)?[o.weight,r.variants.length>1?r.variants.map(s=>`${t(s.label)}: ${s.grams} g`).join(" \xB7 "):`${r.variants[0].grams} g`]:null,t(r.stone)?[o.stone,t(r.stone)]:null,r.hallmark?[o.hallmark,o.hallmarkYes]:null].filter(Boolean)}function tt(n,t){var R,q,C,E;let{site:a,t:i,L:r,url:o,money:l,market:s,items:c,catalog:h,byId:p,conv:f,pr:m}=n,v=p(h.categories,t.category),w=[...c.filter(d=>d.id!==t.id&&d.category===t.category),...c.filter(d=>d.id!==t.id&&d.category!==t.category&&d.metal===t.metal)].slice(0,4),$=o(`${s.id}/`),y=t.variants[0],g=i.product,M=t.engrave?f(a.engraving):0,z=f(a.giftBox),D=Number((R=a.engraving)==null?void 0:R.max)||12,P=et(n,t),j=[t.image,...(q=t.images)!=null?q:[]].filter(Boolean),S=d=>d.breakdown?{m:d.breakdown.metal,k:d.breakdown.making,x:d.breakdown.tax,r:d.rate,g:Number(d.grams)}:null;return`<div class="wrap crumbs"><a href="${$}">${e(i.nav.home)}</a>${u("chevron",14)}<a href="${$}#shop">${e(r(v==null?void 0:v.name))}</a>${u("chevron",14)}<span aria-current="page">${e(r(t.name))}</span></div>
<section class="wrap pdp-grid">
  <div class="pdp-gallery">${j.length?j.map((d,k)=>`<img src="${e(N(o,d))}" alt="${e(r(t.name))}" width="900" height="900"${k?' loading="lazy"':' fetchpriority="high"'} sizes="${ae.wide}">`).join(""):u("gem",64)}</div>
  <div class="pdp" data-product data-id="${e(t.id)}" data-price="${y.price}" data-name="${e(r(t.name))}" data-img="${e(t.image?N(o,t.image):"")}" data-href="${e(o(n.productPath(t,s)))}" data-l='${e(JSON.stringify({engr:g.engraved}))}'>
    <p class="kicker">${e(r(v==null?void 0:v.name))}</p>
    <h1 class="pdp-title">${e(r(t.name))}</h1>
    <p class="pdp-price"><strong data-pdp-total>${e(l(y.price))}</strong>${t.was?` <s>${e(l(t.was))}</s>`:""}</p>
    ${r(t.description)?`<p class="lead">${e(r(t.description))}</p>`:""}
    ${t.variants.length>1?`<fieldset class="opts"><legend>${e(r(t.variantName)||g.size)}</legend><div class="sizes">${t.variants.map((d,k)=>`<label class="sopt"><input type="radio" name="size" value="${e(r(d.label))}" data-price="${d.price}" data-bd='${e(JSON.stringify(S(d)))}'${k?"":" checked"}><span><b>${e(r(d.label))}</b><em>${e(l(d.price))}</em></span></label>`).join("")}</div></fieldset>`:""}
    ${m.live&&y.breakdown?`<div class="bd" data-bd-box data-one='${e(JSON.stringify(S(y)))}'>
      <p class="bd-h">${u("scale",16)} ${e(g.breakdown)}</p>
      <dl>
        <div><dt data-bd-metal-l data-tpl="${e(g.bdMetal)}">${e(g.bdMetal.replace("{g}",y.grams).replace("{rate}",l(y.rate)))}</dt><dd data-bd-metal>${e(l(y.breakdown.metal))}</dd></div>
        <div><dt>${e(g.bdMaking.replace("{pct}",(C=t.making)!=null?C:m.making))}</dt><dd data-bd-making>${e(l(y.breakdown.making))}</dd></div>
        <div><dt>${e(g.bdTax.replace("{pct}",m.tax))}</dt><dd data-bd-tax>${e(l(y.breakdown.tax))}</dd></div>
      </dl>
      <p class="hint">${e(g.bdNote)}</p>
    </div>`:""}
    ${M?`<label class="addon"><input type="checkbox" data-engrave data-add="${M}"><span><b>${u("gem",16)} ${e(g.engrave)}</b> <em>+ ${e(l(M))}</em></span></label>
    <label class="field" data-engr-box hidden><span>${e(g.engraveText.replace("{n}",D))}</span><input maxlength="${D}" data-engr-text autocomplete="off"></label>`:""}
    ${z?`<label class="addon"><input type="checkbox" data-box data-add="${z}" value="${e(g.giftBox)}"><span><b>${u("gift",16)} ${e(g.giftBox)}</b> <em>+ ${e(l(z))}</em></span></label>`:""}
    <div class="buyrow">
      <div class="qty" data-qty><button type="button" data-d="-1" aria-label="\u2212">${u("minus",16)}</button><input type="number" min="1" max="10" value="1" inputmode="numeric" aria-label="${e(g.qty)}"><button type="button" data-d="1" aria-label="+">${u("plus",16)}</button></div>
      <button type="button" class="btn btn--primary btn--lg" data-add-bag>${u("bag",18)} ${e(g.add)}</button>
    </div>
    <p class="added" data-added hidden>${u("check",16)} ${e(g.added)} <button type="button" class="link" data-bag-open>${e(g.viewBag)}</button></p>
    <p class="form-err" data-engr-err hidden>${e(g.engraveNeed)}</p>
    ${t.category==="rings"||t.category==="bangles"?`<p class="muted small"><a class="link" href="${$}#sizes">${u("ruler",14)} ${e(g.findSize)}</a></p>`:""}
    ${P.length?`<div class="specs"><h2 class="h4">${e(g.specs)}</h2><table><tbody>${P.map(([d,k])=>`<tr><th scope="row">${e(d)}</th><td>${e(k)}</td></tr>`).join("")}</tbody></table></div>`:""}
    ${((E=a.promises)!=null?E:[]).length?`<ul class="promises">${a.promises.map(d=>{var k;return`<li>${u((k=d.icon)!=null?k:"check",18)} ${e(r(d.text))}</li>`}).join("")}</ul>`:""}
    ${$e(s.lang)}
  </div>
</section>
${w.length?`<section class="section section--soft"><div class="wrap"><h2 class="h3">${e(g.related)}</h2><ul class="grid grid--4">${w.map(d=>ze(n,d)).join("")}</ul></div></section>`:""}`}function at({site:n,t,L:a,channels:i,ship:r,market:o},l){var m,v,w;let s=t.bag,c=(m=n.contact)!=null?m:{},h=t.orderText.replace(/\{\w+\}/g,"\u2026"),p=((v=n.pickup)==null?void 0:v.enabled)!==!1,f=()=>i.map(($,y)=>{var g;return`<button type="submit" class="btn ${y?"btn--line":"btn--primary"} btn--full" data-channel="${e($)}" data-href="${e(te($,c,h))}">${u($,18)} ${e($==="phone"?s.call:s.send.replace("{channel}",(g=t.via[$])!=null?g:$))}</button>`}).join("");return`<dialog class="bag" data-bag aria-labelledby="bag-title" data-fee="${r.fee}" data-free="${(w=r.free)!=null?w:""}" data-free-tpl="${e(s.freeLeft)}" data-free-ok="${e(s.freeOk)}">
  <form class="bag-in" data-checkout novalidate${l} data-text="${e(t.orderText)}" data-market="${e(`${o.id.toUpperCase()} \xB7 ${o.currency}`)}" data-l='${e(JSON.stringify({ship:s.ship,pickup:s.pickup}))}'>
    <header class="bag-head"><h2 id="bag-title" class="h3">${u("bag",22)} ${e(s.title)}</h2><button type="button" class="bag-x" data-bag-close aria-label="${e(s.close)}">\u2715</button></header>
    <p class="bag-empty muted" data-bag-empty>${e(s.empty)}</p>
    <ul class="bag-list" data-bag-list data-remove="${e(s.remove)}"></ul>
    <div class="bag-body" data-bag-body hidden>
      ${p?`<div class="intents" role="radiogroup" aria-label="${e(s.how)}">
        <label class="intent"><input type="radio" name="method" value="ship" checked><span>${u("truck",16)} ${e(s.ship)}</span></label>
        <label class="intent"><input type="radio" name="method" value="pickup"><span>${u("pin",16)} ${e(s.pickup)}</span></label>
      </div>`:""}
      <p class="freebar" data-freebar hidden><span data-freebar-text></span><i><b data-freebar-fill></b></i></p>
      <dl class="sum">
        <div><dt>${e(s.subtotal)}</dt><dd data-s-sub>\u2014</dd></div>
        <div><dt>${e(s.shipping)}</dt><dd data-s-ship data-free-label="${e(s.free)}">\u2014</dd></div>
        <div class="sum-total"><dt>${e(s.total)}</dt><dd data-s-total>\u2014</dd></div>
      </dl>
      <div class="order-fields">
        <label class="field"><span>${e(s.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(s.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        <label class="field" data-ship-only><span>${e(s.address)} *</span><input name="address" autocomplete="street-address" maxlength="200"></label>
        <label class="field"><span>${e(s.when)}</span><input name="date" type="date"></label>
        <label class="field"><span>${e(s.note)}</span><input name="note" maxlength="300" placeholder="${e(s.noteHint)}"></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(s.required)}</p>
        <button type="submit" class="btn btn--primary btn--lg btn--full" data-submit>${u("check",18)} ${e(s.submit)}</button>
        <p class="muted small">${e(a(n.returns)||s.reply)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${u("check",22)} ${e(s.doneTitle)}</p>
        <p>${e(s.doneText)}</p>
        <div class="buy">${f()}</div>
        <button type="button" class="link back" data-edit>${e(s.edit)}</button>
      </div>
      <p class="form-msg" role="status" hidden></p>
    </div>
  </form>
</dialog>`}function nt({site:n,t,L:a,market:i}){var l,s;let r=(l=n.contact)!=null?l:{},o=Object.entries((s=n.social)!=null?s:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(n.name)}</p><p>${e(a(n.tagline))}</p></div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${A(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${a(r.address)?`<li>${e(a(r.address))}</li>`:""}</ul></div>
    ${o.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${o.map(([c,h])=>`<li><a href="${e(h)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${a(n.disclaimer)?`<p class="wrap disclaimer">${e(a(n.disclaimer))}</p>`:""}
  <div class="wrap foot-bottom${n.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(n.name)}</span>${xe(n,t,i.lang)}</div>
</footer>`}function rt({site:n,market:t,L:a,abs:i}){var o,l;let r=(o=n.contact)!=null?o:{};return{"@context":"https://schema.org","@type":"JewelryStore",name:n.name,url:i(`${t.id}/`),image:i(H(n.heroImage||"photos/hero.webp")),description:a(n.intro),telephone:r.phone,email:r.email,address:{"@type":"PostalAddress",streetAddress:a(r.address)},currenciesAccepted:t.currency,openingHoursSpecification:de((l=n.hours)!=null?l:[])}}var ot=({site:n,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:n.faq.filter(a=>t(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:t(a.q),acceptedAnswer:{"@type":"Answer",text:t(a.a)}}))});function st({site:n,market:t,L:a,abs:i,productPath:r,catalog:o,byId:l},s){var h,p,f;let c=Number(s.variants[0].grams)||0;return{"@context":"https://schema.org","@type":"Product",name:a(s.name),description:a(s.description),image:[s.image,...(h=s.images)!=null?h:[]].filter(Boolean).map(m=>i(H(m))),url:i(r(s,t)),category:a((p=l(o.categories,s.category))==null?void 0:p.name),material:a((f=l(o.metals,s.metal))==null?void 0:f.name),...c?{weight:{"@type":"QuantitativeValue",value:c,unitCode:"GRM"}}:{},offers:{"@type":"Offer",price:s.variants[0].price,priceCurrency:t.currency,availability:"https://schema.org/InStock",itemCondition:"https://schema.org/NewCondition",seller:{"@type":"Organization",name:n.name}}}}export{$t as bangleSize,Oe as metalPrice,xt as renderSite,yt as ringSize};
