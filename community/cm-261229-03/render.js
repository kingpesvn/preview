var ve={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>ve[n]);function E(t,n,a="vi"){var r,i,o;return t==null?"":typeof t!="object"?String(t):(o=(i=(r=t[n])!=null?r:t[a])!=null?i:Object.values(t)[0])!=null?o:""}var ye={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},P=t=>{var n;return(n=ye[t])!=null?n:"en-US"};function ae(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function ne(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var j=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,C=(t,n)=>{let a=j(n);return a==null?n:t(a)},z=(t="")=>String(t).replace(/\D/g,"");function F(t,n,a=""){switch(t){case"phone":return`tel:${z(n.phone)}`;case"zalo":return`https://zalo.me/${z(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${z(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var L=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,be=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function oe(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let r={};for(let[i,o]of n.searchParams){if(!/^entry\.\d+$/.test(i))continue;let l=o.trim().replace(/^\{|\}$/g,"").toLowerCase();be.includes(l)&&(r[l]=i)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var $e={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,n=20,a="")=>{var r;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(r=$e[t])!=null?r:""}</svg>`},q=[1,2,3,4,5,6,0];function O(t,n){let a=t.map(i=>q.indexOf(i)).sort((i,o)=>i-o);return a.every((i,o)=>o===0||i===a[o-1]+1)&&a.length>2?`${n[q[a[0]]]} \u2013 ${n[q[a.at(-1)]]}`:a.map(i=>n[q[i]]).join(", ")}function re(t){var a,r;return(r=(a=new Intl.NumberFormat(P(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:a.value)!=null?r:t.currency}var se=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ie=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var le=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function ce({site:t,markets:n,url:a,abs:r}){var l;let i=(l=n.find(s=>s.default))!=null?l:n[0],o=n.map(s=>({id:s.id,lang:s.lang,country:s.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${i.id}/`)}">
${n.map(s=>`<link rel="alternate" hreflang="${e(s.lang)}-${e(s.country)}" href="${r(`${s.id}/`)}">`).join(`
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
<body><p>${n.map(s=>`<a href="${a(`${s.id}/`)}">${e(s.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var xe="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap",ke=["notices","amenities","dues","arc","docs"],he=t=>String(t).padStart(2,"0"),Me=(t,n)=>{var a;return String((a=n(t))!=null?a:"").split(`
`).map(r=>r.trim()).filter(Boolean)},pe=t=>{let[n,a]=String(t).split(":").map(Number);return n*60+(a||0)},de=t=>String(t).padStart(2,"0"),ue=(t,n,a)=>`${t}-${de(n)}-${de(a)}`,me=(t,n)=>{let a=new Date(`${t}T00:00:00Z`);return a.setUTCDate(a.getUTCDate()+n),a.toISOString().slice(0,10)},V=t=>Math.round(t*100)/100,T=(t,n)=>{var a,r;return n.default?Number(t)||0:ae((Number(t)||0)*((a=n.rate)!=null?a:1),(r=n.rounding)!=null?r:"1")};function Qe(t,n,a,r={}){let i=n==="year"?12:n==="quarter"?3:1,o=(Number(t)||0)*i,l=n==="year"&&Number(r.annualOff)||0,s=a&&Number(r.autopayOff)||0,c=Math.max(0,V(o*(1-l/100)-s)),h=V(c*(12/i));return{per:i,payment:c,year:h,saved:Math.max(0,V((Number(t)||0)*12-h)),payments:12/i}}function Xe(t,n,a=1,r=0){let[i,o,l]=t.split("-").map(Number),s=n==="year"?[1]:n==="quarter"?[1,4,7,10]:[1,2,3,4,5,6,7,8,9,10,11,12],c=Math.min(28,Math.max(1,Number(a)||1));for(let h=0;h<25;h++){let u=(o-1+h)%12+1,p=i+Math.floor((o-1+h)/12);if(!s.includes(u))continue;let g=ue(p,u,c);if(g>=t||h===0&&l<=c)return{due:g,lateFrom:me(g,(Number(r)||0)+1)}}return null}function et(t,n,a){let[r,i]=t.split("-").map(Number);for(let o=0;o<3;o++){let l=(i-1+o)%12+1,s=r+Math.floor((i-1+o)/12),c=new Date(Date.UTC(s,l-1,1)).getUTCDay(),h=1+(Number(a)-c+7)%7+7*(Math.max(1,Number(n)||1)-1),u=new Date(Date.UTC(s,l,0)).getUTCDate();for(;h>u;)h-=7;let p=ue(s,l,h);if(p>=t)return p}return null}function tt(t,n,a){if(!t)return null;let r=me(t,-(Number(n)||0));return{by:r,late:a?r<a:!1}}function at(t,n,a){var l,s,c;let r=n.slice(5);if((l=t.season)!=null&&l.from&&((s=t.season)!=null&&s.to)&&!(t.season.from<=t.season.to?r>=t.season.from&&r<=t.season.to:r>=t.season.from||r<=t.season.to))return{open:!1,season:!1};let i=new Date(`${n}T00:00:00Z`).getUTCDay(),o=((c=t.days)!=null?c:[0,1,2,3,4,5,6]).map(Number).includes(i);return{open:o&&a>=pe(t.open)&&a<pe(t.close),season:!0,today:o}}function nt({site:t,catalog:n,i18n:a,template:r,basePath:i="/",siteUrl:o=t.domain}){let l=ne(i),s=g=>new URL(l(g),o).href,c=n.markets,h=oe(t.bookingForm),u=h&&!h.error?h:null,p=c.map(g=>{var A,B,G,H,U,I,W,_,K,J,Z,Y,Q,X,ee,te;let b=g.lang,D=(B=(A=a[b])!=null?A:a.en)!=null?B:a.vi,$=(H=(G=t.branches)==null?void 0:G[g.id])!=null?H:{},M={...t,contact:{...(U=t.contact)!=null?U:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(d=>$[d]).map(d=>[d,$[d]]))},hours:(I=$.hours)!=null?I:t.hours,timezone:(W=$.timezone)!=null?W:t.timezone,heroKicker:(_=$.kicker)!=null?_:t.heroKicker,meeting:(K=$.meeting)!=null?K:t.meeting,stats:(J=$.stats)!=null?J:t.stats},k=d=>E(d,b,"en"),w=P(b),S=d=>new Intl.NumberFormat(w,{style:"currency",currency:g.currency,maximumFractionDigits:Number.isInteger(d)?0:2,minimumFractionDigits:Number.isInteger(d)?0:2}).format(d),N=((Z=n.products)!=null?Z:[]).filter(d=>(d==null?void 0:d.id)&&k(d.name)).map(d=>({...d,fee:T(d.basePrice,g),deposit:T(d.deposit,g)})),x=(Y=M.dues)!=null?Y:{},m={types:((Q=x.types)!=null?Q:[]).filter(d=>(d==null?void 0:d.id)&&k(d.name)).map(d=>({id:d.id,name:k(d.name),monthly:T(d.monthly,g)})),annualOff:Number(x.annualOff)||0,autopayOff:T(x.autopayOff,g),dueDay:Number(x.dueDay)||1,graceDays:Number(x.graceDays)||0,lateFee:T(x.lateFee,g),transferFee:T(x.transferFee,g)},y=M.arc?{reviewDays:Number(M.arc.reviewDays)||30,projects:((X=M.arc.projects)!=null?X:[]).filter(d=>(d==null?void 0:d.id)&&k(d.name)).map(d=>({id:d.id,name:k(d.name),docs:Me(d.docs,k),fee:T(d.fee,g)}))}:null,f=(te=(ee=M.bookingChannels)==null?void 0:ee[g.id])!=null?te:["phone","email"],ge={site:M,catalog:n,market:g,markets:c,lang:b,t:D,L:k,url:l,abs:s,locale:w,money:S,amenities:N,dues:m,arc:y,channels:f,template:r,gform:u,fmtTime:d=>new Intl.DateTimeFormat(w,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,1,...String(d).split(":").map(Number)))),fmtDate:(d,fe={day:"numeric",month:"short",year:"numeric"})=>new Intl.DateTimeFormat(w,{...fe,timeZone:"UTC"}).format(new Date(`${d}T00:00:00Z`)),fmtDay:d=>new Intl.DateTimeFormat(w,{weekday:"long",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,3+Number(d))))};return{path:`${g.id}/index.html`,html:we(ge)}});return p.push({path:"index.html",html:ce({site:t,markets:c,url:l,abs:s})}),p}function we(t){var M,k,w,S,N,x,m,y;let{site:n,market:a,markets:r,lang:i,t:o,L:l,url:s,abs:c,locale:h}=t,u=`${n.name} \xB7 ${l(n.tagline)}`,p=(M=n.theme)!=null?M:{},g=["primary","ink","bg","surface","soft","accent"].filter(f=>p[f]).map(f=>`--${f}:${p[f]}`).join(";"),b=(k=r.find(f=>f.default))!=null?k:r[0],D=r.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:s(`${f.id}/`)})),$=(w=n.contact)!=null?w:{};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(u)}</title>
<meta name="description" content="${e(l(n.intro))}">
<link rel="canonical" href="${c(`${a.id}/`)}">
${r.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${c(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${b.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(u)}">
<meta property="og:description" content="${e(l(n.intro))}">
<meta property="og:url" content="${c(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(c(j(n.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((S=p.bg)!=null?S:"#F6F4EE")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${xe}">
<link rel="stylesheet" href="${s("assets/style.css")}">
<style>:root{${g}}</style>
${L(Fe(t))}${((N=n.faq)!=null?N:[]).length?L(Le(t)):""}
<script src="${s("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(D))}' data-wa="${e(z((x=$.whatsapp)!=null?x:""))}" data-email="${e((m=$.email)!=null?m:"")}" data-copied="${e(o.copied)}" data-currency="${e(a.currency)}" data-locale="${e(h)}" data-tz="${e((y=n.timezone)!=null?y:"America/New_York")}">
<a class="skip" href="#main">${e(o.skip)}</a>
${ie(o)}
${De(t)}
<main id="main">
${[Se,Ne,ze,Te,Pe,je,Ce,qe,Re].map(f=>f(t)).join(`
`)}
</main>
${Ee(t)}
</body>
</html>
`}function De({site:t,market:n,markets:a,t:r,url:i}){var l;let o=(l=t.contact)!=null?l:{};return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${i(`${n.id}/`)}">
      ${t.logo?`<img src="${e(C(i,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${v("home",20)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="${e(r.nav.label)}">${ke.map(s=>`<a href="#${s}">${e(r.nav[s])}</a>`).join("")}</nav>
    <div class="top-act">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${v("globe",16)}<span>${e(n.id.toUpperCase())}</span></summary>
        <ul>${a.map(s=>`<li><a href="${i(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===n.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)} ${e(re(s))}</a></li>`).join("")}</ul>
      </details>`:""}
      ${o.phone?`<a class="top-call" href="tel:${z(o.phone)}">${v("phone",18)}<span>${e(o.phone)}</span></a>`:""}
      <a class="btn btn--ink top-cta" href="#request">${e(r.nav.cta)}</a>
    </div>
  </div>
</header>`}function Se({site:t,t:n,L:a,url:r}){var o;let i=((o=t.stats)!=null?o:[]).filter(l=>a(l==null?void 0:l.value)&&a(l==null?void 0:l.label));return`<section class="hero" aria-labelledby="hero-title">
  <div class="wrap">
    ${a(t.heroKicker)?`<p class="kicker">${e(a(t.heroKicker))}</p>`:""}
    <h1 id="hero-title" class="mega">${e(a(t.tagline))}</h1>
    <div class="hero-row">
      ${a(t.intro)?`<p class="hero-lead">${e(a(t.intro))}</p>`:""}
      <p class="actions"><a class="btn btn--accent btn--lg" href="#dues">${v("doc",18)} ${e(n.hero.dues)}</a><a class="btn btn--line btn--lg" href="#amenities">${e(n.hero.amenities)}</a></p>
    </div>
    ${i.length?`<ul class="stats">${i.map(l=>`<li><b>${e(a(l.value))}</b><span>${e(a(l.label))}</span></li>`).join("")}</ul>`:""}
  </div>
  <div class="wrap hero-pic"><img src="${e(C(r,t.heroImage||"photos/hero.webp"))}" alt="" width="1600" height="700" fetchpriority="high"></div>
</section>`}function Ne({site:t,t:n,L:a,fmtDay:r,fmtTime:i}){var s;let o=t.meeting;if(!o||o.weekday==null)return"";let l=n.meeting.rule.replace("{n}",n.meeting.nth[Math.min(5,Math.max(1,Number(o.nth)||1))-1]).replace("{d}",r(o.weekday)).replace("{t}",o.time?i(o.time):"");return`<div class="safe"><div class="wrap safe-in" data-meeting data-nth="${e((s=o.nth)!=null?s:1)}" data-wd="${e(o.weekday)}" data-tpl="${e(n.meeting.next)}" data-time="${e(o.time?i(o.time):"")}">${v("calendar",24)}<p><b>${e(n.meeting.title)}</b> <span data-meeting-text>${e(l)}</span>${a(o.place)?` <span>\xB7 ${e(a(o.place))}</span>`:""}</p></div></div>`}function ze({site:t,t:n,L:a,fmtDate:r}){var l;let i=((l=t.notices)!=null?l:[]).filter(s=>a(s==null?void 0:s.title)).sort((s,c)=>{var h,u;return+!!c.pinned-+!!s.pinned||String((h=c.date)!=null?h:"").localeCompare(String((u=s.date)!=null?u:""))});if(!i.length)return"";let o=n.notices;return`<section class="sec" id="notices" aria-labelledby="nt-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="nt-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <ol class="notes">${i.map(s=>`<li class="note${s.pinned?" is-pinned":""}">
      <p class="note-meta">${s.date?`<time datetime="${e(s.date)}">${e(r(s.date))}</time>`:""}${a(s.tag)?`<span class="tag">${e(a(s.tag))}</span>`:""}${s.pinned?`<span class="tag tag--pin">${v("pin",13)} ${e(o.pinned)}</span>`:""}</p>
      <div><h3 class="h3">${e(a(s.title))}</h3>${a(s.text)?`<p class="muted">${e(a(s.text))}</p>`:""}</div>
    </li>`).join("")}</ol>
  </div>
</section>`}function Te({t,L:n,url:a,amenities:r,money:i,fmtTime:o,locale:l}){if(!r.length)return"";let s=t.amenities,c=p=>p.length===7?t.visit.everyDay:O(p,t.days),h=p=>{try{return new Intl.DateTimeFormat(l,{month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(`2027-${p}T00:00:00Z`))}catch{return p}},u=r.map(p=>{var g,b;return{id:p.id,days:((g=p.days)!=null?g:[0,1,2,3,4,5,6]).map(Number),open:p.open,close:p.close,season:(b=p.season)!=null?b:null,reserve:!!p.reserve,slotHours:Number(p.slotHours)||2,name:n(p.name)}});return`<section class="sec sec--soft" id="amenities" aria-labelledby="am-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(s.kicker)}</p><h2 id="am-title" class="h2">${e(s.title)}</h2><p class="lead">${e(s.text)}</p></div>
    <ol class="svc-list" data-amen='${e(JSON.stringify(u))}' data-l='${e(JSON.stringify({open:s.openNow,closed:s.closedNow,off:s.offSeason}))}'>${r.map((p,g)=>{var b,D;return`<li class="svc" data-am="${e(p.id)}">
      <span class="svc-n" aria-hidden="true">${he(g+1)}</span>
      <div class="svc-body">
        <h3 class="h3">${e(n(p.name))} <small class="am-status" data-am-status></small></h3>
        ${n(p.description)?`<p class="muted">${e(n(p.description))}</p>`:""}
        <p class="am-when">${v("clock",15)} ${e(c(((b=p.days)!=null?b:[0,1,2,3,4,5,6]).map(Number)))} \xB7 ${e(o(p.open))} \u2013 ${e(o(p.close))}${(D=p.season)!=null&&D.from?` \xB7 ${e(s.season.replace("{a}",h(p.season.from)).replace("{b}",h(p.season.to)))}`:""}</p>
      </div>
      <div class="svc-from">${p.reserve?`${e(p.fee?s.fee.replace("{a}",i(p.fee)):s.free)}${p.deposit?`<small>${e(s.deposit.replace("{a}",i(p.deposit)))}</small>`:""}<a class="link" href="#request" data-reserve="${e(p.id)}">${e(s.reserve)} \u2192</a>`:`<small>${e(s.noReserve)}</small>`}</div>
      ${p.image?`<img src="${e(C(a,p.image))}" alt="" width="320" height="220" loading="lazy">`:""}
    </li>`}).join("")}</ol>
  </div>
</section>`}function Pe({site:t,t:n,L:a,dues:r,money:i}){var s;if(!r.types.length)return"";let o=n.dues,l=r.types[0];return`<section class="sec sec--ink" id="dues" aria-labelledby="du-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="du-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="split est" data-dues data-rule='${e(JSON.stringify(r))}' data-l='${e(JSON.stringify({per:o.per,year:o.yearTotal,saved:o.saved,due:o.due,late:o.late,payments:o.payments}))}'>
      <form class="dues-form" onsubmit="return false">
        <label class="field"><span>${e(o.type)}</span><select name="type">${r.types.map(c=>`<option value="${e(c.id)}">${e(c.name)} \xB7 ${e(o.monthly.replace("{a}",i(c.monthly)))}</option>`).join("")}</select></label>
        <fieldset class="field"><legend>${e(o.freq)}</legend><div class="opts">${["month","quarter","year"].map((c,h)=>`<label class="opt"><input type="radio" name="freq" value="${c}"${h?"":" checked"}><span>${e(o.f[c])}${c==="year"&&r.annualOff?` (\u2212${r.annualOff}%)`:""}</span></label>`).join("")}</div></fieldset>
        ${r.autopayOff?`<label class="check"><input type="checkbox" name="autopay"> <span>${e(o.autopay.replace("{a}",i(r.autopayOff)))}</span></label>`:""}
        <ul class="rules">
          ${r.lateFee?`<li>${v("alert",16)} ${e(o.lateRule.replace("{d}",r.graceDays).replace("{a}",i(r.lateFee)))}</li>`:""}
          ${r.transferFee?`<li>${v("home",16)} ${e(o.transfer.replace("{a}",i(r.transferFee)))}</li>`:""}
          ${a((s=t.dues)==null?void 0:s.note)?`<li>${v("doc",16)} ${e(a(t.dues.note))}</li>`:""}
        </ul>
      </form>
      <div class="est-out" aria-live="polite">
        <p class="eyebrow" data-dues-per>${e(o.per.replace("{f}",o.f.month))}</p>
        <p class="est-price" data-dues-pay>${e(i(l.monthly))}</p>
        <ul class="est-lines" data-dues-lines></ul>
      </div>
    </div>
  </div>
</section>`}function je({site:t,t:n,L:a,arc:r,money:i}){var l;if(!r||!r.projects.length)return"";let o=n.arc;return`<section class="sec" id="arc" aria-labelledby="ar-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="ar-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text.replace("{n}",r.reviewDays))}</p></div>
    <div class="split" data-arc data-days="${e(r.reviewDays)}" data-l='${e(JSON.stringify({by:o.by,late:o.late,pick:o.pick}))}'>
      <form class="arc-form" onsubmit="return false">
        <label class="field"><span>${e(o.project)}</span><select name="project" data-arc-sel>${r.projects.map(s=>`<option value="${e(s.id)}">${e(s.name)}</option>`).join("")}</select></label>
        <label class="field"><span>${e(o.start)}</span><input type="date" name="start" data-arc-start></label>
        <p class="arc-out" data-arc-out aria-live="polite">${e(o.pick)}</p>
        ${a((l=t.arc)==null?void 0:l.note)?`<p class="hint">${e(a(t.arc.note))}</p>`:""}
      </form>
      <div>${r.projects.map((s,c)=>`<div class="docs-need" data-arc-p="${e(s.id)}"${c?" hidden":""}>
        <p class="eyebrow">${e(o.need)}</p>
        <ol class="prep">${s.docs.map((h,u)=>`<li><span class="n">${he(u+1)}</span><div>${e(h)}</div></li>`).join("")}</ol>
        <p class="arc-fee">${e(s.fee?o.fee.replace("{a}",i(s.fee)):o.noFee)}</p>
      </div>`).join("")}</div>
    </div>
  </div>
</section>`}function Ce({site:t,t:n,L:a}){var l,s;let r=((l=t.docs)!=null?l:[]).filter(c=>a(c==null?void 0:c.name)),i=((s=t.board)!=null?s:[]).filter(c=>c==null?void 0:c.name);if(!r.length&&!i.length)return"";let o=n.docs;return`<section class="sec sec--soft" id="docs" aria-labelledby="dc-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="dc-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <div class="split">
      ${r.length?`<ul class="doc-list">${r.map(c=>`<li>${v("doc",18)}<div>${c.url?`<a href="${e(c.url)}" target="_blank" rel="noopener">${e(a(c.name))}</a>`:`<b>${e(a(c.name))}</b>`}${a(c.note)?`<small>${e(a(c.note))}</small>`:""}</div>${c.url?"":`<span class="tag">${e(o.ask)}</span>`}</li>`).join("")}</ul>`:"<div></div>"}
      ${i.length?`<div><p class="eyebrow">${e(o.board)}</p><ul class="board">${i.map(c=>{var h;return`<li><b>${e(c.name)}</b><span>${e((h=a(c.role))!=null?h:"")}</span></li>`}).join("")}</ul></div>`:""}
    </div>
  </div>
</section>`}function qe({site:t,t:n,L:a}){var i;let r=((i=t.faq)!=null?i:[]).filter(o=>a(o==null?void 0:o.q));return r.length?`<section class="sec" id="faq" aria-labelledby="fq-title">
  <div class="wrap faq-wrap">
    <div class="sec-head"><p class="eyebrow">${e(n.faq.kicker)}</p><h2 id="fq-title" class="h2">${e(n.faq.title)}</h2></div>
    <div class="faq">${r.map((o,l)=>`<details${l===0?" open":""}><summary>${e(a(o.q))}</summary><p>${e(a(o.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Re(t){var S,N,x;let{site:n,market:a,t:r,L:i,channels:o,gform:l,amenities:s,arc:c}=t,h=(S=n.contact)!=null?S:{},u=r.form,p=r.req,g=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",b=r.orderText.replace(/\{\w+\}/g,"\u2026"),D=m=>o.map((y,f)=>{var R;return`<button type="submit" class="btn btn--lg btn--full ${m!=null?m:f?"btn--line":"btn--accent"}" data-channel="${e(y)}" data-href="${e(F(y,h,b))}">${v(y,18)} ${e(y==="phone"?u.callBtn:u.send.replace("{channel}",(R=r.via[y])!=null?R:y))}</button>`}).join(""),$=s.filter(m=>m.reserve),M=encodeURIComponent((N=h.mapQuery)!=null?N:i(h.address)),k=m=>m.length===7?r.visit.everyDay:O(m,r.days),w=[$.length?"reserve":null,c!=null&&c.projects.length?"arc":null,"repair","other"].filter(Boolean);return`<section class="sec sec--soft" id="request" aria-labelledby="rq-title">
  <div class="wrap inspect">
    <div>
      <div class="sec-head"><p class="eyebrow">${e(p.kicker)}</p><h2 id="rq-title" class="h2">${e(p.title)}</h2><p class="lead">${e(p.text)}</p></div>
      <form class="form-box form" data-req novalidate${g} data-text="${e(r.orderText)}" data-market="${e(a.id.toUpperCase())}" data-noslot="${e(p.noSlot)}" data-closed="${e(p.closedDay)}">
        <div class="order-fields">
          <fieldset class="field"><legend>${e(p.type)}</legend><div class="opts">${w.map((m,y)=>`<label class="opt"><input type="radio" name="need" value="${m}"${y?"":" checked"}><span>${e(p.types[m])}</span></label>`).join("")}</div></fieldset>
          ${$.length?`<div class="if-reserve" data-if="reserve">
            <label class="field"><span>${e(p.amenity)}</span><select name="amenity" data-am-sel>${$.map(m=>`<option value="${e(m.id)}">${e(i(m.name))}</option>`).join("")}</select></label>
            <div class="row3">
              <label class="field"><span>${e(p.date)}</span><input name="date" type="date" data-res-date></label>
              <label class="field"><span>${e(p.time)}</span><select name="time" data-res-time></select></label>
              <label class="field"><span>${e(p.guests)}</span><input name="guests" type="number" min="1" max="200" value="10" inputmode="numeric"></label>
            </div>
            <p class="hint" data-res-note></p>
          </div>`:""}
          ${c!=null&&c.projects.length?`<div class="if-arc" data-if="arc" hidden>
            <div class="row2">
              <label class="field"><span>${e(r.arc.project)}</span><select name="project">${c.projects.map(m=>`<option>${e(m.name)}</option>`).join("")}</select></label>
              <label class="field"><span>${e(r.arc.start)}</span><input name="start" type="date"></label>
            </div>
          </div>`:""}
          <div data-if="repair" hidden><label class="field"><span>${e(p.where)}</span><input name="where" maxlength="160" placeholder="${e(p.whereHint)}"></label></div>
          <label class="field"><span>${e(p.address)} *</span><input name="address" maxlength="120" required autocomplete="street-address"></label>
          <div class="row2">
            <label class="field"><span>${e(u.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(u.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
          </div>
          <label class="field"><span>${e(u.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${e(u.note)}</span><textarea name="note" rows="3" maxlength="600" placeholder="${e(u.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(u.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${v("arrow",18)} ${e(u.submit)}</button>
          <p class="hint">${e(u.privacy)}</p>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${v(l?"check":"arrow",22)} ${e(l?u.done:u.stepTitle)}</p>
          <p>${e(l?u.doneText:u.stepText)}</p>
          <div class="buy">${D(l?"btn--line":void 0)}</div>
          ${l?"":`<button type="button" class="link back" data-edit>${e(u.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
    <aside class="visit">
      <h3 class="h3">${e(r.visit.title)}</h3>
      ${i(h.address)?`<p class="addr">${v("pin",18)} <span>${e(i(h.address))}</span></p>`:""}
      ${((x=n.hours)!=null?x:[]).length?`<p class="sub">${e(r.visit.office)}</p><table class="hours"><tbody>${n.hours.map(m=>`<tr><th scope="row">${e(k(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="map"><iframe title="${e(r.visit.title)}" src="https://www.google.com/maps?q=${M}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${o.map(m=>{var y;return`<a class="btn btn--line" href="${e(F(m,h))}" ${se(m)}>${v(m,18)} ${e((y=r.via[m])!=null?y:m)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Ee({site:t,t:n,L:a,market:r}){var l,s;let i=(l=t.contact)!=null?l:{},o=Object.entries((s=t.social)!=null?s:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot-in">
    <div>
      <p class="foot-name">${e(t.name)}</p>
      ${a(i.address)?`<p>${e(a(i.address))}</p>`:""}
      <p>${i.phone?`${e(n.footer.hotline)}: <a href="tel:${z(i.phone)}">${e(i.phone)}</a>`:""}${i.email?` \xB7 <a href="mailto:${e(i.email)}">${e(i.email)}</a>`:""}</p>
      ${o.length?`<p class="social">${o.map(([c,h])=>`<a href="${e(h)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    </div>
    ${a(t.disclaimer)?`<p class="disclaimer">${e(a(t.disclaimer))}</p>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${le(t,n,r.lang)}</div>
</footer>`}function Fe({site:t,market:n,L:a,abs:r,amenities:i}){var l;let o=(l=t.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"Organization",name:t.name,url:r(`${n.id}/`),description:a(t.intro),image:r(j(t.heroImage||"photos/hero.webp")),telephone:o.phone,email:o.email,address:{"@type":"PostalAddress",streetAddress:a(o.address)},amenityFeature:i.map(s=>({"@type":"LocationFeatureSpecification",name:a(s.name),value:!0}))}}var Le=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{at as amenityOpen,tt as arcSubmitBy,Qe as duesQuote,Xe as nextDue,et as nextMeeting,nt as renderSite};
