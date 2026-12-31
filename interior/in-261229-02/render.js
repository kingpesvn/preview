var Q={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>Q[n]);function q(t,n,a="vi"){var s,r,l;return t==null?"":typeof t!="object"?String(t):(l=(r=(s=t[n])!=null?s:t[a])!=null?r:Object.values(t)[0])!=null?l:""}var ee={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},j=t=>{var n;return(n=ee[t])!=null?n:"en-US"};function te(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function R(t,n){var s,r;if(n.default)return t.basePrice;let a=(r=(s=t.prices)==null?void 0:s[n.id])!=null?r:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:te(t.basePrice*n.rate,n.rounding)}function A(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var ae=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,P=(t,n)=>{let a=ae(n);return a==null?n:t(a)},N=(t="")=>String(t).replace(/\D/g,"");function O(t,n,a=""){switch(t){case"phone":return`tel:${N(n.phone)}`;case"zalo":return`https://zalo.me/${N(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${N(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var F=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,ne=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function G(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let s={};for(let[r,l]of n.searchParams){if(!/^entry\.\d+$/.test(r))continue;let i=l.trim().replace(/^\{|\}$/g,"").toLowerCase();ne.includes(i)&&(s[i]=r)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var H={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var oe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,n=20,a="")=>{var s;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(s=oe[t])!=null?s:""}</svg>`};function I(t){var a,s;return(s=(a=new Intl.NumberFormat(j(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:a.value)!=null?s:t.currency}var W=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var L={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},re=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ie=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&re.test(a.hostname)?a.href:""}catch{return""}},U=(t,n,a,s="btn btn--line")=>{var i;let r=ie(t);if(!r)return"";let l=typeof n.reviews=="object"&&((i=n.reviews)==null?void 0:i.google)||L[a]||L.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(r)}" target="_blank" rel="noopener">${v("star",16)} ${e(l)}</a></p>`},C={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},_={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},K=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function J(t,n){var l,i,o;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((l=t==null?void 0:t.date)!=null?l:"").trim());if(!a)return"";let s=new Date(Date.UTC(+a[1],+a[2]-1,+((i=a[3])!=null?i:1)));if(Number.isNaN(s.getTime()))return"";let r=new Intl.DateTimeFormat((o=_[n])!=null?o:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function se(t,n){var i,o;let a=t.filter(p=>p.rating>=1&&p.rating<=5);if(a.length<2)return"";let s=a.reduce((p,c)=>p+Number(c.rating),0)/a.length,r=(i=C[n])!=null?i:C.en,l=new Intl.NumberFormat((o=_[n])!=null?o:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${l}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function Z(t,n,a,s){var i;if(!t.length)return"";let r=(i=C[n])!=null?i:C.en,l=o=>`<button type="button" class="rv-btn" data-rv-${o} aria-label="${e(o==="prev"?r.prev:r.next)}">${v("arrow",18,o==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${se(t,n)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(s).join("")}</div>
      <div class="rv-nav" hidden>${l("prev")}${l("next")}</div>
    </div>${le}`}var le=`<style>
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
upd()}})()<\/script>`;var Y=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function X({site:t,markets:n,url:a,abs:s}){var i;let r=(i=n.find(o=>o.default))!=null?i:n[0],l=n.map(o=>({id:o.id,lang:o.lang,country:o.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${s(`${r.id}/`)}">
${n.map(o=>`<link rel="alternate" hreflang="${e(o.lang)}-${e(o.country)}" href="${s(`${o.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(l)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(o=>`<a href="${a(`${o.id}/`)}">${e(o.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var ce="https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@400;500;600;700&display=swap",pe=["hero","services","rooms","quiz","projects","approach","reviews","inquiry"];function de(t,n,a){var s;return((s=t.products)!=null?s:[]).filter(r=>r.category===a).map(r=>{var l;return{...r,variants:((l=r.variants)!=null?l:[]).map(i=>({...i,price:R(i,n)})).filter(i=>i.price!=null)}}).filter(r=>r.variants.length>0)}function Ae({site:t,catalog:n,i18n:a,template:s,basePath:r="/",siteUrl:l=t.domain}){let i=A(r),o=h=>new URL(i(h),l).href,p=n.markets,c=G(t.bookingForm),m=c&&!c.error?c:null,d=p.map(h=>{var y,g,k,V;let f=h.lang,b=(g=(y=a[f])!=null?y:a.en)!=null?g:a.vi,$=z=>q(z,f,"en"),x=de(n,h,"service"),M=z=>{var B;return z&&(B=R(z,h))!=null?B:0},w=(V=(k=t.bookingChannels)==null?void 0:k[h.id])!=null?V:["email"],u={site:t,catalog:n,market:h,markets:p,lang:f,t:b,L:$,url:i,abs:o,services:x,conv:M,channels:w,money:z=>new Intl.NumberFormat(j(f),{style:"currency",currency:h.currency,maximumFractionDigits:Number.isInteger(z)?0:2}).format(z),template:s,gform:m};return{path:`${h.id}/index.html`,html:he(u)}});return d.push({path:"index.html",html:X({site:t,markets:p,url:i,abs:o})}),d}var T=(t,n,a)=>{var s;return(s=t.sides)!=null&&s[a]?P(n,t.sides[a]):""},E=(t,n)=>T(t,n,"hero")||n("assets/photos/side-hero.webp"),D=(t,n,a,s)=>T(t,n,a)?`<img class="side-m" sizes="100vw" src="${e(T(t,n,a))}" alt="${e(s)}" width="1000" height="1250" loading="lazy">`:"";function he(t){var x,M,w,S,u,y;let{site:n,market:a,markets:s,lang:r,t:l,L:i,url:o,abs:p}=t,c=`${n.name} \xB7 ${i(n.tagline)}`,m=(x=n.theme)!=null?x:{},d=["primary","ink","bg","surface","soft","accent"].filter(g=>m[g]).map(g=>`--${g}:${m[g]}`).join(";"),h=(M=s.find(g=>g.default))!=null?M:s[0],f=s.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:o(`${g.id}/`)})),b=(w=n.contact)!=null?w:{},$=pe.filter(g=>{var k;return(k=n.sides)==null?void 0:k[g]});return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(c)}</title>
<meta name="description" content="${e(i(n.intro))}">
<link rel="canonical" href="${p(`${a.id}/`)}">
${s.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${p(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${h.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(c)}">
<meta property="og:description" content="${e(i(n.intro))}">
<meta property="og:url" content="${p(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(new URL(E(n,o),p("")).href)}">
<meta name="theme-color" content="${e((S=m.bg)!=null?S:"#F6F1EA")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${ce}">
<link rel="stylesheet" href="${o("assets/style.css")}">
<style>:root{${d}}</style>
<noscript><style>.story.more{display:block}.stories-more,.chips,.planner,.quiz{display:none}</style></noscript>
${F(we(t))}
<script src="${o("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(f))}' data-tz="${e((u=n.timezone)!=null?u:"")}" data-locale="${e(j(r))}" data-wa="${e(N(b.whatsapp))}" data-email="${e((y=b.email)!=null?y:"")}" data-copied="${e(l.inquiry.copied)}" data-money='${e(JSON.stringify({locale:j(r),currency:a.currency}))}'>
<a class="skip" href="#main">${e(l.skip)}</a>
${W(l)}
${ue(t)}
<div class="split">
  <aside class="side" aria-hidden="true">${$.map((g,k)=>`<img class="side-img${k===0?" on":""}" data-side-img="${g}" src="${e(T(n,o,g))}" alt="" width="1000" height="1250"${k===0?' fetchpriority="high"':' loading="lazy"'}>`).join("")}
    ${i(n.sideCaption)?`<p class="side-cap">${e(i(n.sideCaption))}</p>`:""}</aside>
  <main id="main" class="flow">
${me(t)}
${ge(t)}
${fe(t)}
${ve(t)}
${be(t)}
${ye(t)}
${$e(t)}
${ke(t)}
${xe(t)}
${Me(t)}
  </main>
</div>
<nav class="dock" aria-label="${e(l.nav.inquire)}">
  <a href="#rooms">${v("card",20)}<span>${e(l.nav.rooms)}</span></a>
  <a class="primary" href="#inquiry">${v("calendar",20)}<span>${e(l.nav.inquire)}</span></a>
</nav>
</body>
</html>
`}function ue({site:t,market:n,markets:a,t:s,url:r}){let l=[["#services",s.nav.services],["#rooms",s.nav.rooms],["#quiz",s.nav.quiz],["#projects",s.nav.projects]];return`<header class="header">
  <div class="bar">
    <a class="brand" href="${r(`${n.id}/`)}">
      ${t.logo?`<img src="${e(P(r,t.logo))}" alt="" width="40" height="40">`:""}<span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${l.map(([i,o])=>`<a href="${i}">${e(o)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(s.market.label)}">${v("globe",17)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(I(n))}</span></span></summary>
        <ul>${a.map(i=>`<li><a href="${r(`${i.id}/`)}" hreflang="${e(i.lang)}"${i.id===n.id?' aria-current="true"':""}>${e(i.country)} \xB7 ${e(i.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--primary hide-md" href="#inquiry">${e(s.nav.inquire)}</a>
      <details class="mnav">
        <summary aria-label="${e(s.nav.openMenu)}">${v("menu",22)}</summary>
        <nav aria-label="Menu">${[...l,["#inquiry",s.nav.inquire]].map(([i,o])=>`<a href="${i}">${e(o)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function me({site:t,t:n,L:a,url:s}){var r;return`<section class="part hero" data-side="hero">
  <img class="side-m side-m--hero" src="${e(E(t,s))}" alt="${e(a(t.tagline))}" width="1000" height="1250" fetchpriority="high">
  <div class="part-in">
    ${a(t.place)?`<p class="kicker">${e(a(t.place))}</p>`:""}
    <h1>${e(a(t.tagline))}</h1>
    ${a(t.intro)?`<p class="lead">${e(a(t.intro))}</p>`:""}
    ${a(t.booking)?`<p class="booking-now">${v("calendar",16)} ${e(a(t.booking))}</p>`:""}
    <div class="actions">
      <a class="btn btn--primary btn--lg" href="#rooms">${e(n.hero.rooms)}</a>
      <a class="link" href="#quiz">${e(n.hero.quiz)} ${v("arrow",16)}</a>
    </div>
    ${((r=t.press)!=null?r:[]).length?`<p class="press"><span>${e(n.hero.press)}</span>${t.press.map(l=>`<b>${e(a(l))}</b>`).join("")}</p>`:""}
  </div>
</section>`}function ge({site:t,services:n,t:a,L:s,url:r,money:l,market:i}){if(!n.length)return"";let o=a.services;return`<section class="part" id="services" data-side="services" aria-labelledby="sv-title">
  ${D(t,r,"services",o.title)}
  <div class="part-in">
    <p class="kicker">${e(o.kicker)}</p>
    <h2 id="sv-title" class="h2">${e(o.title)}</h2>
    <p class="muted">${e(o.text)}</p>
    <div class="cols">${n.map(p=>{let c=q(p.includes,i.lang,"en"),m=p.variants[0].price;return`<article class="col${p.featured?" col--hot":""}" id="sv-${e(p.id)}">
        <div class="col-top">
          <h3>${e(s(p.name))}</h3>
          ${p.featured?`<span class="hot">${e(o.popular)}</span>`:""}
        </div>
        <p class="col-price">${p.pct?`<b>${e(o.pct.replace("{p}",p.pct))}</b> <span>${e(o.min.replace("{price}",l(m)))}</span>`:`<b>${e(l(m))}</b> <span>${e(p.perRoom?o.perRoom:o.flat)}</span>`}</p>
        ${p.weeks>1?`<p class="small muted">${v("calendar",14)} ${e(o.weeks.replace("{n}",p.weeks))}</p>`:""}
        ${s(p.description)?`<p class="muted">${e(s(p.description))}</p>`:""}
        ${Array.isArray(c)&&c.length?`<ul class="inc">${c.map(d=>`<li>${v("check",15)} ${e(d)}</li>`).join("")}</ul>`:""}
        <a class="link" href="#inquiry" data-choose="${e(s(p.name))}">${e(o.choose)} ${v("arrow",15)}</a>
      </article>`}).join("")}</div>
  </div>
</section>`}function Oe(t,n){var p;let a=(c,m)=>{var d,h;return(h=(d=(c!=null?c:[]).find(f=>f.id===m))!=null?d:(c!=null?c:[])[0])!=null?h:{factor:1,weeks:0}},s=a(n.levels,n.level),r=t.map(c=>{let m=a(n.types,c.type),d=a(n.sizes,c.size),h=a(n.scopes,c.scope),f=Math.round((m.base||0)*(d.factor||1)*(h.factor||1)*(s.factor||1)/50)*50;return{type:m.id,v:f,weeks:Math.round((m.weeks||0)*(h.weeks||1))}}),l=r.reduce((c,m)=>c+m.v,0),i=r.length?(n.designWeeks||0)+Math.max(...r.map(c=>c.weeks))+(r.length-1):0,o=((p=n.sv)!=null?p:[]).map(c=>({n:c.n,v:c.perRoom?c.price*r.length:c.pct?Math.max(c.price,Math.round(l*c.pct/100)):c.price}));return{rows:r,total:l,low:Math.round(l*.85/50)*50,high:Math.round(l*1.15/50)*50,weeks:i,fees:o}}function fe({site:t,services:n,conv:a,t:s,L:r,url:l}){var b,$,x,M,w,S;let i=(b=t.rooms)!=null?b:{},o=(($=i.types)!=null?$:[]).filter(u=>r(u==null?void 0:u.name));if(!o.length)return"";let p=s.rooms,c=(x=i.sizes)!=null?x:[],m=(M=i.scopes)!=null?M:[],d=(w=i.levels)!=null?w:[],h={types:o.map(u=>({id:u.id,n:r(u.name),base:a(u.base),weeks:u.weeks||0})),sizes:c.map(u=>({id:u.id,factor:u.factor||1})),scopes:m.map(u=>({id:u.id,factor:u.factor||1,weeks:u.weeks||1})),levels:d.map(u=>({id:u.id,factor:u.factor||1})),designWeeks:i.designWeeks||0,max:i.max||6,sv:n.map(u=>({n:r(u.name),pct:u.pct||0,perRoom:!!u.perRoom,price:u.variants[0].price})),start:((S=i.start)!=null?S:[o[0].id]).filter(u=>o.some(y=>y.id===u))},f=`<li class="rm" data-rm>
        <span class="rm-n" data-rm-n></span>
        <label class="field field--sm"><span class="sr">${e(p.size)}</span><select data-rm-size>${c.map((u,y)=>`<option value="${e(u.id)}"${y===1?" selected":""}>${e(r(u.name))}</option>`).join("")}</select></label>
        <label class="field field--sm"><span class="sr">${e(p.scope)}</span><select data-rm-scope>${m.map(u=>`<option value="${e(u.id)}">${e(r(u.name))}</option>`).join("")}</select></label>
        <b class="rm-v" data-rm-v></b>
        <button type="button" class="rm-x" data-rm-x aria-label="${e(p.remove)}">\u2715</button>
      </li>`;return`<section class="part part--soft" id="rooms" data-side="rooms" aria-labelledby="rm-title">
  ${D(t,l,"rooms",p.title)}
  <div class="part-in">
    <p class="kicker">${e(p.kicker)}</p>
    <h2 id="rm-title" class="h2">${e(p.title)}</h2>
    <p class="muted">${e(p.text)}</p>
    <div class="planner card" data-rooms='${e(JSON.stringify(h))}' data-l='${e(JSON.stringify({weeks:p.weeks,chip:p.chip,range:p.range,full:p.full}))}'>
      <template data-rm-tpl>${f}</template>
      <ul class="rm-list" data-rm-list></ul>
      <div class="rm-add">
        <label class="field field--sm"><span>${e(p.add)}</span><select data-rm-type>${o.map(u=>`<option value="${e(u.id)}">${e(r(u.name))}</option>`).join("")}</select></label>
        <button type="button" class="btn btn--line" data-rm-add>${v("plus",16)} ${e(p.addBtn)}</button>
      </div>
      ${d.length?`<fieldset class="levels"><legend>${e(p.level)}</legend>${d.map((u,y)=>`<label class="lv"><input type="radio" name="rm-level" value="${e(u.id)}"${y===1||d.length===1?" checked":""}><span><b>${e(r(u.name))}</b>${r(u.text)?`<small>${e(r(u.text))}</small>`:""}</span></label>`).join("")}</fieldset>`:""}
      <div class="rm-out" aria-live="polite">
        <p class="rm-total"><span>${e(p.budget)}</span><b data-rm-range>\u2014</b></p>
        <p class="rm-time small">${v("calendar",15)} <span data-rm-weeks></span></p>
        <h3 class="bg-h">${e(p.feeTitle)}</h3>
        <ul class="bg-fees" data-rm-fees></ul>
        <p class="small muted" data-rm-empty hidden>${e(p.empty)}</p>
        <a class="btn btn--primary" href="#inquiry" data-rm-send>${e(p.send)}</a>
      </div>
    </div>
    <p class="small muted">${e(p.note)}</p>
  </div>
</section>`}function ve({site:t,t:n,L:a,url:s}){var p,c,m;let r=(p=t.quiz)!=null?p:{},l=((c=r.questions)!=null?c:[]).filter(d=>{var h;return a(d==null?void 0:d.q)&&((h=d.options)!=null?h:[]).length}),i=((m=r.styles)!=null?m:[]).filter(d=>a(d==null?void 0:d.name));if(!l.length||!i.length)return"";let o=n.quiz;return`<section class="part" id="quiz" data-side="quiz" aria-labelledby="qz-title">
  ${D(t,s,"quiz",o.title)}
  <div class="part-in">
    <p class="kicker">${e(o.kicker)}</p>
    <h2 id="qz-title" class="h2">${e(o.title)}</h2>
    <p class="muted">${e(o.text)}</p>
    <div class="quiz card" data-quiz>
      <ol class="qz-list">${l.map((d,h)=>`<li><fieldset><legend>${e(a(d.q))}</legend><div class="qz-opts">${d.options.map(f=>`<label class="qz-o"><input type="radio" name="qz${h}" value="${e(f.style)}"><span>${e(a(f.label))}</span></label>`).join("")}</div></fieldset></li>`).join("")}</ol>
      <p class="small muted" data-qz-left data-tpl="${e(o.left)}">${e(o.left.replace("{n}",l.length))}</p>
      <div class="qz-res" data-qz-res hidden>${i.map(d=>{var h;return`<article class="qz-style" data-style="${e(d.id)}" hidden>
        ${d.image?`<img src="${e(P(s,d.image))}" alt="${e(a(d.name))}" width="800" height="600" loading="lazy">`:""}
        <div><p class="kicker">${e(o.result)}</p><h3>${e(a(d.name))}</h3>${a(d.text)?`<p class="muted">${e(a(d.text))}</p>`:""}
        ${((h=d.palette)!=null?h:[]).length?`<p class="swatches">${d.palette.map(f=>`<i style="background:${e(f)}" title="${e(f)}"></i>`).join("")}</p>`:""}
        <button type="button" class="link" data-qz-use="${e(a(d.name))}">${e(o.use)} ${v("arrow",15)}</button></div>
      </article>`}).join("")}</div>
    </div>
  </div>
</section>`}function be({site:t,t:n,L:a,url:s}){var o,p;let r=((o=t.projects)!=null?o:[]).filter(c=>c==null?void 0:c.image);if(!r.length)return"";let l=((p=t.projectTags)!=null?p:[]).filter(c=>r.some(m=>m.tag===c.id)),i=n.projects;return`<section class="part" id="projects" data-side="projects" aria-labelledby="pj-title">
  ${D(t,s,"projects",i.title)}
  <div class="part-in">
    <p class="kicker">${e(i.kicker)}</p>
    <h2 id="pj-title" class="h2">${e(i.title)}</h2>
    <p class="muted">${e(i.text)}</p>
    ${l.length>1?`<div class="chips" role="group" aria-label="${e(i.filter)}"><button type="button" class="chip" data-tag="" aria-pressed="true">${e(i.all)}</button>${l.map(c=>`<button type="button" class="chip" data-tag="${e(c.id)}" aria-pressed="false">${e(a(c.name))}</button>`).join("")}</div>`:""}
    <div class="stories" data-stories>${r.map((c,m)=>{var f,b;let d=[c.image,...((f=c.images)!=null?f:[]).filter(Boolean)].map($=>P(s,$)),h=[a(c.place),a(c.size),c.year?String(c.year):""].filter(Boolean);return`<article class="story${m>=4?" more":""}" data-t="${e((b=c.tag)!=null?b:"")}">
        <a class="story-ph" href="${e(d[0])}" data-open aria-label="${e(i.view)}: ${e(a(c.name))}">
          <img sizes="${H.wide}" src="${e(d[0])}" alt="${e(a(c.name))}" width="1200" height="900" loading="lazy">
          ${d.length>1?`<span class="story-n">${v("camera",13)} ${e(i.photos.replace("{n}",d.length))}</span>`:""}
        </a>
        <h3>${e(a(c.name))}</h3>
        ${h.length?`<p class="facts">${h.map($=>`<span>${e($)}</span>`).join("")}</p>`:""}
        <script type="application/json" data-story>${JSON.stringify({title:a(c.name),facts:h,images:d}).replace(/</g,"\\u003c")}<\/script>
      </article>`}).join("")}</div>
    <p class="muted small" data-vn-none hidden>${e(i.none)}</p>
    ${r.length>4?`<p><button type="button" class="btn btn--line stories-more" data-stories-more>${e(i.more)}</button></p>`:""}
  </div>
  <dialog class="lb" data-lb aria-labelledby="lb-title">
    <button type="button" class="lb-x" data-lb-close aria-label="${e(i.close)}">\u2715</button>
    <figure class="lb-fig"><img data-lb-img alt=""><figcaption><b id="lb-title" data-lb-title></b> <span data-lb-facts></span> <span class="lb-count" data-lb-count></span></figcaption></figure>
    <button type="button" class="lb-nav lb-prev" data-lb-prev aria-label="${e(i.prev)}">\u2039</button>
    <button type="button" class="lb-nav lb-next" data-lb-next aria-label="${e(i.next)}">\u203A</button>
  </dialog>
</section>`}function ye({site:t,t:n,L:a,url:s}){var l,i;let r=((l=t.steps)!=null?l:[]).filter(o=>a(o==null?void 0:o.title));return!r.length&&!a(t.about)?"":`<section class="part" id="approach" data-side="approach" aria-labelledby="ap-title">
  ${D(t,s,"approach",n.approach.title)}
  <div class="part-in">
    <p class="kicker">${e(n.approach.kicker)}</p>
    <h2 id="ap-title" class="h2">${e(n.approach.title)}</h2>
    ${a(t.about)?`<p class="lead">${e(a(t.about))}</p>`:""}
    ${r.length?`<ol class="steps">${r.map(o=>`<li><strong>${e(a(o.title))}</strong>${a(o.time)?`<span class="step-t">${e(a(o.time))}</span>`:""}${a(o.text)?`<p class="muted">${e(a(o.text))}</p>`:""}</li>`).join("")}</ol>`:""}
    ${((i=t.timeline)!=null?i:[]).length?`<div class="tl"><h3>${e(n.approach.timeline)}</h3><ul>${t.timeline.map(o=>`<li><time>${e(o.time)}</time><span>${e(a(o.text))}</span></li>`).join("")}</ul></div>`:""}
  </div>
</section>`}function $e({site:t,t:n,L:a,lang:s,url:r}){let l=U(t,n,s,"btn btn--line"),i=K(t);return t.showReviews===!1||!i.length&&!l?"":`<section class="part" data-side="reviews" aria-labelledby="rev-title">
  ${D(t,r,"reviews",n.reviews)}
  <div class="part-in">
    <h2 id="rev-title" class="h2">${e(n.reviews)}</h2>
    ${Z(i,s,"quotes",o=>`<figure class="quote">
      <blockquote>\u201C${e(a(o.text))}\u201D</blockquote>
      <figcaption><strong>${e(o.name)}</strong>${o.bought?` \xB7 ${e(a(o.bought))}`:""}${J(o,s)}</figcaption>
    </figure>`)}${l}
  </div>
</section>`}function ke({site:t,services:n,t:a,L:s,channels:r,gform:l,url:i}){var d;let o=a.inquiry,p=(d=t.contact)!=null?d:{},c=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",m=r.map((h,f)=>{var b;return`<button type="button" class="btn ${f===0?"btn--primary":"btn--line"}" data-channel="${e(h)}" data-href="${e(O(h,p,""))}">${v(h,18)} ${e((b=a.via[h])!=null?b:h)}</button>`}).join("");return`<section class="part part--soft" id="inquiry" data-side="inquiry" aria-labelledby="inq-title">
  ${D(t,i,"inquiry",o.heading)}
  <div class="part-in">
    <p class="kicker">${e(o.kicker)}</p>
    <h2 id="inq-title" class="h2">${e(o.heading)}</h2>
    <p class="muted">${e(o.text)}</p>
    <ul class="book-list">${o.points.map(h=>`<li>${v("check",16)} ${e(h)}</li>`).join("")}</ul>
    <form class="form" data-book novalidate${c} data-order-text="${e(o.message)}">
      <div class="book-fields">
        <div class="row2">
          <label class="field"><span>${e(o.names)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(o.date)}</span><input name="day" type="date" data-day></label>
        </div>
        <div class="row2">
          <label class="field"><span>${e(o.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
          <label class="field"><span>${e(o.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${e(o.venue)}</span><input name="venue" maxlength="120" placeholder="${e(o.venueHint)}"></label>
          <label class="field"><span>${e(o.guests)}</span><input name="guests" type="number" inputmode="numeric" min="1" max="40"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${e(o.budget)}</span><input name="budget" inputmode="numeric" maxlength="20"></label>
          <label class="field"><span>${e(o.where)}</span><select name="where">${o.wheres.map(h=>`<option>${e(h)}</option>`).join("")}</select></label>
        </div>
        <label class="field"><span>${e(o.collection)}</span><select name="product">
          <option value="${e(o.notSure)}">${e(o.notSure)}</option>
          ${n.map(h=>`<option>${e(s(h.name))}</option>`).join("")}
        </select></label>
        <label class="field"><span>${e(o.note)}</span><textarea name="note" rows="4" maxlength="800" placeholder="${e(o.noteHint)}"></textarea></label>
        <label class="field"><span>${e(o.how)}</span><select name="how">${o.hows.map(h=>`<option>${e(h)}</option>`).join("")}</select></label>
        <input type="hidden" name="estimate">
        <p class="est-chip" data-est-chip hidden></p>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(o.required)}</p>
        <button class="btn btn--primary btn--lg" type="submit" data-submit data-sending="${e(o.sending)}">${e(o.submit)}</button>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${e(l?o.done:o.stepTitle)}</p>
        <p>${e(l?o.doneText:o.stepText)}</p>
        ${l?"":`<div class="buy">${m}</div><button type="button" class="link" data-edit>${e(o.edit)}</button>`}
        <p class="form-msg" data-msg hidden></p>
      </div>
    </form>
  </div>
</section>`}function xe({site:t,t:n,L:a}){var r;let s=((r=t.faq)!=null?r:[]).filter(l=>a(l==null?void 0:l.q));return s.length?`<section class="part" aria-labelledby="faq-title">
  <div class="part-in">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div class="qa">${s.map((l,i)=>`<details${i===0?" open":""}><summary>${e(a(l.q))}</summary><p>${e(a(l.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Me({site:t,t:n,L:a,market:s}){var i,o;let r=(i=t.contact)!=null?i:{},l=Object.entries((o=t.social)!=null?o:{}).filter(([,p])=>p);return`<footer class="footer part-in">
  <p class="foot-name">${e(t.name)}</p>
  <p class="muted">${e(a(t.place))}</p>
  <ul class="foot-links">
    ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
    ${r.phone?`<li><a href="tel:${N(r.phone)}">${e(r.phone)}</a></li>`:""}
    ${a(r.address)?`<li>${e(a(r.address))}</li>`:""}
    ${l.map(([p,c])=>`<li><a href="${e(c)}" target="_blank" rel="noopener">${e(p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}
  </ul>
  <div class="foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${Y(t,n,s.lang)}</div>
</footer>`}function we({site:t,market:n,L:a,abs:s,url:r,services:l}){var p;let i=(p=t.contact)!=null?p:{},o=c=>({"@type":"Offer",name:a(c.name),price:c.variants[0].price,priceCurrency:n.currency,itemOffered:{"@type":"Service",name:a(c.name),description:a(c.description)||a(c.name)}});return{"@context":"https://schema.org","@type":"ProfessionalService",additionalType:"https://en.wikipedia.org/wiki/Interior_design",name:t.name,url:s(`${n.id}/`),description:a(t.intro),image:new URL(E(t,r),s("")).href,telephone:i.phone,email:i.email,address:a(i.address)?{"@type":"PostalAddress",streetAddress:a(i.address)}:void 0,areaServed:a(t.areas)||void 0,currenciesAccepted:n.currency,hasOfferCatalog:{"@type":"OfferCatalog",name:t.name,itemListElement:l.map(o)}}}export{Ae as renderSite,Oe as roomPlan};
