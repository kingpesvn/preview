var Ne={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>Ne[a]);function I(t,a,n="vi"){var r,o,c;return t==null?"":typeof t!="object"?String(t):(c=(o=(r=t[a])!=null?r:t[n])!=null?o:Object.values(t)[0])!=null?c:""}var Pe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},B=t=>{var a;return(a=Pe[t])!=null?a:"en-US"};function ze(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function pe(t,a){var r,o;if(a.default)return t.basePrice;let n=(o=(r=t.prices)==null?void 0:r[a.id])!=null?o:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ze(t.basePrice*a.rate,a.rounding)}function de(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var V=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,P=(t,a)=>{let n=V(a);return n==null?a:t(n)},N=(t="")=>String(t).replace(/\D/g,"");function U(t,a,n=""){switch(t){case"phone":return`tel:${N(a.phone)}`;case"zalo":return`https://zalo.me/${N(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${N(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var W=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,Te=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function he(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[o,c]of a.searchParams){if(!/^entry\.\d+$/.test(o))continue;let s=c.trim().replace(/^\{|\}$/g,"").toLowerCase();Te.includes(s)&&(r[s]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var Ce={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=Ce[t])!=null?r:""}</svg>`},O=[1,2,3,4,5,6,0];function _(t,a){let n=t.map(o=>O.indexOf(o)).sort((o,c)=>o-c);return n.every((o,c)=>c===0||o===n[c-1]+1)&&n.length>2?`${a[O[n[0]]]} \u2013 ${a[O[n.at(-1)]]}`:n.map(o=>a[O[o]]).join(", ")}function me(t){var n,r;return(r=(n=new Intl.NumberFormat(B(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var ge=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',fe=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,be=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},ue={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},je=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,qe=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&je.test(n.hostname)?n.href:""}catch{return""}},ve=(t,a,n,r="btn btn--line")=>{var s;let o=qe(t);if(!o)return"";let c=typeof a.reviews=="object"&&((s=a.reviews)==null?void 0:s.google)||ue[n]||ue.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${f("star",16)} ${e(c)}</a></p>`},F={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ye={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},$e=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ke(t,a){var c,s,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((c=t==null?void 0:t.date)!=null?c:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((l=ye[a])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(o)}</time>`}function Ae(t,a){var s,l;let n=t.filter(p=>p.rating>=1&&p.rating<=5);if(n.length<2)return"";let r=n.reduce((p,i)=>p+Number(i.rating),0)/n.length,o=(s=F[a])!=null?s:F.en,c=new Intl.NumberFormat((l=ye[a])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${c}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(t.length)))}</span></p>`}function xe(t,a,n,r){var s;if(!t.length)return"";let o=(s=F[a])!=null?s:F.en,c=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?o.prev:o.next)}">${f("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ae(t,a)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${c("prev")}${c("next")}</div>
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
upd()}})()<\/script>`;var Me=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function we({site:t,markets:a,url:n,abs:r}){var s;let o=(s=a.find(l=>l.default))!=null?s:a[0],c=a.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${a.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${r(`${l.id}/`)}">`).join(`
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
<body><p>${a.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ee="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap",De=(t,a)=>{var n;return String((n=a(t))!=null?n:"").split(`
`).map(r=>r.trim()).filter(Boolean)},Le=t=>{let[a,n]=String(t).split(":").map(Number);return a*60+(n||0)},Be=(t,a)=>{let n=new Date(`${t}T00:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)},Ve=t=>new Date(`${t}T00:00:00Z`).getUTCDay(),z=t=>Math.round(t*100)/100;function ht(t,a={},n={}){var v;let r=Math.max(0,Math.floor(Number(a.adults)||0)),o=Math.max(0,Math.floor(Number(a.kids)||0)),c=r+o,s=Number(t.maxAnglers)||6,l=a.mode==="shared"&&Number(t.sharedPrice)>0,p=0,i=0,m=0;if(l){let y=Number((v=n.kidsPct)!=null?v:100)/100;p=z(Number(t.sharedPrice)*r+Number(t.sharedPrice)*y*o)}else p=Number(t.basePrice)||0,m=Math.max(0,c-(Number(t.includedAnglers)||s)),i=z(m*(Number(t.extraAngler)||0));let h=z(p+i),b=z(h*(Number(n.taxPct)||0)/100),d=z(h+b),M=Math.round(d*(Number(n.depositPct)||0)/100);return{mode:l?"shared":"private",anglers:c,base:p,extra:i,extraN:m,sub:h,tax:b,total:d,deposit:M,balance:z(d-M),ok:r>=1&&c<=s}}function ut(t,a,n,r=0,o=40,c=30){var l,p;let s=[];for(let i=0;i<c&&s.length<o;i++){let m=Be(a,i);if(((l=t.days)!=null?l:[0,1,2,3,4,5,6]).map(Number).includes(Ve(m)))for(let h of(p=t.departs)!=null?p:[])i*1440+Le(h)-n<r||s.push({date:m,time:h})}return s.slice(0,o)}function mt(t,a){let n=Number(a);return(t!=null?t:[]).filter(r=>{var o;return((o=r.months)!=null?o:[]).map(Number).includes(n)}).map(r=>{var o;return{...r,peak:((o=r.peak)!=null?o:[]).map(Number).includes(n)}}).sort((r,o)=>Number(o.peak)-Number(r.peak))}function gt({site:t,catalog:a,i18n:n,template:r,basePath:o="/",siteUrl:c=t.domain}){let s=de(o),l=b=>new URL(s(b),c).href,p=a.markets,i=he(t.bookingForm),m=i&&!i.error?i:null,h=p.map(b=>{var C,g,j,q,K,J,Z,Y,Q,X,ee,te,ae,ne,oe,re,se,ie,ce;let d=b.lang,M=(g=(C=n[d])!=null?C:n.en)!=null?g:n.vi,v=(q=(j=t.branches)==null?void 0:j[b.id])!=null?q:{},y={...t,contact:{...(K=t.contact)!=null?K:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(u=>v[u]).map(u=>[u,v[u]]))},hours:(J=v.hours)!=null?J:t.hours,timezone:(Z=v.timezone)!=null?Z:t.timezone,heroKicker:(Y=v.kicker)!=null?Y:t.heroKicker,dock:(Q=v.dock)!=null?Q:t.dock,species:(X=v.species)!=null?X:t.species,booking:{...(ee=t.booking)!=null?ee:{},...(te=v.booking)!=null?te:{}},license:(ae=v.license)!=null?ae:t.license},x=u=>I(u,d,"en"),$=B(d),k=u=>{var D;return Number(u)&&(D=pe({basePrice:Number(u)},b))!=null?D:0},w=u=>new Intl.NumberFormat($,{style:"currency",currency:b.currency,maximumFractionDigits:Number.isInteger(u)?0:2}).format(u),S=((oe=(ne=v.products)!=null?ne:a.products)!=null?oe:[]).filter(u=>(u==null?void 0:u.id)&&x(u.name)).map(u=>({...u,basePrice:k(u.basePrice),extraAngler:k(u.extraAngler),sharedPrice:k(u.sharedPrice)})),A=((re=a.categories)!=null?re:[]).filter(u=>S.some(D=>D.category===u.id)),R=((se=y.species)!=null?se:[]).filter(u=>(u==null?void 0:u.id)&&x(u.name)).map(u=>{var D,le;return{id:u.id,name:x(u.name),months:((D=u.months)!=null?D:[]).map(Number),peak:((le=u.peak)!=null?le:[]).map(Number)}}),E=(ce=(ie=y.bookingChannels)==null?void 0:ie[b.id])!=null?ce:["phone"],L={site:y,catalog:a,market:b,markets:p,lang:d,t:M,L:x,url:s,abs:l,locale:$,money:w,trips:S,cats:A,species:R,channels:E,template:r,gform:m,conv:k,fmtTime:u=>new Intl.DateTimeFormat($,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,1,...String(u).split(":").map(Number)))),fmtMonth:(u,D="short")=>new Intl.DateTimeFormat($,{month:D,timeZone:"UTC"}).format(new Date(Date.UTC(2027,u-1,1)))};return{path:`${b.id}/index.html`,html:Oe(L)}});return h.push({path:"index.html",html:we({site:t,markets:p,url:s,abs:l})}),h}function Oe(t){var k,w,T,S,A,R,E,G,H,L,C;let{site:a,market:n,markets:r,lang:o,t:c,L:s,url:l,abs:p,locale:i,trips:m}=t,h=`${a.name} \xB7 ${s(a.tagline)}`,b=(k=a.theme)!=null?k:{},d=["primary","ink","bg","surface","soft","accent"].filter(g=>b[g]).map(g=>`--${g}:${b[g]}`).join(";"),M=(w=r.find(g=>g.default))!=null?w:r[0],v=r.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:l(`${g.id}/`)})),y=(T=a.contact)!=null?T:{},x=m.map(g=>{var j,q;return{id:g.id,name:s(g.name),days:((j=g.days)!=null?j:[0,1,2,3,4,5,6]).map(Number),departs:(q=g.departs)!=null?q:[],hours:g.hours,basePrice:g.basePrice,includedAnglers:g.includedAnglers,maxAnglers:g.maxAnglers,extraAngler:g.extraAngler,sharedPrice:g.sharedPrice}}),$=(S=a.booking)!=null?S:{};return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(h)}</title>
<meta name="description" content="${e(s(a.intro))}">
<link rel="canonical" href="${p(`${n.id}/`)}">
${r.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${p(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${M.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(h)}">
<meta property="og:description" content="${e(s(a.intro))}">
<meta property="og:url" content="${p(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(p(V(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((A=b.primary)!=null?A:"#0E3B5C")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ee}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${d}}</style>
${W(Qe(t))}${((R=a.faq)!=null?R:[]).length?W(Xe(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(v))}' data-wa="${e(N((E=y.whatsapp)!=null?E:""))}" data-email="${e((G=y.email)!=null?G:"")}" data-copied="${e(c.copied)}" data-tz="${e((H=a.timezone)!=null?H:"America/Chicago")}"
  data-locale="${e(i)}" data-currency="${e(n.currency)}" data-trips='${e(JSON.stringify(x))}' data-rule='${e(JSON.stringify({taxPct:Number($.taxPct)||0,depositPct:Number($.depositPct)||0,kidsPct:Number((L=$.kidsPct)!=null?L:100),leadMin:(Number($.leadHours)||0)*60}))}' data-store="${e(`kp-fc-${String((C=a.name)!=null?C:"").toLowerCase().replace(/[^a-z0-9]+/g,"-")}`)}">
<a class="skip" href="#main">${e(c.skip)}</a>
${fe(c)}
${Fe(t)}
<main id="main">
${[Ge,He,Ie,Ue,We,_e,Ke,Je,Ze].map(g=>g(t)).join(`
`)}
</main>
${Ye(t)}
<a class="fab" href="#book">${f("calendar",20)} <span>${e(c.nav.cta)}</span></a>
</body>
</html>
`}function Fe({site:t,market:a,markets:n,t:r,url:o}){let c=[["#trips",r.nav.trips],["#season",r.nav.season],["#crew",r.nav.crew],["#contact",r.nav.contact]];return`<header class="header">
  <div class="pill">
    <a class="brand" href="${o(`${a.id}/`)}">
      ${t.logo?`<img src="${e(P(o,t.logo))}" alt="" width="32" height="32">`:`<span class="brand-mark" aria-hidden="true">${f("anchor",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${c.map(([s,l])=>`<a href="${s}">${e(l)}</a>`).join("")}</nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(r.market.label)}">${f("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(me(a))}</span></span></summary>
      <ul>${n.map(s=>`<li><a href="${o(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===a.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(r.nav.openMenu)}">${f("menu",20)}</summary>
      <nav aria-label="Menu">${[...c,["#book",r.nav.cta]].map(([s,l])=>`<a href="${s}">${e(l)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#book">${e(r.nav.cta)}</a>
  </div>
</header>`}function Ge({site:t,t:a,L:n,url:r,trips:o,money:c}){var p;let s=((p=t.trust)!=null?p:[]).filter(i=>n(i==null?void 0:i.text)),l=Math.min(...o.map(i=>i.sharedPrice>0?i.sharedPrice:i.basePrice).filter(Boolean));return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${n(t.heroKicker)?`<p class="kicker">${e(n(t.heroKicker))}</p>`:""}
      <h1>${e(n(t.tagline))}</h1>
      ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
      <div class="hero-btns">
        <a class="btn btn--accent btn--xl" href="#book">${f("calendar",22)} ${e(a.hero.cta)} ${f("arrow",20)}</a>
        <a class="btn btn--line btn--lg" href="#trips">${e(a.hero.trips)}</a>
      </div>
      <p class="next-slot" data-next data-l='${e(JSON.stringify({today:a.hero.today,tomorrow:a.hero.tomorrow,on:a.hero.on,none:a.hero.none}))}' hidden>${f("clock",16)} <span data-next-text></span></p>
      ${s.length?`<ul class="trust">${s.map(i=>{var m;return`<li>${f((m=i.icon)!=null?m:"check",18)} ${e(n(i.text))}</li>`}).join("")}</ul>`:""}
    </div>
    <figure class="hero-fig">
      <img src="${e(P(r,t.heroImage||"photos/hero.webp"))}" alt="" width="616" height="720" fetchpriority="high">
      ${Number.isFinite(l)?`<p class="stamp" aria-hidden="true"><span>${e(a.hero.from)}</span><b>${e(c(l))}</b></p>`:""}
    </figure>
  </div>
</section>`}function He({t,L:a,url:n,trips:r,cats:o,species:c,money:s,fmtTime:l,site:p}){var b;if(!r.length)return"";let i=t.trips,m=Object.fromEntries(((b=p.species)!=null?b:[]).map(d=>[d.id,a(d.name)])),h=d=>d.length===7?t.visit.everyDay:_(d,t.days);return`<section class="section section--soft" id="trips" aria-labelledby="tp-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(i.kicker)}</p><h2 id="tp-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
    ${o.length>1?`<div class="chips" role="group" aria-label="${e(i.type)}" data-cats><button type="button" class="chip" aria-pressed="true" data-cat="">${e(i.all)}</button>${o.map(d=>`<button type="button" class="chip" aria-pressed="false" data-cat="${e(d.id)}">${e(a(d.name))}</button>`).join("")}</div>`:""}
    <ul class="progs">${r.map(d=>{var M,v,y,x;return`<li class="prog" data-trip="${e(d.id)}" data-cat="${e(d.category)}">
      ${d.image?`<img src="${e(P(n,d.image))}" alt="" width="640" height="480" loading="lazy">`:""}
      <div class="prog-body">
        <p class="prog-tags"><span class="tag">${f("clock",14)} ${e(i.hours.replace("{n}",d.hours))}</span><span class="tag tag--walk">${f("users",14)} ${e(i.max.replace("{n}",d.maxAnglers))}</span>${d.sharedPrice>0?`<span class="tag tag--open">${e(i.sharedTag)}</span>`:""}</p>
        <h3>${e(a(d.name))}</h3>
        ${a(d.description)?`<p class="muted">${e(a(d.description))}</p>`:""}
        <ul class="when">
          <li>${f("calendar",16)} ${e(h(((M=d.days)!=null?M:[0,1,2,3,4,5,6]).map(Number)))}</li>
          <li>${f("clock",16)} ${e(i.departs)} ${e(((v=d.departs)!=null?v:[]).map(l).join(" \xB7 "))}</li>
          ${((y=d.species)!=null?y:[]).length?`<li>${f("fish",16)} ${e(d.species.map($=>m[$]).filter(Boolean).join(", "))}</li>`:""}
        </ul>
        <p class="price-line"><b>${e(s(d.basePrice))}</b> <span>${e(i.private.replace("{n}",(x=d.includedAnglers)!=null?x:d.maxAnglers))}</span>${d.sharedPrice>0?`<br><b>${e(s(d.sharedPrice))}</b> <span>${e(i.perPerson)}</span>`:""}</p>
        <a class="btn btn--primary btn--sm" href="#book" data-pick="${e(d.id)}">${e(i.book)}</a>
      </div>
    </li>`}).join("")}</ul>
  </div>
</section>`}function Ie({site:t,t:a,L:n,species:r,fmtMonth:o}){if(!r.length)return"";let c=a.season;return`<section class="section" id="season" aria-labelledby="ss-title">
  <div class="wrap season">
    <div class="sec-head"><p class="kicker">${e(c.kicker)}</p><h2 id="ss-title" class="h2">${e(c.title)}</h2><p class="lead">${e(c.text)}</p></div>
    <div class="months" role="group" aria-label="${e(c.month)}" data-months>${Array.from({length:12},(s,l)=>`<button type="button" class="chip" aria-pressed="${l===0?"true":"false"}" data-m="${l+1}" title="${e(o(l+1,"long"))}">${e(o(l+1))}</button>`).join("")}</div>
    <div class="season-out" data-season data-species='${e(JSON.stringify(r))}' data-peak="${e(c.peak)}" data-none="${e(c.none)}" data-head="${e(c.head)}" data-names='${e(JSON.stringify(Array.from({length:12},(s,l)=>o(l+1,"long"))))}' aria-live="polite">
      <p class="season-head" data-season-head></p>
      <ul class="fish">${r.map(s=>`<li data-sp="${e(s.id)}"${s.months.includes(1)?"":" hidden"}>${f("fish",18)} <span>${e(s.name)}</span><b class="peak"${s.peak.includes(1)?"":" hidden"}>${e(c.peak)}</b></li>`).join("")}</ul>
    </div>
    ${n(t.seasonNote)?`<p class="hint">${e(n(t.seasonNote))}</p>`:""}
  </div>
</section>`}var Se=(t,a,n,r,o)=>`<div class="field"><span id="${t}-l">${e(a)}</span><div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212">${f("minus",16)}</button><input name="${t}" type="number" min="${r}" max="${o}" value="${n}" inputmode="numeric" aria-labelledby="${t}-l"><button type="button" data-d="1" aria-label="+">${f("plus",16)}</button></div></div>`;function Ue(t){var v,y,x,$;let{site:a,t:n,L:r,trips:o,channels:c,gform:s,market:l,url:p}=t;if(!o.length)return"";let i=n.book,m=(v=a.contact)!=null?v:{},h=(y=a.booking)!=null?y:{},b=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",d=n.orderText.replace(/\{\w+\}/g,"\u2026"),M=k=>c.map((w,T)=>{var S;return`<button type="submit" class="btn ${k!=null?k:T?"btn--line":"btn--accent"}" data-channel="${e(w)}" data-href="${e(U(w,m,d))}">${f(w,18)} ${e(w==="phone"?i.call:i.send.replace("{channel}",(S=n.via[w])!=null?S:w))}</button>`}).join("");return`<section class="section section--ink" id="book" aria-labelledby="bk-title">
  <div class="wrap get">
    <div class="get-copy">
      <p class="kicker">${e(i.kicker)}</p>
      <h2 id="bk-title" class="h2">${e(i.title)}</h2>
      <p class="lead">${e(i.text)}</p>
      <img class="give-img" src="${e(P(p,"photos/book.webp"))}" alt="" width="640" height="420" loading="lazy">
      ${r(a.dock)?`<p class="proof">${f("pin",18)} <span><b>${e(i.dock)}</b> ${e(r(a.dock))}</span></p>`:""}
      ${r(h.note)?`<p class="proof">${f("doc",18)} <span>${e(r(h.note))}</span></p>`:""}
    </div>
    <form class="form" data-book novalidate${b} data-text="${e(n.orderText)}" data-market="${e(l.id.toUpperCase())}" data-noslot="${e(i.noSlot)}">
      <div class="order-fields">
        <label class="field"><span>${e(i.trip)} *</span><select name="product" data-trip-sel required>${o.map(k=>`<option value="${e(k.id)}">${e(r(k.name))}</option>`).join("")}</select></label>
        <div class="opts" role="radiogroup" aria-label="${e(i.mode)}" data-mode><label class="opt"><input type="radio" name="mode" value="private" checked><span>${e(i.private)}</span></label><label class="opt" data-shared-opt><input type="radio" name="mode" value="shared"><span>${e(i.shared)}</span></label></div>
        <p class="hint" data-mode-note data-private="${e(i.privateNote)}" data-shared="${e(i.sharedNote)}" data-noshare="${e(i.noShare)}"></p>
        <div class="row2">
          <label class="field"><span>${e(i.date)} *</span><select name="date" data-date-sel required></select></label>
          <label class="field"><span>${e(i.time)} *</span><select name="time" data-time-sel required></select></label>
        </div>
        <div class="row2">
          ${Se("adults",i.adults,2,1,12)}
          ${Se("kids",i.kids,0,0,12)}
        </div>
        <p class="form-err" data-max-err data-tpl="${e(i.tooMany)}" hidden></p>
        <div class="quote" data-quote aria-live="polite" data-l='${e(JSON.stringify({boat:i.qBoat,people:i.qPeople,extra:i.qExtra,tax:i.qTax,total:i.qTotal,deposit:i.qDeposit,balance:i.qBalance}))}' data-tax="${e((x=h.taxPct)!=null?x:0)}" data-dep="${e(($=h.depositPct)!=null?$:0)}"></div>
        <div class="row2">
          <label class="field"><span>${e(i.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(i.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(i.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(i.note)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(i.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="sum-line" data-sum data-tpl="${e(i.sum)}"></p>
        <p class="form-err" data-err hidden>${e(i.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${f("calendar",18)} ${e(i.submit)}</button>
        <p class="hint center">${e(i.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${f(s?"check":"arrow",22)} ${e(s?i.done:i.stepTitle)}</p>
        <p>${e(s?i.doneText:i.stepText)}</p>
        <div class="buy">${M(s?"btn--line":void 0)}</div>
        ${s?"":`<button type="button" class="link back" data-edit>${e(i.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function We({site:t,t:a,L:n}){let r=De(t.bring,n),o=De(t.policy,n);if(!r.length&&!o.length)return"";let c=a.bring;return`<section class="section" id="bring" aria-labelledby="br-title">
  <div class="wrap needs">
    <div class="sec-head sec-head--left"><p class="kicker">${e(c.kicker)}</p><h2 id="br-title" class="h2">${e(c.title)}</h2><p class="lead">${e(c.text)}</p>
      ${o.length?`<div class="policy"><h3>${f("cloud",18)} ${e(c.policy)}</h3><ul>${o.map(s=>`<li>${e(s)}</li>`).join("")}</ul></div>`:""}</div>
    ${r.length?`<div>
      <ul class="checklist" data-bring>${r.map((s,l)=>`<li><label><input type="checkbox" data-i="${l}"> <span>${e(s)}</span></label></li>`).join("")}</ul>
      <p class="pack-meta"><span data-bring-count data-tpl="${e(c.count)}">${e(c.count.replace("{a}",0).replace("{b}",r.length))}</span>
        <button type="button" class="link" data-print>${f("printer",16)} ${e(c.print)}</button></p>
    </div>`:""}
  </div>
</section>`}function _e({site:t,t:a,L:n,url:r}){var l,p,i,m;let o=((l=t.crew)!=null?l:[]).filter(h=>h==null?void 0:h.name),c=((i=(p=t.boat)==null?void 0:p.facts)!=null?i:[]).filter(h=>n(h==null?void 0:h.label));if(!o.length&&!c.length)return"";let s=a.crew;return`<section class="section section--soft" id="crew" aria-labelledby="cr-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(s.kicker)}</p><h2 id="cr-title" class="h2">${e(s.title)}</h2><p class="lead">${e(s.text)}</p></div>
    <div class="vol">
      <figure class="boat"><img src="${e(P(r,"photos/boat.webp"))}" alt="" width="640" height="800" loading="lazy">${(m=t.boat)!=null&&m.name?`<figcaption>${e(t.boat.name)}</figcaption>`:""}</figure>
      <div>
        ${c.length?`<dl class="facts">${c.map(h=>`<div><dt>${e(n(h.label))}</dt><dd>${e(n(h.value))}</dd></div>`).join("")}</dl>`:""}
        ${o.length?`<ul class="crew">${o.map(h=>{var b;return`<li><span class="crew-ic" aria-hidden="true">${f("anchor",20)}</span><div><b>${e(h.name)}</b><small>${e((b=n(h.role))!=null?b:"")}</small>${n(h.text)?`<p>${e(n(h.text))}</p>`:""}</div></li>`}).join("")}</ul>`:""}
      </div>
    </div>
  </div>
</section>`}function Ke({site:t,t:a,L:n,lang:r}){let o=ve(t,a,r,"btn btn--line"),c=$e(t);return t.showReviews===!1||!c.length&&!o?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${xe(c,r,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(l,p)=>`<span class="${p<s.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(s.text))}</blockquote>
      <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${ke(s,r)}</figcaption>
    </figure>`)}${o}
  </div>
</section>`}function Je({site:t,t:a,L:n}){var o;let r=((o=t.faq)!=null?o:[]).filter(c=>n(c==null?void 0:c.q));return r.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${r.map((c,s)=>`<details${s===0?" open":""}><summary>${e(n(c.q))}</summary><p>${e(n(c.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ze({site:t,t:a,L:n,channels:r}){var l,p,i;let o=(l=t.contact)!=null?l:{},c=encodeURIComponent((p=o.mapQuery)!=null?p:n(o.address)),s=m=>m.length===7?a.visit.everyDay:_(m,a.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(a.visit.title)}</h2>
      ${n(o.address)?`<p class="addr">${f("pin",18)} ${e(n(o.address))}</p>`:""}
      ${be(t,a)}
      ${((i=t.hours)!=null?i:[]).length?`<p class="sub">${e(a.visit.office)}</p><table class="hours"><tbody>${t.hours.map(m=>`<tr><th scope="row">${e(s(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#book">${e(a.nav.cta)}</a>
        ${r.map(m=>{var h;return`<a class="btn btn--line" href="${e(U(m,o))}" ${ge(m)}>${f(m,18)} ${e((h=a.via[m])!=null?h:m)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${c}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ye({site:t,t:a,L:n,market:r}){var s,l;let o=(s=t.contact)!=null?s:{},c=Object.entries((l=t.social)!=null?l:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p>${n(t.license)?`<p class="muted small">${e(n(t.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${o.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${N(o.phone)}">${e(o.phone)}</a></li>`:""}
      ${o.email?`<li><a href="mailto:${e(o.email)}">${e(o.email)}</a></li>`:""}
      ${n(o.address)?`<li>${e(n(o.address))}</li>`:""}</ul></div>
    ${c.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${c.map(([p,i])=>`<li><a href="${e(i)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${Me(t,a,r.lang)}</div>
</footer>`}function Qe({site:t,market:a,L:n,abs:r,trips:o}){var s;let c=(s=t.contact)!=null?s:{};return{"@context":"https://schema.org","@type":"TouristTrip",name:t.name,url:r(`${a.id}/`),description:n(t.intro),image:r(V(t.heroImage||"photos/hero.webp")),provider:{"@type":"LocalBusiness",name:t.name,telephone:c.phone,email:c.email,address:{"@type":"PostalAddress",streetAddress:n(c.address)}},offers:o.map(l=>({"@type":"Offer",name:n(l.name),price:l.basePrice,priceCurrency:a.currency}))}}var Xe=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{mt as biting,ut as departures,gt as renderSite,ht as tripQuote};
