var ye={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(n="")=>String(n).replace(/[&<>"']/g,a=>ye[a]);function I(n,a,t="vi"){var o,s,i;return n==null?"":typeof n!="object"?String(n):(i=(s=(o=n[a])!=null?o:n[t])!=null?s:Object.values(n)[0])!=null?i:""}var $e={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},F=n=>{var a;return(a=$e[n])!=null?a:"en-US"};function ke(n,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(n)-.01);let t=Number(a)||1;return Math.max(t,Math.round(n/t)*t)}function A(n,a){var o,s;if(a.default)return n.basePrice;let t=(s=(o=n.prices)==null?void 0:o[a.id])!=null?s:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:ke(n.basePrice*a.rate,a.rounding)}var xe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function te(n,a){let t={style:"currency",currency:a.currency};return xe.has(a.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(F(a.lang),t).format(n)}function ae(n="/"){let a=n.endsWith("/")?n:`${n}/`;return(t="")=>a+String(t).replace(/^\//,"")}var V=(n="")=>n.startsWith("uploads/")?n:/^([a-z]+:|\/)/i.test(n)?null:`assets/${n}`,j=(n,a)=>{let t=V(a);return t==null?a:n(t)},L=(n="")=>String(n).replace(/\D/g,"");function H(n,a,t=""){switch(n){case"phone":return`tel:${L(a.phone)}`;case"zalo":return`https://zalo.me/${L(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${L(a.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var U=n=>`<script type="application/ld+json">${JSON.stringify(n).replace(/</g,"\\u003c")}<\/script>`,Me=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function ne(n){if(!n||typeof n!="string")return null;let a;try{a=new URL(n.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let t=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let o={};for(let[s,i]of a.searchParams){if(!/^entry\.\d+$/.test(s))continue;let r=i.trim().replace(/^\{|\}$/g,"").toLowerCase();Me.includes(r)&&(o[r]=s)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var B={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var we={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},u=(n,a=20,t="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(o=we[n])!=null?o:""}</svg>`},G=[1,2,3,4,5,6,0];function re(n,a){let t=n.map(s=>G.indexOf(s)).sort((s,i)=>s-i);return t.every((s,i)=>i===0||s===t[i-1]+1)&&t.length>2?`${a[G[t[0]]]} \u2013 ${a[G[t.at(-1)]]}`:t.map(s=>a[G[s]]).join(", ")}function se(n){var t,o;return(o=(t=new Intl.NumberFormat(F(n.lang),{style:"currency",currency:n.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:t.value)!=null?o:n.currency}var ie=n=>n==="phone"||n==="email"?"":'target="_blank" rel="noopener"',le=n=>`<div class="suggest" id="market-suggest" data-suggest="${e(n.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(n.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(n.market.dismiss)}">\xD7</button>
</div>`,ce=(n,a)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(n.hours))}' data-tz="${e((t=n.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},oe={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ne=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,De=n=>{var a;try{let t=new URL(String((a=n.googleReview)!=null?a:"").trim());return t.protocol==="https:"&&Ne.test(t.hostname)?t.href:""}catch{return""}},de=(n,a,t,o="btn btn--line")=>{var r;let s=De(n);if(!s)return"";let i=typeof a.reviews=="object"&&((r=a.reviews)==null?void 0:r.google)||oe[t]||oe.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(s)}" target="_blank" rel="noopener">${u("star",16)} ${e(i)}</a></p>`},O={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},pe={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},he=n=>{var a;return((a=n.reviews)!=null?a:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ue(n,a){var i,r,c;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=n==null?void 0:n.date)!=null?i:"").trim());if(!t)return"";let o=new Date(Date.UTC(+t[1],+t[2]-1,+((r=t[3])!=null?r:1)));if(Number.isNaN(o.getTime()))return"";let s=new Intl.DateTimeFormat((c=pe[a])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(n.date)}">${e(s)}</time>`}function Pe(n,a){var r,c;let t=n.filter(p=>p.rating>=1&&p.rating<=5);if(t.length<2)return"";let o=t.reduce((p,l)=>p+Number(l.rating),0)/t.length,s=(r=O[a])!=null?r:O.en,i=new Intl.NumberFormat((c=pe[a])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${u("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(n.length)))}</span></p>`}function me(n,a,t,o){var r;if(!n.length)return"";let s=(r=O[a])!=null?r:O.en,i=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?s.prev:s.next)}">${u("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Pe(n,a)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${t} rv-track" tabindex="0">${n.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${Se}`}var Se=`<style>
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
upd()}})()<\/script>`;var ge=(n,a,t)=>n.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function fe({site:n,markets:a,url:t,abs:o}){var r;let s=(r=a.find(c=>c.default))!=null?r:a[0],i=a.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(n.name)}</title>
<link rel="canonical" href="${o(`${s.id}/`)}">
${a.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(i)}, root = ${JSON.stringify(t(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(c=>`<a href="${t(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var ze="https://fonts.googleapis.com/css2?family=Bitter:wght@600;700&family=Work+Sans:wght@400;500;600;700&display=swap",ve=8,Te=.3048,je={water:"tap",electric:"plug",sewer:"droplet"},Ce={rv:"truck",tent:"tent",cabin:"house"},z=n=>Math.round(n*100)/100,be=(n,a)=>{let t=new Date(`${n}T00:00:00Z`);return t.setUTCDate(t.getUTCDate()+a),t.toISOString().slice(0,10)};function Le(n,a=[]){let t=String(n).slice(5,10);for(let o of a){if(!(o!=null&&o.from)||!(o!=null&&o.to))continue;if(o.from<=o.to?t>=o.from&&t<=o.to:t>=o.from||t<=o.to)return Number(o.pct)||0}return 0}function ht(n,a={}){var t,o;return!a.length&&!a.amps&&!a.sewer?!0:!(n.category!=="rv"||a.length&&Number(n.maxLength)&&Number(a.length)>Number(n.maxLength)||a.amps&&!((t=n.amps)!=null?t:[]).map(Number).includes(Number(a.amps))||a.sewer&&!((o=n.hookups)!=null?o:[]).includes("sewer"))}function ut(n,a,t={}){var S;let o=Math.max(1,Math.floor(Number(a.nights)||1)),i=Array.from({length:o},(h,$)=>be(a.arrive,$)).map(h=>Le(h,t.seasons)),r=o,c=0,p=0,l=0;Number(n.monthly)&&r>=28&&(p=Math.floor(r/28),c+=p*n.monthly,r-=p*28),Number(n.weekly)&&r>=7&&(l=Math.floor(r/7),c+=l*n.weekly,r-=l*7),c+=r*(Number(n.nightly)||0);let g=i.filter(h=>h>0).length,f=z(c*i.reduce((h,$)=>h+$,0)/o/100),d=Math.max(1,Number(a.adults)||1)+Math.max(0,Number(a.kids)||0),b=Math.max(0,d-(Number(t.includedGuests)||d))*(Number(t.extraGuest)||0)*o,y=Math.min(Math.max(0,Number(a.pets)||0),Number(t.maxPets)||99),x=Math.max(0,y-(Number(t.freePets)||0))*(Number(t.petFee)||0)*o,M=Math.max(0,(Number(a.vehicles)||0)-(Number(t.includedVehicles)||0))*(Number(t.vehicleFee)||0)*o,m=((S=a.addons)!=null?S:[]).reduce((h,$)=>h+(Number($.price)||0)*($.per==="night"?o:1),0),k=z(c+f+b+x+M+m),v=z(k*(Number(t.taxPct)||0)/100),w=z(k+v),N=g?Number(t.peakMinNights)||Number(t.minNights)||1:Number(t.minNights)||1,P=z(Math.min(w,(Number(t.depositNights)||0)*(Number(n.nightly)||0)*(1+(i[0]||0)/100)));return{nights:o,months:p,weeks:l,rest:r,base:z(c),season:f,peakNights:g,guests:z(b),pets:z(x),petN:y,vehicles:z(M),addons:z(m),sub:k,tax:v,total:w,deposit:P,minN:N,short:o<N,checkout:be(a.arrive,o)}}var E=(n,a,t)=>Number(n)?A({basePrice:Number(n),prices:a},t):0;function Fe(n,a){var t;return((t=n.products)!=null?t:[]).map(o=>({...o,price:A(o,a),weeklyP:E(o.weekly,o.weeklyPrices,a),monthlyP:E(o.monthly,o.monthlyPrices,a)})).filter(o=>o.price!=null)}function Re(n,a){var o;let t=(o=n.stay)!=null?o:{};return{...t,extraGuest:E(t.extraGuest,t.extraGuestPrices,a),petFee:E(t.petFee,t.petFeePrices,a),vehicleFee:E(t.vehicleFee,t.vehicleFeePrices,a)}}var Ee=(n,a)=>{var t;return((t=n.addons)!=null?t:[]).filter(o=>o==null?void 0:o.id).map(o=>({...o,price:A({basePrice:o.price,prices:o.prices},a)})).filter(o=>o.price!=null)};function mt({site:n,catalog:a,i18n:t,template:o,basePath:s="/",siteUrl:i=n.domain}){let r=ae(s),c=d=>new URL(r(d),i).href,p=a.markets,l=ne(n.bookingForm),g=l&&!l.error?l:null,f=p.map(d=>{var W,_,K,J,Z,Y,Q,X,ee;let b={...n,...(_=(W=n.branches)==null?void 0:W[d.id])!=null?_:{}},y=d.lang,x=(J=(K=t[y])!=null?K:t.en)!=null?J:t.vi,M=D=>I(D,y,"en"),m=Fe(a,d),k=Ee(b,d),v=Re(b,d),w=(Y=(Z=b.bookingChannels)==null?void 0:Z[d.id])!=null?Y:["phone"],N=D=>te(D,d),P=(X=(Q=b.units)==null?void 0:Q[d.id])!=null?X:"ft",S=D=>P==="m"?`${(Number(D)*Te).toFixed(1).replace(/\.0$/,"")} m`:`${D} ft`,h=D=>{let T=Number(D)*1.609;return P==="m"?`${T<1?T.toFixed(1):Math.round(T)} km`:`${D} mi`},$=(D,T={day:"numeric",month:"short"})=>new Intl.DateTimeFormat(F(y),{...T,timeZone:"UTC"}).format(new Date(`${D}T00:00:00Z`)),C=((ee=a.categories)!=null?ee:[]).filter(D=>m.some(T=>T.category===D.id)),q={site:b,catalog:a,market:d,markets:p,lang:y,t:x,L:M,url:r,abs:c,sites:m,addons:k,rules:v,channels:w,money:N,template:o,gform:g,fmtDate:$,cats:C,unit:P,len:S,dist:h};return{path:`${d.id}/index.html`,html:qe(q)}});return f.push({path:"index.html",html:fe({site:n,markets:p,url:r,abs:c})}),f}function qe(n){var x,M,m,k,v,w,N,P,S;let{site:a,market:t,markets:o,lang:s,t:i,L:r,url:c,abs:p}=n,l=`${a.name} \xB7 ${r(a.tagline)}`,g=(x=a.theme)!=null?x:{},f=["primary","ink","bg","surface","soft","accent"].filter(h=>g[h]).map(h=>`--${h}:${g[h]}`).join(";"),d=(M=o.find(h=>h.default))!=null?M:o[0],b=o.map(h=>({id:h.id,lang:h.lang,country:h.country,currency:h.currency,href:c(`${h.id}/`)})),y=(m=a.contact)!=null?m:{};return`<!doctype html>
<html lang="${e(s)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(l)}</title>
<meta name="description" content="${e(r(a.intro))}">
<link rel="canonical" href="${p(`${t.id}/`)}">
${o.map(h=>`<link rel="alternate" hreflang="${e(h.lang)}-${e(h.country)}" href="${p(`${h.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${d.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(l)}">
<meta property="og:description" content="${e(r(a.intro))}">
<meta property="og:url" content="${p(`${t.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(p(V(a.heroImage||"photos/h-hero.webp")))}">
<meta name="theme-color" content="${e((k=g.primary)!=null?k:"#2F4A3A")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${ze}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${f}}</style>
<noscript><style>.album .is-more{display:block}</style></noscript>
${U(Qe(n))}${((v=a.faq)!=null?v:[]).length?U(Xe(n)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(b))}' data-wa="${e(L((w=y.whatsapp)!=null?w:""))}" data-email="${e((N=y.email)!=null?N:"")}" data-copied="${e(i.copied)}" data-tz="${e((P=a.timezone)!=null?P:"America/Los_Angeles")}" data-unit="${e(n.unit)}" data-store="${e(`kp-rv-${String((S=a.name)!=null?S:"").toLowerCase().replace(/[^a-z0-9]+/g,"-")}`)}">
<a class="skip" href="#main">${e(i.skip)}</a>
${le(i)}
${r(a.announcement)?`<p class="announce">${u("flag",15)} ${e(r(a.announcement))}</p>`:""}
${Ae(n)}
<main id="main">
${[Ve,Be,Ge,Oe,Ie,He,Ue,We,_e,Ke,Je,Ze].map(h=>h(n)).join(`
`)}
</main>
${Ye(n)}
<nav class="dock" aria-label="${e(i.nav.book)}">
  <a href="#sites">${u("truck",20)}<span>${e(i.nav.sites)}</span></a>
  <a class="primary" href="#book">${u("calendar",20)}<span>${e(i.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Ae({site:n,market:a,markets:t,t:o,url:s}){let i=[["#sites",o.nav.sites],["#rates",o.nav.rates],["#amenities",o.nav.amenities],["#rules",o.nav.rules],["#visit",o.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${s(`${a.id}/`)}">
      ${n.logo?`<img src="${e(j(s,n.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${u("mountain",20)}</span>`}
      <span>${e(n.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([r,c])=>`<a href="${r}">${e(c)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${u("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(se(a))}</span></span></summary>
        <ul>${t.map(r=>`<li><a href="${s(`${r.id}/`)}" hreflang="${e(r.lang)}"${r.id===a.id?' aria-current="true"':""}>${e(r.country)} \xB7 ${e(r.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm hide-sm" href="#book">${e(o.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${u("menu",22)}</summary>
        <nav aria-label="Menu">${[...i,["#book",o.nav.book]].map(([r,c])=>`<a href="${r}">${e(c)}</a>`).join("")}</nav>
      </details>
    </div>
  </div>
</header>`}function Ve({site:n,t:a,L:t,url:o,unit:s}){var r;let i=((r=n.facts)!=null?r:[]).filter(c=>t(c==null?void 0:c.value));return`<section class="hero">
  <img class="hero-img" src="${e(j(o,n.heroImage||"photos/h-hero.webp"))}" alt="" width="1600" height="900" fetchpriority="high">
  <div class="wrap hero-copy">
    ${t(n.heroKicker)?`<p class="kicker">${e(t(n.heroKicker))}</p>`:""}
    <h1>${e(t(n.tagline))}</h1>
    ${t(n.intro)?`<p class="lead">${e(t(n.intro))}</p>`:""}
    <form class="finder" data-finder action="#sites">
      <label><span>${e(a.hero.arrive)}</span><input type="date" name="arrive" data-arrive></label>
      <label><span>${e(a.hero.nights)}</span><input type="number" name="nights" min="1" max="120" value="2" inputmode="numeric"></label>
      <label><span>${e(a.hero.length.replace("{u}",s))}</span><input type="number" name="rigLen" min="0" max="${s==="m"?20:65}" step="${s==="m"?"0.1":"1"}" inputmode="decimal" placeholder="${s==="m"?"10":"32"}"></label>
      <label><span>${e(a.hero.amps)}</span><select name="amps"><option value="">${e(a.hero.anyAmps)}</option><option value="30">30 A</option><option value="50">50 A</option></select></label>
      <button class="btn btn--accent btn--lg" type="submit">${u("search",18)} ${e(a.hero.find)}</button>
    </form>
  </div>
  ${i.length?`<div class="wrap"><ul class="facts">${i.map(c=>{var p;return`<li>${u((p=c.icon)!=null?p:"check",24)}<b>${e(t(c.value))}</b><span>${e(t(c.label))}</span></li>`}).join("")}</ul></div>`:""}
</section>`}function Be(n){let{sites:a,t,L:o,url:s,money:i,cats:r,len:c}=n;if(!a.length)return"";let p=l=>{var g;return String((g=o(l))!=null?g:"").split(`
`).map(f=>f.trim()).filter(Boolean)};return`<section class="section" id="sites" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.sites.kicker)}</p><h2 id="st-title" class="h2">${e(t.sites.title)}</h2><p class="lead">${e(t.sites.text)}</p></div>
    ${r.length>1?`<div class="chips" role="group" aria-label="${e(t.sites.type)}" data-cats><button type="button" class="chip" aria-pressed="true" data-cat="">${e(t.sites.all)}</button>${r.map(l=>`<button type="button" class="chip" aria-pressed="false" data-cat="${e(l.id)}">${e(o(l.name))}</button>`).join("")}</div>`:""}
    <p class="rig-note" data-rig-note data-tpl="${e(t.sites.rigNote)}" hidden><span></span> <button type="button" class="link" data-rig-clear>${e(t.sites.clear)}</button></p>
    <ul class="sites">${a.map(l=>{var g,f,d,b,y,x,M,m,k;return`<li class="site" data-cat="${e(l.category)}" data-site="${e(l.id)}" data-len="${e((g=l.maxLength)!=null?g:"")}" data-amps="${e(((f=l.amps)!=null?f:[]).join(","))}" data-hook="${e(((d=l.hookups)!=null?d:[]).join(","))}">
      <div class="site-img">
        ${l.image?`<img sizes="${B.card}" src="${e(j(s,l.image))}" alt="" width="1000" height="750" loading="lazy">`:""}
        ${o(l.badge)?`<span class="badge">${e(o(l.badge))}</span>`:""}
        <span class="fit" data-fit hidden>${u("check",14)} ${e(t.sites.fits)}</span>
        <span class="fit fit--no" data-nofit hidden>${e(t.sites.noFit)}</span>
      </div>
      <div class="site-body">
        <p class="site-cat">${u((b=Ce[l.category])!=null?b:"tent",14)} ${e((M=o((x=((y=n.catalog.categories)!=null?y:[]).find(v=>v.id===l.category))==null?void 0:x.name))!=null?M:"")}${l.count?` \xB7 ${e(t.sites.count.replace("{n}",l.count))}`:""}</p>
        <h3>${e(o(l.name))}</h3>
        ${o(l.description)?`<p class="muted">${e(o(l.description))}</p>`:""}
        <ul class="specs">
          ${l.maxLength?`<li>${u("ruler",16)} ${e(t.sites.maxLen.replace("{n}",c(l.maxLength)))}</li>`:""}
          ${((m=l.amps)!=null?m:[]).length?`<li>${u("bolt",16)} ${e(l.amps.map(v=>`${v} A`).join(" / "))}</li>`:""}
          ${((k=l.hookups)!=null?k:[]).map(v=>{var w,N;return`<li>${u((w=je[v])!=null?w:"check",16)} ${e((N=t.hook[v])!=null?N:v)}</li>`}).join("")}
          ${l.pullThrough?`<li>${u("route",16)} ${e(t.sites.pull)}</li>`:""}
          ${l.sleeps?`<li>${u("bed",16)} ${e(t.sites.sleeps.replace("{n}",l.sleeps))}</li>`:""}
        </ul>
        ${p(l.features).length?`<ul class="ticks">${p(l.features).map(v=>`<li>${u("check",15)} ${e(v)}</li>`).join("")}</ul>`:""}
        <div class="site-foot">
          <p class="from"><b>${e(i(l.price))}</b><small>${e(t.sites.perNight)}</small>${l.weeklyP||l.monthlyP?`<span class="long">${l.weeklyP?e(t.sites.week.replace("{p}",i(l.weeklyP))):""}${l.weeklyP&&l.monthlyP?" \xB7 ":""}${l.monthlyP?e(t.sites.month.replace("{p}",i(l.monthlyP))):""}</span>`:""}</p>
          <a class="btn btn--primary btn--sm" href="#book" data-pick="${e(l.id)}">${e(t.sites.book)}</a>
        </div>
      </div>
    </li>`}).join("")}</ul>
    <p class="muted center" data-sites-none hidden>${e(t.sites.none)}</p>
  </div>
</section>`}function Ge(n){var d,b,y,x,M;let{sites:a,t,L:o,money:s,rules:i,site:r,fmtDate:c}=n;if(!a.length)return"";let p=i,l=m=>c(`2027-${m}`,{day:"numeric",month:"short"}),g=((d=p.seasons)!=null?d:[]).filter(m=>(m==null?void 0:m.from)&&(m==null?void 0:m.to)),f=[p.extraGuest?t.rates.guestFee.replace("{n}",(b=p.includedGuests)!=null?b:0).replace("{p}",s(p.extraGuest)):"",p.petFee||p.freePets?t.rates.petFee.replace("{f}",(y=p.freePets)!=null?y:0).replace("{p}",s(p.petFee||0)).replace("{m}",(x=p.maxPets)!=null?x:""):"",p.vehicleFee?t.rates.vehicleFee.replace("{n}",(M=p.includedVehicles)!=null?M:0).replace("{p}",s(p.vehicleFee)):"",Number(p.taxPct)?t.rates.tax.replace("{n}",p.taxPct):t.rates.noTax].filter(Boolean);return`<section class="section section--soft" id="rates" aria-labelledby="rt-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.rates.kicker)}</p><h2 id="rt-title" class="h2">${e(t.rates.title)}</h2><p class="lead">${e(t.rates.text)}</p></div>
    <div class="table-wrap"><table class="rates">
      <thead><tr><th scope="col">${e(t.rates.site)}</th><th scope="col" class="num">${e(t.rates.night)}</th><th scope="col" class="num">${e(t.rates.week)}</th><th scope="col" class="num">${e(t.rates.month)}</th></tr></thead>
      <tbody>${a.map(m=>`<tr><th scope="row">${e(o(m.name))}</th><td class="num">${e(s(m.price))}</td><td class="num">${m.weeklyP?e(s(m.weeklyP)):"\u2014"}</td><td class="num">${m.monthlyP?e(s(m.monthlyP)):"\u2014"}</td></tr>`).join("")}</tbody>
    </table></div>
    <div class="rate-notes">
      ${g.length?`<div><h3 class="sub">${u("sun",18)} ${e(t.rates.seasons)}</h3><ul class="plain">${g.map(m=>{var k;return`<li><b>${e((k=o(m.name))!=null?k:"")}</b> ${e(l(m.from))} \u2013 ${e(l(m.to))}: <span class="pct">+${e(m.pct)}%</span></li>`}).join("")}</ul>
      ${p.peakMinNights?`<p class="muted">${e(t.rates.peakMin.replace("{n}",p.peakMinNights))}</p>`:""}</div>`:""}
      <div><h3 class="sub">${u("card",18)} ${e(t.rates.fees)}</h3><ul class="plain">${f.map(m=>`<li>${e(m)}</li>`).join("")}</ul>
      ${o(r.refund)?`<p class="muted">${e(o(r.refund))}</p>`:""}</div>
    </div>
  </div>
</section>`}function Oe({site:n,t:a,L:t}){var s;let o=((s=n.amenities)!=null?s:[]).filter(i=>t(i==null?void 0:i.title));return o.length?`<section class="section section--ink" id="amenities" aria-labelledby="am-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.amen.kicker)}</p><h2 id="am-title" class="h2">${e(a.amen.title)}</h2></div>
    <ul class="safe">${o.map(i=>{var r;return`<li>${u((r=i.icon)!=null?r:"check",28)}<b>${e(t(i.title))}</b>${t(i.text)?`<p>${e(t(i.text))}</p>`:""}</li>`}).join("")}</ul>
  </div>
</section>`:""}function Ie({site:n,t:a,L:t,rules:o}){var r;let s=String((r=t(n.rules))!=null?r:"").split(`
`).map(c=>c.trim()).filter(Boolean),i=[[o.checkIn,a.rules.checkIn,"calendar"],[o.checkOut,a.rules.checkOut,"clock"],[o.quiet,a.rules.quiet,"moon"]].filter(([c])=>c);return!s.length&&!i.length?"":`<section class="section" id="rules" aria-labelledby="ru-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.rules.kicker)}</p><h2 id="ru-title" class="h2">${e(a.rules.title)}</h2></div>
    ${i.length?`<ul class="times">${i.map(([c,p,l])=>`<li>${u(l==="moon"?"star":l,22)}<span>${e(p)}</span><b>${e(c)}</b></li>`).join("")}</ul>`:""}
    ${s.length?`<ul class="rules">${s.map(c=>`<li>${u("check",16)} ${e(c)}</li>`).join("")}</ul>`:""}
  </div>
</section>`}function He({site:n,t:a,L:t,url:o}){var i;let s=String((i=t(n.checklist))!=null?i:"").split(`
`).map(r=>r.trim()).filter(Boolean);return s.length?`<section class="section section--soft" id="checklist" aria-labelledby="ck-title">
  <div class="wrap pack">
    <img sizes="${B.wide}" src="${e(j(o,"photos/p-pack.webp"))}" alt="" width="1000" height="750" loading="lazy">
    <div>
      <p class="kicker">${e(a.pack.kicker)}</p>
      <h2 id="ck-title" class="h2">${e(a.pack.title)}</h2>
      <p class="lead">${e(a.pack.text)}</p>
      <ul class="checklist" data-packing>${s.map((r,c)=>`<li><label><input type="checkbox" data-i="${c}"> <span>${e(r)}</span></label></li>`).join("")}</ul>
      <p class="pack-meta"><span data-pack-count data-tpl="${e(a.pack.count)}">${e(a.pack.count.replace("{a}",0).replace("{b}",s.length))}</span>
        <button type="button" class="link" data-print>${u("doc",16)} ${e(a.pack.print)}</button></p>
    </div>
  </div>
</section>`:""}function Ue({site:n,t:a,L:t,dist:o}){var i;let s=((i=n.nearby)!=null?i:[]).filter(r=>t(r==null?void 0:r.name));return s.length?`<section class="section" id="nearby" aria-labelledby="nb-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.near.kicker)}</p><h2 id="nb-title" class="h2">${e(a.near.title)}</h2></div>
    <ul class="near">${s.map(r=>`<li><span class="dist">${u("pin",16)} ${e(o(r.miles))}</span><b>${e(t(r.name))}</b>${t(r.text)?`<p>${e(t(r.text))}</p>`:""}</li>`).join("")}</ul>
  </div>
</section>`:""}function We({site:n,t:a,url:t}){var s;let o=((s=n.album)!=null?s:[]).filter(i=>i==null?void 0:i.image);return o.length?`<section class="section section--soft" aria-labelledby="al-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.album.kicker)}</p><h2 id="al-title" class="h2">${e(a.album.title)}</h2></div>
    <ul class="album" data-album>${o.map((i,r)=>`<li class="${r>=ve?"is-more":""}"><a href="${e(j(t,i.image))}" data-zoom="${r}"><img sizes="${B.card}" src="${e(j(t,i.image))}" alt="" width="900" height="900" loading="lazy"></a></li>`).join("")}</ul>
    ${o.length>ve?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(a.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(a.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(a.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(a.album.prev)}">${u("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(a.album.next)}">${u("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function _e({site:n,t:a,L:t,lang:o}){let s=de(n,a,o,"btn btn--line"),i=he(n);return n.showReviews===!1||!i.length&&!s?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${me(i,o,"reviews",r=>`<figure class="review">
      <p class="stars" aria-label="${e(r.rating)}/5">${Array.from({length:5},(c,p)=>`<span class="${p<r.rating?"on":""}">${u("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(r.text))}</blockquote>
      <figcaption>${e(r.name)}${t(r.bought)?`<small>${e(t(r.bought))}</small>`:""}${ue(r,o)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}var R=(n,a,t,o,s)=>`<div class="field"><span id="${n}-l">${e(a)}</span><div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212">${u("minus",16)}</button><input name="${n}" type="number" min="${o}" max="${s}" value="${t}" inputmode="numeric" aria-labelledby="${n}-l"><button type="button" data-d="1" aria-label="+">${u("plus",16)}</button></div></div>`;function Ke(n){var w,N,P,S;let{site:a,t,L:o,sites:s,addons:i,rules:r,money:c,channels:p,gform:l,market:g,unit:f}=n;if(!s.length)return"";let d=t.book,b=(w=a.contact)!=null?w:{},y=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",x=t.orderText.replace(/\{\w+\}/g,"\u2026"),M=h=>p.map(($,C)=>{var q;return`<button type="submit" class="btn ${h!=null?h:C?"btn--line":"btn--accent"}" data-channel="${e($)}" data-href="${e(H($,b,x))}">${u($,18)} ${e($==="phone"?d.call:d.send.replace("{channel}",(q=t.via[$])!=null?q:$))}</button>`}).join(""),m=s.map(h=>{var $,C;return{id:h.id,cat:h.category,nightly:h.price,weekly:h.weeklyP||0,monthly:h.monthlyP||0,len:Number(h.maxLength)||0,amps:($=h.amps)!=null?$:[],hook:(C=h.hookups)!=null?C:[]}}),k={seasons:(N=r.seasons)!=null?N:[],minNights:r.minNights,peakMinNights:r.peakMinNights,includedGuests:r.includedGuests,extraGuest:r.extraGuest,freePets:r.freePets,petFee:r.petFee,maxPets:r.maxPets,includedVehicles:r.includedVehicles,vehicleFee:r.vehicleFee,taxPct:r.taxPct,depositNights:r.depositNights},v=Number(r.depositNights)||0;return`<section class="section section--ink" id="book" aria-labelledby="bk-title">
  <div class="wrap reg">
    <div class="reg-copy">
      <p class="kicker">${e(d.kicker)}</p>
      <h2 id="bk-title" class="h2">${e(d.title)}</h2>
      <p class="lead">${e(d.text)}</p>
      <ul class="reg-points">
        ${v?`<li>${u("card",18)} ${e(d.depositNote.replace("{n}",v))}</li>`:""}
        ${r.checkIn?`<li>${u("clock",18)} ${e(d.timesNote.replace("{a}",r.checkIn).replace("{b}",(P=r.checkOut)!=null?P:""))}</li>`:""}
        <li>${u("refresh",18)} ${e(o(a.refund)||d.refund)}</li>
      </ul>
    </div>
    <form class="form" data-book novalidate${y} data-text="${e(t.orderText)}" data-market="${e(`${g.id.toUpperCase()} \xB7 ${g.currency}`)}" data-sites='${e(JSON.stringify(m))}' data-rules='${e(JSON.stringify(k))}' data-currency="${e(g.currency)}" data-lang="${e(g.lang)}" data-unit="${e(f)}">
      <div class="order-fields">
        <label class="field"><span>${e(d.site)} *</span><select name="product" data-site-sel required>${s.map(h=>`<option value="${e(h.id)}">${e(o(h.name))} \xB7 ${e(c(h.price))}</option>`).join("")}</select></label>
        <div class="row2">
          <label class="field"><span>${e(d.arrive)} *</span><input type="date" name="arrive" required data-arrive></label>
          ${R("nights",d.nights,2,1,120)}
        </div>
        <p class="hint" data-checkout data-tpl="${e(d.checkout)}"></p>
        <p class="hint hint--warn" data-min-note data-tpl="${e(d.minWarn)}" hidden></p>
        <div class="row3">
          ${R("adults",d.adults,2,1,10)}
          ${R("kids",d.kids,0,0,10)}
          ${R("pets",d.pets,0,0,Number(r.maxPets)||5)}
        </div>
        <div class="row2" data-rig-row>
          <label class="field"><span>${e(d.rig)}</span><select name="rig">${["motorhome","trailer","fifth","van","none"].map(h=>`<option value="${h}">${e(t.rig[h])}</option>`).join("")}</select></label>
          <label class="field"><span>${e(d.length.replace("{u}",f))}</span><input name="rigLen" type="number" min="0" max="${f==="m"?20:65}" step="${f==="m"?"0.1":"1"}" inputmode="decimal"></label>
        </div>
        <p class="hint hint--warn" data-fit-note data-tpl="${e(d.fitWarn)}" hidden></p>
        ${R("vehicles",d.vehicles,0,0,3)}
        ${i.length?`<fieldset class="field"><legend>${e(d.addons)}</legend><div class="addons">${i.map(h=>`<label class="check"><input type="checkbox" name="addon" value="${e(o(h.name))}" data-price="${h.price}" data-per="${h.per==="night"?"night":"stay"}"> <span>${e(o(h.name))}</span><b>+ ${e(c(h.price))}${h.per==="night"?` <small>${e(d.perNight)}</small>`:""}</b></label>`).join("")}</div></fieldset>`:""}
        <div class="row2">
          <label class="field"><span>${e(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
        </div>
        <label class="field"><span>${e(d.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
        <label class="field"><span>${e(d.note)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(d.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <dl class="sum" data-tpl-m="${e(d.lineMonth)}" data-tpl-w="${e(d.lineWeek)}" data-tpl-n="${e(d.lineNight)}">
          <div><dt data-s-base-l>\u2014</dt><dd data-s-base>\u2014</dd></div>
          <div data-s-season-row hidden><dt data-s-season-l data-tpl="${e(d.seasonLine)}"></dt><dd data-s-season></dd></div>
          <div data-s-guests-row hidden><dt>${e(d.guestsLine)}</dt><dd data-s-guests></dd></div>
          <div data-s-pets-row hidden><dt>${e(d.petsLine)}</dt><dd data-s-pets></dd></div>
          <div data-s-veh-row hidden><dt>${e(d.vehLine)}</dt><dd data-s-veh></dd></div>
          <div data-s-add-row hidden><dt>${e(d.addons)}</dt><dd data-s-add></dd></div>
          <div data-s-tax-row hidden><dt>${e(d.taxLine.replace("{n}",(S=r.taxPct)!=null?S:0))}</dt><dd data-s-tax></dd></div>
          <div class="sum-total"><dt>${e(d.total)}</dt><dd data-s-total>\u2014</dd></div>
          ${v?`<div class="sum-dep"><dt>${e(d.deposit)}</dt><dd data-s-dep>\u2014</dd></div>`:""}
        </dl>
        <p class="form-err" data-err hidden>${e(d.required)}</p>
        <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${u("calendar",18)} ${e(d.submit)}</button>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${u(l?"check":"arrow",22)} ${e(l?d.done:d.stepTitle)}</p>
        <p>${e(l?d.doneText:d.stepText)}</p>
        <div class="buy">${M(l?"btn--line":void 0)}</div>
        ${l?"":`<button type="button" class="link back" data-edit>${e(d.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Je({site:n,t:a,L:t}){var s;let o=((s=n.faq)!=null?s:[]).filter(i=>t(i==null?void 0:i.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${o.map((i,r)=>`<details${r===0?" open":""}><summary>${e(t(i.q))}</summary><p>${e(t(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ze({site:n,t:a,L:t,channels:o}){var c,p,l;let s=(c=n.contact)!=null?c:{},i=encodeURIComponent((p=s.mapQuery)!=null?p:t(s.address)),r=g=>g.length===7?a.visit.everyDay:re(g,a.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(a.visit.title)}</h2>
      ${t(s.address)?`<p class="addr">${u("pin",18)} <span>${e(t(s.address))}</span></p>`:""}
      ${t(n.directions)?`<p class="addr">${u("route",18)} <span>${e(t(n.directions))}</span></p>`:""}
      ${ce(n,a)}
      ${((l=n.hours)!=null?l:[]).length?`<p class="sub">${e(a.visit.office)}</p><table class="hours"><tbody>${n.hours.map(g=>`<tr><th scope="row">${e(r(g.days))}</th><td>${e(g.open)} \u2013 ${e(g.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${i}" target="_blank" rel="noopener">${e(a.visit.directions)} ${u("arrow",16)}</a>
        ${o.map(g=>{var f;return`<a class="btn btn--line" href="${e(H(g,s))}" ${ie(g)}>${u(g,18)} ${e((f=a.via[g])!=null?f:g)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ye({site:n,t:a,L:t,market:o}){var r,c;let s=(r=n.contact)!=null?r:{},i=Object.entries((c=n.social)!=null?c:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(n.name)}</p><p class="muted">${e(t(n.tagline))}</p></div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${s.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${L(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${t(s.address)?`<li>${e(t(s.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${i.map(([p,l])=>`<li><a href="${e(l)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${n.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(n.name)}</span>${ge(n,a,o.lang)}</div>
</footer>`}function Qe({site:n,market:a,L:t,abs:o,sites:s,rules:i}){var c,p;let r=(c=n.contact)!=null?c:{};return{"@context":"https://schema.org","@type":"Campground",name:n.name,url:o(`${a.id}/`),description:t(n.intro),image:o(V(n.heroImage||"photos/h-hero.webp")),telephone:r.phone,email:r.email,address:{"@type":"PostalAddress",streetAddress:t(r.address)},checkinTime:i.checkIn,checkoutTime:i.checkOut,petsAllowed:Number(i.maxPets)>0,amenityFeature:((p=n.amenities)!=null?p:[]).map(l=>t(l.title)).filter(Boolean).map(l=>({"@type":"LocationFeatureSpecification",name:l,value:!0})),makesOffer:s.map(l=>({"@type":"Offer",price:l.price,priceCurrency:a.currency,name:t(l.name),description:t(l.description)}))}}var Xe=({site:n,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:n.faq.filter(t=>a(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:a(t.q),acceptedAnswer:{"@type":"Answer",text:a(t.a)}}))});export{ht as fitsRig,mt as renderSite,Le as seasonPct,ut as stayQuote};
