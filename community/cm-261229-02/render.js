var Se={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>Se[a]);function G(t,a,n="vi"){var r,o,l;return t==null?"":typeof t!="object"?String(t):(l=(o=(r=t[a])!=null?r:t[n])!=null?o:Object.values(t)[0])!=null?l:""}var Ne={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},C=t=>{var a;return(a=Ne[t])!=null?a:"en-US"};function ze(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function de(t,a){var r,o;if(a.default)return t.basePrice;let n=(o=(r=t.prices)==null?void 0:r[a.id])!=null?o:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ze(t.basePrice*a.rate,a.rounding)}function he(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var E=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,T=(t,a)=>{let n=E(a);return n==null?a:t(n)},P=(t="")=>String(t).replace(/\D/g,"");function A(t,a,n=""){switch(t){case"phone":return`tel:${P(a.phone)}`;case"zalo":return`https://zalo.me/${P(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${P(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var I=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,Pe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ue(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[o,l]of a.searchParams){if(!/^entry\.\d+$/.test(o))continue;let s=l.trim().replace(/^\{|\}$/g,"").toLowerCase();Pe.includes(s)&&(r[s]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var Te={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},h=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=Te[t])!=null?r:""}</svg>`},L=[1,2,3,4,5,6,0];function H(t,a){let n=t.map(o=>L.indexOf(o)).sort((o,l)=>o-l);return n.every((o,l)=>l===0||o===n[l-1]+1)&&n.length>2?`${a[L[n[0]]]} \u2013 ${a[L[n.at(-1)]]}`:n.map(o=>a[L[o]]).join(", ")}function ge(t){var n,r;return(r=(n=new Intl.NumberFormat(C(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var fe=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ve=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,be=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},me={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ce=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,je=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&Ce.test(n.hostname)?n.href:""}catch{return""}},ye=(t,a,n,r="btn btn--line")=>{var s;let o=je(t);if(!o)return"";let l=typeof a.reviews=="object"&&((s=a.reviews)==null?void 0:s.google)||me[n]||me.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${h("star",16)} ${e(l)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},$e={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ke=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function xe(t,a){var l,s,i;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((l=t==null?void 0:t.date)!=null?l:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((i=$e[a])!=null?i:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(o)}</time>`}function qe(t,a){var s,i;let n=t.filter(p=>p.rating>=1&&p.rating<=5);if(n.length<2)return"";let r=n.reduce((p,d)=>p+Number(d.rating),0)/n.length,o=(s=V[a])!=null?s:V.en,l=new Intl.NumberFormat((i=$e[a])!=null?i:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${h("star",18)}</span><strong>${l}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(t.length)))}</span></p>`}function Me(t,a,n,r){var s;if(!t.length)return"";let o=(s=V[a])!=null?s:V.en,l=i=>`<button type="button" class="rv-btn" data-rv-${i} aria-label="${e(i==="prev"?o.prev:o.next)}">${h("arrow",18,i==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${qe(t,a)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${l("prev")}${l("next")}</div>
    </div>${Re}`}var Re=`<style>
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
upd()}})()<\/script>`;var we=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function De({site:t,markets:a,url:n,abs:r}){var s;let o=(s=a.find(i=>i.default))!=null?s:a[0],l=a.map(i=>({id:i.id,lang:i.lang,country:i.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${a.map(i=>`<link rel="alternate" hreflang="${e(i.lang)}-${e(i.country)}" href="${r(`${i.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(l)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(i=>`<a href="${n(`${i.id}/`)}">${e(i.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ee="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Inter:wght@400;500;600;700&display=swap",Ae=(t,a)=>{var n;return String((n=a(t))!=null?n:"").split(`
`).map(r=>r.trim()).filter(Boolean)},Le={walk:"bag",drive:"car",delivery:"truck"},O=t=>{let[a,n]=String(t).split(":").map(Number);return a*60+(n||0)},Ve=(t,a)=>{let n=new Date(`${t}T00:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)},Be=t=>new Date(`${t}T00:00:00Z`).getUTCDay();function ut(t,a,n,r={}){let o=Math.max(1,Math.floor(Number(t)||1)),l=Math.max(0,Number(a)||0),s=n==="week"?l*52/12:n==="year"?l/12:l,i=(Number(r.base)||0)+(Number(r.perPerson)||0)*(o-1);return{size:o,monthly:Math.round(s*100)/100,limit:i,ok:i>0?s<=i:!0}}function mt(t,a,n,r=6,o=21){var s;let l=[];for(let i=0;i<o&&l.length<r;i++){let p=Ve(a,i);((s=t.days)!=null?s:[]).map(Number).includes(Be(p))&&(i===0&&n>=O(t.to)||l.push({date:p,from:t.from,to:t.to,live:i===0&&n>=O(t.from)}))}return l}function gt(t,a,n,r){let o=Math.max(5,Number(t.slotMin)||15),l=[];for(let s=O(t.from);s+o<=O(t.to);s+=o)a===n&&s<=r||l.push(`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`);return l}function ft(t,a={},n=!1){let r=Math.max(0,Number(t)||0),o=Math.floor(r*(Number(a.mealsPerDollar)||0)),l=Number(a.familyWeek)>0?Math.floor(r/Number(a.familyWeek)):0;return{meals:o,weeks:l,yearMeals:n?o*12:o}}function vt({site:t,catalog:a,i18n:n,template:r,basePath:o="/",siteUrl:l=t.domain}){let s=he(o),i=f=>new URL(s(f),l).href,p=a.markets,d=ue(t.bookingForm),c=d&&!d.error?d:null,b=p.map(f=>{var U,W,_,K,J,Z,Y,Q,X,ee,te,ae,ne,oe,re;let u=f.lang,$=(W=(U=n[u])!=null?U:n.en)!=null?W:n.vi,x=(K=(_=t.branches)==null?void 0:_[f.id])!=null?K:{},y={...t,contact:{...(J=t.contact)!=null?J:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(g=>x[g]).map(g=>[g,x[g]]))},hours:(Z=x.hours)!=null?Z:t.hours,timezone:(Y=x.timezone)!=null?Y:t.timezone,heroKicker:(Q=x.kicker)!=null?Q:t.heroKicker,places:(X=x.places)!=null?X:t.places,license:(ee=x.license)!=null?ee:t.license},D=g=>G(g,u,"en"),w=C(u),M=g=>{var N;return Number(g)&&(N=de({basePrice:Number(g)},f))!=null?N:0},v=g=>new Intl.NumberFormat(w,{style:"currency",currency:f.currency,maximumFractionDigits:Number.isInteger(g)?0:2}).format(g),k=((te=a.products)!=null?te:[]).filter(g=>(g==null?void 0:g.id)&&D(g.name)).map(g=>{var N,ie,se,le,ce,pe;return{...g,placeName:(se=D((ie=(N=y.places)==null?void 0:N[g.place])==null?void 0:ie.name))!=null?se:"",placeAddr:(pe=D((ce=(le=y.places)==null?void 0:le[g.place])==null?void 0:ce.address))!=null?pe:""}}),z=((ae=a.categories)!=null?ae:[]).filter(g=>k.some(N=>N.category===g.id)),S=y.eligibility?{base:M(y.eligibility.base),perPerson:M(y.eligibility.perPerson)}:null,j=y.give?{...y.give,amounts:((ne=y.give.amounts)!=null?ne:[]).map(M).filter(Boolean),familyWeek:M(y.give.familyWeek),mealsPerDollar:(Number(y.give.mealsPerDollar)||0)/((M(100)||100)/100)}:null,q=(re=(oe=y.bookingChannels)==null?void 0:oe[f.id])!=null?re:["phone"],R={site:y,catalog:a,market:f,markets:p,lang:u,t:$,L:D,url:s,abs:i,locale:w,money:v,programs:k,cats:z,elig:S,give:j,channels:q,template:r,gform:c,conv:M,fmtDay:g=>new Intl.DateTimeFormat(w,{weekday:"long",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,3+g))),fmtTime:g=>new Intl.DateTimeFormat(w,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,1,...String(g).split(":").map(Number))))};return{path:`${f.id}/index.html`,html:Oe(R)}});return b.push({path:"index.html",html:De({site:t,markets:p,url:s,abs:i})}),b}function Oe(t){var w,M,v,k,z,S,j,q,F;let{site:a,market:n,markets:r,lang:o,t:l,L:s,url:i,abs:p,locale:d,programs:c}=t,b=`${a.name} \xB7 ${s(a.tagline)}`,f=(w=a.theme)!=null?w:{},u=["primary","ink","bg","surface","soft","accent"].filter(m=>f[m]).map(m=>`--${m}:${f[m]}`).join(";"),$=(M=r.find(m=>m.default))!=null?M:r[0],x=r.map(m=>({id:m.id,lang:m.lang,country:m.country,currency:m.currency,href:i(`${m.id}/`)})),y=(v=a.contact)!=null?v:{},D=c.map(m=>{var R;return{id:m.id,days:((R=m.days)!=null?R:[]).map(Number),from:m.from,to:m.to,slotMin:m.slotMin,appt:!!m.appt,open:!!m.open,name:s(m.name)}});return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(b)}</title>
<meta name="description" content="${e(s(a.intro))}">
<link rel="canonical" href="${p(`${n.id}/`)}">
${r.map(m=>`<link rel="alternate" hreflang="${e(m.lang)}-${e(m.country)}" href="${p(`${m.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${$.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(b)}">
<meta property="og:description" content="${e(s(a.intro))}">
<meta property="og:url" content="${p(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(p(E(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((k=f.primary)!=null?k:"#2D5A3D")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ee}">
<link rel="stylesheet" href="${i("assets/style.css")}">
<style>:root{${u}}</style>
${I(Xe(t))}${((z=a.faq)!=null?z:[]).length?I(et(t)):""}
<script src="${i("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(x))}' data-wa="${e(P((S=y.whatsapp)!=null?S:""))}" data-email="${e((j=y.email)!=null?j:"")}" data-copied="${e(l.copied)}" data-tz="${e((q=a.timezone)!=null?q:"America/New_York")}"
  data-locale="${e(d)}" data-programs='${e(JSON.stringify(D))}' data-store="${e(`kp-fb-${String((F=a.name)!=null?F:"").toLowerCase().replace(/[^a-z0-9]+/g,"-")}`)}">
<a class="skip" href="#main">${e(l.skip)}</a>
${ve(l)}
${Fe(t)}
<main id="main">
${[Ge,Ie,He,Ue,We,_e,Ke,Je,Ze,Ye].map(m=>m(t)).join(`
`)}
</main>
${Qe(t)}
<a class="fab" href="#get">${h("bag",20)} <span>${e(l.nav.cta)}</span></a>
</body>
</html>
`}function Fe({site:t,market:a,markets:n,t:r,url:o}){let l=[["#programs",r.nav.programs],["#give",r.nav.give],["#volunteer",r.nav.volunteer],["#contact",r.nav.contact]];return`<header class="header">
  <div class="pill">
    <a class="brand" href="${o(`${a.id}/`)}">
      ${t.logo?`<img src="${e(T(o,t.logo))}" alt="" width="32" height="32">`:`<span class="brand-mark" aria-hidden="true">${h("bowl",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${l.map(([s,i])=>`<a href="${s}">${e(i)}</a>`).join("")}</nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(r.market.label)}">${h("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(ge(a))}</span></span></summary>
      <ul>${n.map(s=>`<li><a href="${o(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===a.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(r.nav.openMenu)}">${h("menu",20)}</summary>
      <nav aria-label="Menu">${[...l,["#get",r.nav.cta]].map(([s,i])=>`<a href="${s}">${e(i)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#get">${e(r.nav.cta)}</a>
  </div>
</header>`}function Ge({site:t,t:a,L:n,url:r}){var l,s;let o=((l=t.trust)!=null?l:[]).filter(i=>n(i==null?void 0:i.text));return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${n(t.heroKicker)?`<p class="kicker">${e(n(t.heroKicker))}</p>`:""}
      <h1>${e(n(t.tagline))}</h1>
      ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
      <div class="hero-btns">
        <a class="btn btn--accent btn--xl" href="#get">${h("bag",22)} ${e(a.hero.cta)} ${h("arrow",20)}</a>
        <a class="btn btn--line btn--lg" href="#give">${h("heart",18)} ${e(a.hero.give)}</a>
      </div>
      <p class="next-slot" data-next data-l='${e(JSON.stringify({now:a.hero.now,today:a.hero.today,tomorrow:a.hero.tomorrow,on:a.hero.on,none:a.hero.none}))}' hidden>${h("clock",16)} <span data-next-text></span></p>
      ${o.length?`<ul class="trust">${o.map(i=>{var p;return`<li>${h((p=i.icon)!=null?p:"check",18)} ${e(n(i.text))}</li>`}).join("")}</ul>`:""}
    </div>
    <figure class="hero-fig">
      <img src="${e(T(r,t.heroImage||"photos/hero.webp"))}" alt="" width="616" height="720" fetchpriority="high">
      ${n(t.heroBadge)?`<p class="stamp" aria-hidden="true"><b>${e(n(t.heroBadge))}</b><span>${e((s=n(t.heroBadgeSub))!=null?s:"")}</span></p>`:""}
    </figure>
  </div>
</section>`}function Ie({t,L:a,url:n,programs:r,cats:o,fmtDay:l,fmtTime:s}){if(!r.length)return"";let i=t.programs,p=d=>d.length===7?t.visit.everyDay:d.length>2?H(d,t.days):d.map(l).join(", ");return`<section class="section section--soft" id="programs" aria-labelledby="pg-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(i.kicker)}</p><h2 id="pg-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
    ${o.length>1?`<div class="chips" role="group" aria-label="${e(i.type)}" data-cats><button type="button" class="chip" aria-pressed="true" data-cat="">${e(i.all)}</button>${o.map(d=>`<button type="button" class="chip" aria-pressed="false" data-cat="${e(d.id)}">${e(a(d.name))}</button>`).join("")}</div>`:""}
    <ul class="progs">${r.map(d=>{var c,b,f;return`<li class="prog" data-prog="${e(d.id)}" data-cat="${e(d.category)}">
      ${d.image?`<img src="${e(T(n,d.image))}" alt="" width="640" height="480" loading="lazy">`:""}
      <div class="prog-body">
        <p class="prog-tags"><span class="tag">${h((c=Le[d.mode])!=null?c:"bag",14)} ${e((b=i.mode[d.mode])!=null?b:d.mode)}</span>${d.appt?`<span class="tag tag--appt">${h("calendar",14)} ${e(i.appt)}</span>`:`<span class="tag tag--walk">${e(i.noAppt)}</span>`}${d.open?`<span class="tag tag--open">${e(i.open)}</span>`:""}</p>
        <h3>${e(a(d.name))}</h3>
        ${a(d.description)?`<p class="muted">${e(a(d.description))}</p>`:""}
        <ul class="when">
          <li>${h("calendar",16)} ${e(p(((f=d.days)!=null?f:[]).map(Number)))}</li>
          <li>${h("clock",16)} ${e(s(d.from))} \u2013 ${e(s(d.to))}</li>
          ${d.placeName?`<li>${h("pin",16)} ${e(d.placeName)}${d.placeAddr?`<small>${e(d.placeAddr)}</small>`:""}</li>`:""}
        </ul>
        <p class="prog-next" data-prog-next hidden></p>
        <a class="btn btn--primary btn--sm" href="#get" data-pick="${e(d.id)}">${e(d.appt?i.book:i.plan)}</a>
      </div>
    </li>`}).join("")}</ul>
  </div>
</section>`}var B=(t,a,n,r,o)=>`<div class="field"><span id="${t}-l">${e(a)}</span><div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212">${h("minus",16)}</button><input name="${t}" type="number" min="${r}" max="${o}" value="${n}" inputmode="numeric" aria-labelledby="${t}-l"><button type="button" data-d="1" aria-label="+">${h("plus",16)}</button></div></div>`;function He(t){var y,D,w,M;let{site:a,t:n,L:r,programs:o,elig:l,money:s,channels:i,gform:p,market:d}=t;if(!o.length)return"";let c=n.get,b=(y=a.contact)!=null?y:{},f=p?` data-gform="${e(p.action)}" data-gmap='${e(JSON.stringify(p.fields))}'`:"",u=n.orderText.replace(/\{\w+\}/g,"\u2026"),$=v=>i.map((k,z)=>{var S;return`<button type="submit" class="btn ${v!=null?v:z?"btn--line":"btn--accent"}" data-channel="${e(k)}" data-href="${e(A(k,b,u))}">${h(k,18)} ${e(k==="phone"?c.call:c.send.replace("{channel}",(S=n.via[k])!=null?S:k))}</button>`}).join(""),x=((D=a.diets)!=null?D:[]).filter(v=>(v==null?void 0:v.id)&&r(v.name));return`<section class="section" id="get" aria-labelledby="get-title">
  <div class="wrap get">
    <div class="get-copy">
      <p class="kicker">${e(c.kicker)}</p>
      <h2 id="get-title" class="h2">${e(c.title)}</h2>
      <p class="lead">${e(c.text)}</p>
      ${l?`<form class="elig" data-elig data-rule='${e(JSON.stringify(l))}' data-currency="${e(d.currency)}" onsubmit="return false">
        <h3>${h("check",18)} ${e(c.eligTitle)}</h3>
        <div class="row2">
          ${B("size",c.size,3,1,15)}
          <label class="field"><span>${e(c.income)}</span><input name="income" type="number" min="0" step="1" inputmode="numeric" placeholder="0"></label>
        </div>
        <div class="opts" role="radiogroup" aria-label="${e(c.period)}">${["week","month","year"].map((v,k)=>`<label class="opt"><input type="radio" name="period" value="${v}"${k===1?" checked":""}><span>${e(c.per[v])}</span></label>`).join("")}</div>
        <p class="elig-out" data-elig-out data-ok="${e(c.ok)}" data-no="${e(c.no)}" data-limit="${e(c.limit)}" aria-live="polite"></p>
        ${r((w=a.eligibility)==null?void 0:w.note)?`<p class="hint">${e(r(a.eligibility.note))}</p>`:""}
      </form>`:""}
      ${r((M=a.eligibility)==null?void 0:M.proof)?`<p class="proof">${h("doc",18)} <span><b>${e(c.first)}</b> ${e(r(a.eligibility.proof))}</span></p>`:""}
    </div>
    <form class="form" data-book novalidate${f} data-text="${e(n.orderText)}" data-market="${e(`${d.id.toUpperCase()}`)}" data-noslot="${e(c.noSlot)}" data-walkin="${e(c.walkin)}">
      <div class="order-fields">
        <label class="field"><span>${e(c.program)} *</span><select name="product" data-prog-sel required>${o.map(v=>`<option value="${e(v.id)}">${e(r(v.name))}</option>`).join("")}</select></label>
        <div class="row2">
          <label class="field"><span>${e(c.date)} *</span><select name="date" data-date-sel required></select></label>
          <label class="field"><span>${e(c.time)}</span><select name="time" data-time-sel></select></label>
        </div>
        <p class="hint" data-walk-note hidden>${e(c.walkNote)}</p>
        <div class="row3">
          ${B("adults",c.adults,1,1,10)}
          ${B("kids",c.kids,0,0,10)}
          ${B("seniors",c.seniors,0,0,10)}
        </div>
        ${x.length?`<fieldset class="field"><legend>${e(c.diets)}</legend><div class="opts">${x.map(v=>`<label class="opt"><input type="checkbox" name="diet" value="${e(r(v.name))}"><span>${e(r(v.name))}</span></label>`).join("")}</div></fieldset>`:""}
        <label class="check"><input type="checkbox" name="firstVisit" value="1" data-first> <span>${e(c.firstVisit)}</span></label>
        <label class="field"><span>${e(c.proxy)}</span><input name="proxy" maxlength="80" placeholder="${e(c.proxyHint)}"></label>
        <div class="row2">
          <label class="field"><span>${e(c.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(c.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(c.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(c.note)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(c.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="sum-line" data-sum data-tpl="${e(c.sum)}"></p>
        <p class="form-err" data-err hidden>${e(c.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${h("bag",18)} ${e(c.submit)}</button>
        <p class="hint center">${e(c.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${h(p?"check":"arrow",22)} ${e(p?c.done:c.stepTitle)}</p>
        <p>${e(p?c.doneText:c.stepText)}</p>
        <div class="buy">${$(p?"btn--line":void 0)}</div>
        ${p?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Ue({site:t,t:a,L:n,give:r,money:o,market:l,url:s}){var b,f,u;if(!r||!r.amounts.length)return"";let i=a.give,p=(b=t.contact)!=null?b:{},d=(f=r.amounts[1])!=null?f:r.amounts[0],c=r.url||(p.email?`mailto:${p.email}`:"#contact");return`<section class="section section--ink" id="give" aria-labelledby="gv-title">
  <div class="wrap give">
    <div>
      <p class="kicker">${e(i.kicker)}</p>
      <h2 id="gv-title" class="h2">${e(i.title)}</h2>
      <p class="lead">${e(i.text)}</p>
      <img class="give-img" src="${e(T(s,"photos/give.webp"))}" alt="" width="640" height="420" loading="lazy">
    </div>
    <form class="give-box" data-give data-meals="${e(r.mealsPerDollar)}" data-week="${e(r.familyWeek)}" data-currency="${e(l.currency)}" data-locale="${e(C(l.lang))}" onsubmit="return false">
      <div class="opts opts--big" role="radiogroup" aria-label="${e(i.amount)}">${r.amounts.map($=>`<label class="opt"><input type="radio" name="amt" value="${$}"${$===d?" checked":""}><span>${e(o($))}</span></label>`).join("")}</div>
      <label class="field"><span>${e(i.other)}</span><input name="other" type="number" min="1" step="1" inputmode="numeric" placeholder="${e(String(d))}"></label>
      <div class="opts" role="radiogroup" aria-label="${e(i.freq)}"><label class="opt"><input type="radio" name="freq" value="once" checked><span>${e(i.once)}</span></label><label class="opt"><input type="radio" name="freq" value="monthly"><span>${e(i.monthly)}</span></label></div>
      <p class="impact" data-impact data-tpl="${e(i.impact)}" data-tpl-m="${e(i.impactM)}" data-week-tpl="${e(i.weeks)}" aria-live="polite"></p>
      <a class="btn btn--accent btn--lg btn--full" href="${e(c)}" data-give-go${r.url?' target="_blank" rel="noopener"':""}>${h("heart",18)} <span data-give-label data-tpl="${e(i.go)}" data-mo="${e(i.mo)}">${e(i.go.replace("{a}",o(d)))}</span></a>
      ${n((u=t.give)==null?void 0:u.note)?`<p class="hint">${e(n(t.give.note))}</p>`:""}
    </form>
  </div>
</section>`}function We({site:t,t:a,L:n}){let r=Ae(t.needs,n);if(!r.length)return"";let o=a.needs;return`<section class="section" id="needs" aria-labelledby="nd-title">
  <div class="wrap needs">
    <div class="sec-head sec-head--left"><p class="kicker">${e(o.kicker)}</p><h2 id="nd-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p>
      ${n(t.dropoff)?`<p class="proof">${h("pin",18)} <span>${e(n(t.dropoff))}</span></p>`:""}</div>
    <div>
      <ul class="checklist" data-needs>${r.map((l,s)=>`<li><label><input type="checkbox" data-i="${s}"> <span>${e(l)}</span></label></li>`).join("")}</ul>
      <p class="pack-meta"><span data-needs-count data-tpl="${e(o.count)}">${e(o.count.replace("{a}",0).replace("{b}",r.length))}</span>
        <button type="button" class="link" data-print>${h("printer",16)} ${e(o.print)}</button></p>
    </div>
  </div>
</section>`}function _e({site:t,t:a,L:n,url:r,channels:o,fmtDay:l,fmtTime:s}){var b,f;let i=((b=t.shifts)!=null?b:[]).filter(u=>(u==null?void 0:u.id)&&n(u.name));if(!i.length)return"";let p=a.vol,d=(f=t.contact)!=null?f:{},c=o.includes("email")?"email":o[0];return`<section class="section section--soft" id="volunteer" aria-labelledby="vl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(p.kicker)}</p><h2 id="vl-title" class="h2">${e(p.title)}</h2><p class="lead">${e(p.text)}</p></div>
    <div class="vol">
      <img src="${e(T(r,"photos/volunteer.webp"))}" alt="" width="640" height="800" loading="lazy">
      <ul class="shifts" data-shifts data-tpl="${e(p.next)}" data-msg="${e(p.msg)}" data-ch="${e(c)}" data-href="${e(A(c,d,""))}">${i.map(u=>{let $=Math.max(0,(Number(u.spots)||0)-(Number(u.taken)||0));return`<li class="shift${$?"":" is-full"}" data-shift="${e(u.id)}" data-day="${e(u.day)}" data-name="${e(n(u.name))}" data-time="${e(`${s(u.from)}\u2013${s(u.to)}`)}">
        <div><b>${e(n(u.name))}</b><span>${e(l(Number(u.day)))} \xB7 ${e(s(u.from))} \u2013 ${e(s(u.to))}</span><small data-shift-next></small></div>
        <p class="spots${$<=2?" is-low":""}">${e($?p.left.replace("{n}",$):p.full)}${u.minAge?`<small>${e(p.age.replace("{n}",u.minAge))}</small>`:""}</p>
        ${$?`<button type="button" class="btn btn--primary btn--sm" data-signup>${e(p.signup)}</button>`:""}
      </li>`}).join("")}</ul>
    </div>
    <p class="form-msg center" data-vol-msg role="status" hidden></p>
  </div>
</section>`}function Ke({site:t,L:a}){var r;let n=((r=t.stats)!=null?r:[]).filter(o=>a(o==null?void 0:o.value));return n.length?`<section class="stats-band" aria-label="Impact"><ul class="wrap stats">${n.map(o=>`<li><b>${e(a(o.value))}</b><span>${e(a(o.label))}</span></li>`).join("")}</ul></section>`:""}function Je({site:t,t:a,L:n,lang:r}){let o=ye(t,a,r,"btn btn--line"),l=ke(t);return t.showReviews===!1||!l.length&&!o?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${Me(l,r,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(i,p)=>`<span class="${p<s.rating?"on":""}">${h("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(s.text))}</blockquote>
      <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${xe(s,r)}</figcaption>
    </figure>`)}${o}
  </div>
</section>`}function Ze({site:t,t:a,L:n}){var o;let r=((o=t.faq)!=null?o:[]).filter(l=>n(l==null?void 0:l.q));return r.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${r.map((l,s)=>`<details${s===0?" open":""}><summary>${e(n(l.q))}</summary><p>${e(n(l.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ye({site:t,t:a,L:n,channels:r}){var i,p,d;let o=(i=t.contact)!=null?i:{},l=encodeURIComponent((p=o.mapQuery)!=null?p:n(o.address)),s=c=>c.length===7?a.visit.everyDay:H(c,a.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(a.visit.title)}</h2>
      ${n(o.address)?`<p class="addr">${h("pin",18)} ${e(n(o.address))}</p>`:""}
      ${be(t,a)}
      ${((d=t.hours)!=null?d:[]).length?`<p class="sub">${e(a.visit.office)}</p><table class="hours"><tbody>${t.hours.map(c=>`<tr><th scope="row">${e(s(c.days))}</th><td>${e(c.open)} \u2013 ${e(c.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#get">${e(a.nav.cta)}</a>
        ${r.map(c=>{var b;return`<a class="btn btn--line" href="${e(A(c,o))}" ${fe(c)}>${h(c,18)} ${e((b=a.via[c])!=null?b:c)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${l}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Qe({site:t,t:a,L:n,market:r}){var s,i;let o=(s=t.contact)!=null?s:{},l=Object.entries((i=t.social)!=null?i:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p>${n(t.license)?`<p class="muted small">${e(n(t.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${o.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${P(o.phone)}">${e(o.phone)}</a></li>`:""}
      ${o.email?`<li><a href="mailto:${e(o.email)}">${e(o.email)}</a></li>`:""}
      ${n(o.address)?`<li>${e(n(o.address))}</li>`:""}</ul></div>
    ${l.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${l.map(([p,d])=>`<li><a href="${e(d)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${we(t,a,r.lang)}</div>
</footer>`}function Xe({site:t,market:a,L:n,abs:r,programs:o}){var s;let l=(s=t.contact)!=null?s:{};return{"@context":"https://schema.org","@type":"NGO",name:t.name,url:r(`${a.id}/`),description:n(t.intro),image:r(E(t.heroImage||"photos/hero.webp")),telephone:l.phone,email:l.email,address:{"@type":"PostalAddress",streetAddress:n(l.address)},makesOffer:o.map(i=>({"@type":"Offer",price:0,priceCurrency:a.currency,itemOffered:{"@type":"Service",name:n(i.name),description:n(i.description)}}))}}var et=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{ut as eligible,ft as giftImpact,vt as renderSite,mt as sessions,gt as slotsFor};
