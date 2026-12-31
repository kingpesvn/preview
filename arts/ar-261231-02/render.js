var ke={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>ke[a]);function W(t,a,n="vi"){var r,i,s;return t==null?"":typeof t!="object"?String(t):(s=(i=(r=t[a])!=null?r:t[n])!=null?i:Object.values(t)[0])!=null?s:""}var De={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},E=t=>{var a;return(a=De[t])!=null?a:"en-US"};function Se(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function se(t,a){var r,i;if(a.default)return t.basePrice;let n=(i=(r=t.prices)==null?void 0:r[a.id])!=null?i:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:Se(t.basePrice*a.rate,a.rounding)}var ze=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function le(t,a){let n={style:"currency",currency:a.currency};return ze.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(E(a.lang),n).format(t)}function ce(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var G=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,N=(t,a)=>{let n=G(a);return n==null?a:t(n)},z=(t="")=>String(t).replace(/\D/g,"");function _(t,a,n=""){switch(t){case"phone":return`tel:${z(a.phone)}`;case"zalo":return`https://zalo.me/${z(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${z(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var K=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,Ne=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function pe(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[i,s]of a.searchParams){if(!/^entry\.\d+$/.test(i))continue;let o=s.trim().replace(/^\{|\}$/g,"").toLowerCase();Ne.includes(o)&&(r[o]=i)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var Pe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},$=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=Pe[t])!=null?r:""}</svg>`},H=[1,2,3,4,5,6,0],je=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function J(t,a){let n=t.map(i=>H.indexOf(i)).sort((i,s)=>i-s);return n.every((i,s)=>s===0||i===n[s-1]+1)&&n.length>2?`${a[H[n[0]]]} \u2013 ${a[H[n.at(-1)]]}`:n.map(i=>a[H[i]]).join(", ")}var he=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>je[n]),opens:a.open,closes:a.close}));function ue(t){var n,r;return(r=(n=new Intl.NumberFormat(E(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var me=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ge=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,fe=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},de={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ce=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Te=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&Ce.test(n.hostname)?n.href:""}catch{return""}},ve=(t,a,n,r="btn btn--line")=>{var o;let i=Te(t);if(!i)return"";let s=typeof a.reviews=="object"&&((o=a.reviews)==null?void 0:o.google)||de[n]||de.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(i)}" target="_blank" rel="noopener">${$("star",16)} ${e(s)}</a></p>`},I={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},be={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ye=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function $e(t,a){var s,o,p;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((o=n[3])!=null?o:1)));if(Number.isNaN(r.getTime()))return"";let i=new Intl.DateTimeFormat((p=be[a])!=null?p:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(i)}</time>`}function qe(t,a){var o,p;let n=t.filter(l=>l.rating>=1&&l.rating<=5);if(n.length<2)return"";let r=n.reduce((l,u)=>l+Number(u.rating),0)/n.length,i=(o=I[a])!=null?o:I.en,s=new Intl.NumberFormat((p=be[a])!=null?p:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${$("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(t.length)))}</span></p>`}function xe(t,a,n,r){var o;if(!t.length)return"";let i=(o=I[a])!=null?o:I.en,s=p=>`<button type="button" class="rv-btn" data-rv-${p} aria-label="${e(p==="prev"?i.prev:i.next)}">${$("arrow",18,p==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${qe(t,a)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${Le}`}var Le=`<style>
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
upd()}})()<\/script>`;var we=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function Me({site:t,markets:a,url:n,abs:r}){var o;let i=(o=a.find(p=>p.default))!=null?o:a[0],s=a.map(p=>({id:p.id,lang:p.lang,country:p.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${i.id}/`)}">
${a.map(p=>`<link rel="alternate" hreflang="${e(p.lang)}-${e(p.country)}" href="${r(`${p.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(s)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(p=>`<a href="${n(`${p.id}/`)}">${e(p.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Re="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Karla:wght@400;500;700&display=swap",V=t=>Math.round(t*100)/100,P=t=>{let a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t!=null?t:"");return a?Date.UTC(+a[1],+a[2]-1,+a[3])/864e5:null};function pt(t,a){let n=P(a),r=P(t==null?void 0:t.start),i=P(t==null?void 0:t.end);return n==null||r==null||i==null?{state:"past",days:0}:n<r?{state:"soon",days:r-n}:n<=i?{state:"now",days:i-n+1}:{state:"past",days:n-i}}var U=(t,a)=>a==="in"?Math.round((Number(t)||0)/2.54*10)/10:Math.round(Number(t)||0);function dt(t,a={},n={}){var x,M,b,w,k;let r=Number(t==null?void 0:t.price)||0,i=Math.ceil(2*(U(t==null?void 0:t.w,n.unit)+U(t==null?void 0:t.h,n.unit))),s=((x=n.frames)!=null?x:[]).find(v=>v.id===a.frame),o=s?V((Number(s.base)||0)+(Number(s.rate)||0)*i):0,p=((M=n.shipping)!=null?M:[]).find(v=>v.id===a.ship),l=p?V((Number(p.fee)||0)+r*(Number(p.pct)||0)/100):0,u=V((r+o)*(Number(n.taxPct)||0)/100),c=V(r+o+l+u),h=c>=(Number((b=n.plan)==null?void 0:b.min)||0),f=h&&((k=(w=n.plan)==null?void 0:w.months)!=null?k:[]).includes(Number(a.months))?Number(a.months):0;return{price:r,perimeter:i,frame:o,ship:l,tax:u,total:c,months:f,monthly:f?V(c/f):0,planOk:h}}function ht({site:t,catalog:a,i18n:n,template:r,basePath:i="/",siteUrl:s=t.domain}){let o=ce(i),p=f=>new URL(o(f),s).href,l=a.markets,u=pe(t.bookingForm),c=u&&!u.error?u:null,h=l.map(f=>{var j,C,T,q,L,R,d,Y,Q,X,ee,te,ae,ne,oe,re;let x=f.lang,M=(C=(j=n[x])!=null?j:n.en)!=null?C:n.vi,b=(q=(T=t.branches)==null?void 0:T[f.id])!=null?q:{},w={...t,contact:{...(L=t.contact)!=null?L:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(m=>b[m]).map(m=>[m,b[m]]))},hours:(R=b.hours)!=null?R:t.hours,heroKicker:(d=b.kicker)!=null?d:t.heroKicker,timezone:(Y=b.timezone)!=null?Y:t.timezone,shows:(Q=b.shows)!=null?Q:t.shows},k=m=>W(m,x,"en"),v=E(x),g=m=>{var ie;return m&&Number(m.basePrice)&&(ie=se(m,f))!=null?ie:0},y=m=>Number.isInteger(m)?new Intl.NumberFormat(v,{style:"currency",currency:f.currency,maximumFractionDigits:0}).format(m):le(m,f),D=(ee=(X=w.units)==null?void 0:X[f.id])!=null?ee:f.id==="us"?"in":"cm",S=((te=a.products)!=null?te:[]).filter(m=>(m==null?void 0:m.id)&&k(m.name)).map(m=>({...m,price:g(m)})),B=((ae=w.frames)!=null?ae:[]).filter(m=>(m==null?void 0:m.id)&&k(m.name)).map(m=>({...m,b:g(m.base),r:g(m.rate)})),A=((ne=w.shipping)!=null?ne:[]).filter(m=>(m==null?void 0:m.id)&&k(m.name)).map(m=>({...m,f:g(m.fee)})),F=(re=(oe=w.bookingChannels)==null?void 0:oe[f.id])!=null?re:["phone"],O={site:w,catalog:a,market:f,markets:l,lang:x,t:M,L:k,url:o,abs:p,locale:v,conv:g,money:y,unit:D,arts:S,frames:B,ships:A,channels:F,template:r,gform:c};return{path:`${f.id}/index.html`,html:Be(O)}});return h.push({path:"index.html",html:Me({site:t,markets:l,url:o,abs:p})}),h}var Ee=(t,a)=>`${U(t.h,a)} \xD7 ${U(t.w,a)} ${a}`,Z=(t,a)=>{let n=P(t);return n==null?"":new Intl.DateTimeFormat(a,{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(n*864e5))},Ve=(t,a,n)=>`${Z(t,n)} \u2013 ${Z(a,n)}${P(a)!=null?` ${new Date(P(a)*864e5).getUTCFullYear()}`:""}`;function Be(t){var D,S,B,A,F,O,j,C,T,q,L,R;let{site:a,market:n,markets:r,lang:i,t:s,L:o,url:p,abs:l,locale:u,unit:c,arts:h,frames:f,ships:x}=t,M=`${a.name} \xB7 ${o(a.tagline)}`,b=(D=a.theme)!=null?D:{},w=["primary","ink","bg","surface","soft","accent"].filter(d=>b[d]).map(d=>`--${d}:${b[d]}`).join(";"),k=(S=r.find(d=>d.default))!=null?S:r[0],v=r.map(d=>({id:d.id,lang:d.lang,country:d.country,currency:d.currency,href:p(`${d.id}/`)})),g=(B=a.contact)!=null?B:{},y={arts:h.filter(d=>d.price&&d.status!=="sold").map(d=>({id:d.id,n:o(d.name),by:d.artist,p:d.price,w:d.w,h:d.h,st:d.status||"available"})),frames:f.map(d=>({id:d.id,n:o(d.name),base:d.b,rate:d.r})),ships:x.map(d=>({id:d.id,n:o(d.name),fee:d.f,pct:Number(d.pct)||0})),tax:Number((A=a.taxPct)==null?void 0:A[n.id])||0,unit:c,plan:{months:(O=(F=a.plan)==null?void 0:F.months)!=null?O:[],min:t.conv((j=a.plan)==null?void 0:j.min)},shows:((C=a.shows)!=null?C:[]).filter(d=>o(d==null?void 0:d.title)).map(d=>({id:d.id,t:o(d.title),by:d.artist,a:d.start,b:d.end})),tz:a.timezone||"America/New_York"};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(M)}</title>
<meta name="description" content="${e(o(a.intro))}">
<link rel="canonical" href="${l(`${n.id}/`)}">
${r.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${l(`${d.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${k.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(M)}">
<meta property="og:description" content="${e(o(a.intro))}">
<meta property="og:url" content="${l(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(l(G(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((T=b.primary)!=null?T:"#1E1B18")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Re}">
<link rel="stylesheet" href="${p("assets/style.css")}">
<style>:root{${w}}</style>
${K(Ze(t))}${((q=a.faq)!=null?q:[]).length?K(Ye(t)):""}
<script src="${p("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(v))}' data-wa="${e(z((L=g.whatsapp)!=null?L:""))}" data-email="${e((R=g.email)!=null?R:"")}" data-copied="${e(s.copied)}" data-currency="${e(n.currency)}" data-locale="${e(u)}" data-d='${e(JSON.stringify(y))}'>
<a class="skip" href="#main">${e(s.skip)}</a>
${ge(s)}
${Ae(t)}
<main id="main">
  ${Fe(t)}
  ${Oe(t)}
  ${Ge(t)}
  ${He(t)}
  ${Ie(t)}
  ${Ue(t)}
  ${We(t)}
  ${_e(t)}
  ${Ke(t)}
</main>
${Je(t)}
</body>
</html>
`}function Ae({site:t,market:a,markets:n,t:r,url:i}){let s=[["shows",r.nav.shows],["collection",r.nav.collection],["artists",r.nav.artists],["visit",r.nav.visit]];return`<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="${i(`${a.id}/`)}">${t.logo?`<img src="${e(N(i,t.logo))}" alt="" width="40" height="40">`:""}<span>${e(t.name)}</span></a>
    <nav class="nav" aria-label="${e(r.nav.label)}">${s.map(([o,p])=>`<a href="#${o}">${e(p)}</a>`).join("")}</nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(r.market.label)}">${$("globe",16)}<span>${e(a.id.toUpperCase())}</span></summary>
      <ul>${n.map(o=>`<li><a href="${i(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===a.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)} ${e(ue(o))}</a></li>`).join("")}</ul>
    </details>`:""}
    <a class="btn btn--primary btn--sm" href="#visit">${$("calendar",16)} <span>${e(r.hero.book)}</span></a>
  </div>
</header>`}function Fe({site:t,t:a,L:n,url:r}){return`<section class="hero" aria-labelledby="hero-title">
  <img class="hero-bg" src="${e(N(r,t.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="800" fetchpriority="high">
  <div class="wrap hero-in">
    ${n(t.heroKicker)?`<p class="kicker">${e(n(t.heroKicker))}</p>`:""}
    <h1 id="hero-title">${e(n(t.tagline))}</h1>
    ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
    <p class="actions"><a class="btn btn--light" href="#collection">${e(a.hero.browse)}</a><a class="btn btn--ghost" href="#visit">${$("calendar",18)} ${e(a.hero.book)}</a></p>
    <a class="now-card" href="#shows" data-now hidden><small data-now-label></small><b data-now-title></b><span data-now-meta></span></a>
  </div>
</section>`}function Oe({site:t,t:a,L:n,url:r,locale:i}){var p;let s=((p=t.shows)!=null?p:[]).filter(l=>n(l==null?void 0:l.title));if(!s.length)return"";let o=a.shows;return`<section class="section" id="shows" aria-labelledby="sh-title">
  <div class="wrap">
    <div class="head head--row"><div><p class="eyebrow">${e(o.eyebrow)}</p><h2 id="sh-title">${e(o.title)}</h2></div>
      <div class="chips" role="group" aria-label="${e(o.title)}" data-show-tabs>${["now","soon","past"].map((l,u)=>`<button type="button" class="chip" data-tab="${l}" aria-pressed="${u?"false":"true"}">${e(o[l])}</button>`).join("")}</div>
    </div>
    <ul class="shows" data-l='${e(JSON.stringify({now:o.now,soon:o.soon,past:o.past,left:o.daysLeft,lastDay:o.lastDay,opens:o.opensIn,tomorrow:o.tomorrow,none:o.none,onView:o.onView,until:o.until}))}'>${s.map(l=>{var u,c,h;return`<li class="show" data-show="${e(l.id)}" data-start="${e(l.start)}" data-end="${e(l.end)}">
      <img src="${e(N(r,l.image||"photos/room.webp"))}" alt="" width="1000" height="800" loading="lazy" sizes="auto, (max-width: 760px) 100vw, 560px">
      <div class="show-b">
        <p class="badge" data-badge></p>
        <h3>${e(n(l.title))}</h3>
        <p class="by">${e(l.artist)}</p>
        <p class="dates">${$("calendar",16)} ${e(Ve(l.start,l.end,i))}</p>
        ${n(l.text)?`<p>${e(n(l.text))}</p>`:""}
        ${(u=l.opening)!=null&&u.date?`<p class="opening">${$("star",16)} ${e(o.opening.replace("{date}",Z(l.opening.date,i)).replace("{from}",(c=l.opening.from)!=null?c:"").replace("{to}",(h=l.opening.to)!=null?h:""))}</p>`:""}
      </div>
    </li>`}).join("")}</ul>
    <p class="muted" data-show-none hidden>${e(o.none)}</p>
  </div>
</section>`}function Ge({t,L:a,url:n,money:r,unit:i,arts:s}){if(!s.length)return"";let o=t.collection,p=[...new Set(s.map(c=>c.medium).filter(Boolean))],l=s.map(c=>c.price).filter(Boolean).sort((c,h)=>c-h),u=[...new Set(l.map(c=>Math.ceil(c/1e3)*1e3))].slice(0,4);return`<section class="section section--soft" id="collection" aria-labelledby="co-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${e(o.eyebrow)}</p><h2 id="co-title">${e(o.title)}</h2><p class="muted">${e(o.text)}</p></div>
    <form class="filters" data-filters>
      <div class="chips" role="group" aria-label="${e(o.medium)}">${["all",...p].map((c,h)=>{var f;return`<button type="button" class="chip" data-medium="${e(c)}" aria-pressed="${h?"false":"true"}">${e(c==="all"?o.all:(f=o.mediums[c])!=null?f:c)}</button>`}).join("")}</div>
      <label class="field field--inline"><span>${e(o.maxPrice)}</span><select name="max" data-max><option value="">${e(o.anyPrice)}</option>${u.map(c=>`<option value="${c}">${e(o.under.replace("{price}",r(c)))}</option>`).join("")}</select></label>
      <label class="check check--inline"><input type="checkbox" name="avail" data-avail> <span>${e(o.availOnly)}</span></label>
    </form>
    <ul class="arts">${s.map(c=>{var h,f,x,M;return`<li class="art${c.status==="sold"?" is-sold":""}" data-art="${e(c.id)}" data-medium="${e((h=c.medium)!=null?h:"")}" data-price="${c.price}" data-status="${e(c.status||"available")}">
      <figure><img src="${e(N(n,c.image))}" alt="${e(a(c.name))}, ${e((f=c.artist)!=null?f:"")}" width="1000" height="800" loading="lazy" sizes="auto, (max-width: 640px) 100vw, 360px">${c.status&&c.status!=="available"?`<span class="tag tag--${e(c.status)}">${e(o[c.status])}</span>`:""}</figure>
      <div class="art-b">
        <h3><i>${e(a(c.name))}</i>${c.year?`, ${e(c.year)}`:""}</h3>
        <p class="by">${e((x=c.artist)!=null?x:"")}</p>
        <p class="meta">${e((M=o.mediums[c.medium])!=null?M:"")} \xB7 ${e(Ee(c,i))}</p>
        <p class="price">${c.status==="sold"?e(o.sold):e(r(c.price))}</p>
        ${c.status==="sold"?"":`<a class="link" href="#quote" data-pick-art="${e(c.id)}">${e(o.price)} \u2192</a>`}
      </div>
    </li>`}).join("")}</ul>
    <p class="muted" data-art-none hidden>${e(o.none)}</p>
  </div>
</section>`}function He({site:t,market:a,t:n,L:r,money:i,unit:s,arts:o,frames:p,ships:l,conv:u}){var M,b,w,k;let c=o.filter(v=>v.price&&v.status!=="sold");if(!c.length)return"";let h=n.quote,f=(M=t.plan)!=null?M:{},x=Number((b=t.taxPct)==null?void 0:b[a.id])||0;return`<section class="section" id="quote" aria-labelledby="qt-title">
  <div class="wrap quote">
    <div class="head"><p class="eyebrow">${e(h.eyebrow)}</p><h2 id="qt-title">${e(h.title)}</h2><p class="muted">${e(h.text)}</p></div>
    <form class="calc" data-calc novalidate data-l='${e(JSON.stringify({frame:h.frameLine,ship:h.shipLine,tax:h.taxLine,monthly:h.monthly,full:h.payFull,planMin:h.planMin,reserved:h.reservedNote,size:h.sizeLine}))}'>
      <div class="calc-in">
        <label class="field"><span>${e(h.art)}</span><select name="art" data-art-sel>${c.map(v=>{var g;return`<option value="${e(v.id)}">${e(r(v.name))} \xB7 ${e((g=v.artist)!=null?g:"")} \xB7 ${e(i(v.price))}</option>`}).join("")}</select></label>
        <p class="hint" data-size></p>
        <fieldset class="field"><legend>${e(h.frame)}</legend><div class="opts">
          <label><input type="radio" name="frame" value="" checked><span><b>${e(h.noFrame)}</b><small>${e(h.noFrameText)}</small></span></label>
          ${p.map(v=>`<label><input type="radio" name="frame" value="${e(v.id)}"><span><b>${e(r(v.name))}</b><small>${e(h.frameRate.replace("{base}",i(v.b)).replace("{rate}",i(v.r)).replace("{unit}",s))}</small></span></label>`).join("")}
        </div></fieldset>
        <label class="field"><span>${e(h.ship)}</span><select name="ship" data-ship>${l.map(v=>`<option value="${e(v.id)}">${e(r(v.name))}</option>`).join("")}</select></label>
        ${((w=f.months)!=null?w:[]).length?`<label class="field"><span>${e(h.plan)}</span><select name="months" data-months><option value="0">${e(h.payFull)}</option>${f.months.map(v=>`<option value="${v}">${e(h.payIn.replace("{n}",v))}</option>`).join("")}</select></label>
        <p class="hint">${e(h.planText.replace("{min}",i(u(f.min))))}</p>`:""}
      </div>
      <div class="calc-out" aria-live="polite">
        <p class="out-label">${e(h.total)}</p>
        <p class="out-total" data-out-total>\u2014</p>
        <p class="out-month" data-out-month></p>
        <dl class="sum">
          <div><dt>${e(h.artLine)}</dt><dd data-s-price></dd></div>
          <div data-row-frame hidden><dt data-l-frame></dt><dd data-s-frame></dd></div>
          <div data-row-ship hidden><dt data-l-ship></dt><dd data-s-ship></dd></div>
          ${x?`<div><dt>${e(h.taxLine.replace("{pct}",x))}</dt><dd data-s-tax></dd></div>`:""}
        </dl>
        <p class="hint" data-plan-note hidden></p>
        <p class="hint" data-reserved hidden>${e(h.reservedNote)}</p>
        <a class="btn btn--primary btn--full" href="#visit" data-to-contact>${$("heart",18)} ${e(h.cta)}</a>
        <p class="hint">${e(r((k=t.priceNote)==null?void 0:k[a.id])||h.note)}</p>
      </div>
    </form>
  </div>
</section>`}function Ie({site:t,t:a,L:n}){var i;let r=((i=t.artists)!=null?i:[]).filter(s=>s==null?void 0:s.name);return r.length?`<section class="section section--dark" id="artists" aria-labelledby="ar-title">
  <div class="wrap">
    <div class="head"><p class="eyebrow">${e(a.artists.eyebrow)}</p><h2 id="ar-title">${e(a.artists.title)}</h2></div>
    <ul class="artists">${r.map(s=>`<li><b>${e(s.name)}</b><small>${e([n(s.medium),n(s.from)].filter(Boolean).join(" \xB7 "))}</small>${n(s.bio)?`<p>${e(n(s.bio))}</p>`:""}</li>`).join("")}</ul>
  </div>
</section>`:""}function Ue({site:t,t:a,L:n,url:r}){var s;let i=((s=t.services)!=null?s:[]).filter(o=>n(o==null?void 0:o.name));return i.length?`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap split">
    <img class="split-img" src="${e(N(r,t.sideImage||"photos/room.webp"))}" alt="" width="1200" height="800" loading="lazy" sizes="auto, (max-width: 900px) 100vw, 520px">
    <div>
      <div class="head"><p class="eyebrow">${e(a.services.eyebrow)}</p><h2 id="sv-title">${e(a.services.title)}</h2></div>
      <ul class="svcs">${i.map(o=>`<li>${$(o.icon||"star",22)}<span><b>${e(n(o.name))}</b>${n(o.text)?`<small>${e(n(o.text))}</small>`:""}</span></li>`).join("")}</ul>
    </div>
  </div>
</section>`:""}function We({site:t,t:a,L:n,lang:r}){let i=ve(t,a,r,"btn btn--line"),s=ye(t);return t.showReviews===!1||!s.length&&!i?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="head"><h2 id="rev-title">${e(a.reviews.title)}</h2></div>
    ${xe(s,r,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(p,l)=>`<span class="${l<o.rating?"on":""}">${$("star",14)}</span>`).join("")}</p>
      <blockquote>${e(n(o.text))}</blockquote>
      <figcaption>${e(o.name)}${n(o.bought)?`<small>${e(n(o.bought))}</small>`:""}${$e(o,r)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function _e({site:t,t:a,L:n}){var i;let r=((i=t.faq)!=null?i:[]).filter(s=>n(s==null?void 0:s.q));return r.length?`<section class="section" id="faq" aria-labelledby="fq-title"><div class="wrap narrow faq"><h2 id="fq-title">${e(a.faq.title)}</h2>${r.map((s,o)=>`<details${o===0?" open":""}><summary>${e(n(s.q))}</summary><p>${e(n(s.a))}</p></details>`).join("")}</div></section>`:""}function Ke(t){var w,k,v;let{site:a,market:n,t:r,L:i,channels:s,gform:o,arts:p}=t,l=(w=a.contact)!=null?w:{},u=r.form,c=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",h=r.orderText.replace(/\{\w+\}/g,"\u2026"),f=g=>s.map((y,D)=>{var S;return`<button type="submit" class="btn btn--full ${g!=null?g:D?"btn--line":"btn--primary"}" data-channel="${e(y)}" data-href="${e(_(y,l,h))}">${$(y,18)} ${e(y==="phone"?u.callBtn:u.send.replace("{channel}",(S=r.via[y])!=null?S:y))}</button>`}).join(""),x=encodeURIComponent((k=l.mapQuery)!=null?k:i(l.address)),M=g=>g.length===7?r.visit.everyDay:J(g,r.days),b=[0,1,2,3,4,5,6].filter(g=>{var y;return!((y=a.hours)!=null?y:[]).some(D=>D.days.includes(g))});return`<section class="section section--soft" id="visit" aria-labelledby="ct-title">
  <div class="wrap contact">
    <form class="form" data-req novalidate${c} data-text="${e(r.orderText)}" data-market="${e(`${n.id.toUpperCase()} \xB7 ${n.currency}`)}">
      <div class="order-fields">
        <div class="head"><p class="eyebrow">${e(r.contact.eyebrow)}</p><h2 id="ct-title">${e(r.contact.title)}</h2><p class="muted">${e(r.contact.text)}</p></div>
        <p class="chosen" data-chosen hidden></p>
        <label class="field"><span>${e(u.art)}</span><select name="art">${p.filter(g=>g.status!=="sold").map(g=>{var y;return`<option>${e(i(g.name))} \xB7 ${e((y=g.artist)!=null?y:"")}</option>`}).join("")}<option>${e(u.browsing)}</option></select></label>
        <div class="row2">
          <label class="field"><span>${e(u.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(u.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <div class="row2">
          <label class="field"><span>${e(u.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${e(u.date)}</span><input name="date" type="date" data-visit-date></label>
        </div>
        <p class="form-err" data-closed-err hidden>${e(u.closedDay)}</p>
        <label class="field"><span>${e(u.note)}</span><textarea name="note" rows="3" maxlength="600" placeholder="${e(u.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(u.required)}</p>
        <button class="btn btn--primary btn--full" type="submit" data-submit data-closed='${JSON.stringify(b)}'>${$("calendar",18)} ${e(u.submit)}</button>
        <p class="hint">${e(u.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${$(o?"check":"arrow",22)} ${e(o?u.done:u.stepTitle)}</p>
        <p>${e(o?u.doneText:u.stepText)}</p>
        <div class="buy">${f(o?"btn--line":void 0)}</div>
        ${o?"":`<button type="button" class="link back" data-edit>${e(u.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      <h3>${e(r.visit.title)}</h3>
      ${fe(a,r)}
      ${i(a.admission)?`<p class="adm">${$("check",18)} <span>${e(i(a.admission))}</span></p>`:""}
      ${i(l.address)?`<p class="addr">${$("pin",18)} <span>${e(i(l.address))}</span></p>`:""}
      ${((v=a.hours)!=null?v:[]).length?`<table class="hours"><tbody>${a.hours.map(g=>`<tr><th scope="row">${e(M(g.days))}</th><td>${e(g.open)} \u2013 ${e(g.close)}</td></tr>`).join("")}${b.length?`<tr><th scope="row">${e(J(b,r.days))}</th><td>${e(r.visit.closedDay)}</td></tr>`:""}</tbody></table>`:""}
      <div class="map"><iframe title="${e(r.visit.title)}" src="https://www.google.com/maps?q=${x}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${s.map(g=>{var y;return`<a class="btn btn--line btn--sm" href="${e(_(g,l))}" ${me(g)}>${$(g,16)} ${e((y=r.via[g])!=null?y:g)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Je({site:t,t:a,L:n,market:r}){var o,p;let i=(o=t.contact)!=null?o:{},s=Object.entries((p=t.social)!=null?p:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap">
    <p class="foot-name">${e(t.name)}</p>
    ${n(t.disclaimer)?`<p class="disclaimer">${e(n(t.disclaimer))}</p>`:""}
    <p>${i.phone?`${e(a.footer.hotline)}: <a href="tel:${z(i.phone)}">${e(i.phone)}</a>`:""}${i.email?` \xB7 <a href="mailto:${e(i.email)}">${e(i.email)}</a>`:""}</p>
    ${s.length?`<p class="social">${s.map(([l,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">${e(l[0].toUpperCase()+l.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    <div class="foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${we(t,a,r.lang)}</div>
  </div>
</footer>`}function Ze({site:t,market:a,L:n,abs:r}){var s,o,p;let i=(s=t.contact)!=null?s:{};return{"@context":"https://schema.org","@type":"ArtGallery",name:t.name,url:r(`${a.id}/`),description:n(t.intro),image:r(G(t.heroImage||"photos/hero.webp")),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:n(i.address)},openingHoursSpecification:he((o=t.hours)!=null?o:[]),event:((p=t.shows)!=null?p:[]).filter(l=>n(l==null?void 0:l.title)).map(l=>({"@type":"ExhibitionEvent",name:n(l.title),startDate:l.start,endDate:l.end,location:{"@type":"Place",name:t.name,address:n(i.address)}}))}}var Ye=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{dt as artQuote,ht as renderSite,pt as showStatus,U as toUnit};
