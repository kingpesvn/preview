var he={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>he[a]);function I(t,a,n="vi"){var r,o,s;return t==null?"":typeof t!="object"?String(t):(s=(o=(r=t[a])!=null?r:t[n])!=null?o:Object.values(t)[0])!=null?s:""}var ue={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},U=t=>{var a;return(a=ue[t])!=null?a:"en-US"};function me(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function q(t,a){var r,o;if(a.default)return t.basePrice;let n=(o=(r=t.prices)==null?void 0:r[a.id])!=null?o:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:me(t.basePrice*a.rate,a.rounding)}var ge=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function K(t,a){let n={style:"currency",currency:a.currency};return ge.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(U(a.lang),n).format(t)}function J(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var A=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,R=(t,a)=>{let n=A(a);return n==null?a:t(n)},E=(t="")=>String(t).replace(/\D/g,"");function V(t,a,n=""){switch(t){case"phone":return`tel:${E(a.phone)}`;case"zalo":return`https://zalo.me/${E(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${E(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var W=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,fe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Z(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[o,s]of a.searchParams){if(!/^entry\.\d+$/.test(o))continue;let i=s.trim().replace(/^\{|\}$/g,"").toLowerCase();fe.includes(i)&&(r[i]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var O={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ve={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=ve[t])!=null?r:""}</svg>`},F=[1,2,3,4,5,6,0],be=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function X(t,a){let n=t.map(o=>F.indexOf(o)).sort((o,s)=>o-s);return n.every((o,s)=>s===0||o===n[s-1]+1)&&n.length>2?`${a[F[n[0]]]} \u2013 ${a[F[n.at(-1)]]}`:n.map(o=>a[F[o]]).join(", ")}var Q=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>be[n]),opens:a.open,closes:a.close}));function ee(t){var n,r;return(r=(n=new Intl.NumberFormat(U(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var H=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ae=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,_=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},Y={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ye=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,$e=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ye.test(n.hostname)?n.href:""}catch{return""}},te=(t,a,n,r="btn btn--line")=>{var i;let o=$e(t);if(!o)return"";let s=typeof a.reviews=="object"&&((i=a.reviews)==null?void 0:i.google)||Y[n]||Y.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${f("star",16)} ${e(s)}</a></p>`},G={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ne={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},re=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function oe(t,a){var s,i,d;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((d=ne[a])!=null?d:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(o)}</time>`}function ke(t,a){var i,d;let n=t.filter(h=>h.rating>=1&&h.rating<=5);if(n.length<2)return"";let r=n.reduce((h,g)=>h+Number(g.rating),0)/n.length,o=(i=G[a])!=null?i:G.en,s=new Intl.NumberFormat((d=ne[a])!=null?d:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(t.length)))}</span></p>`}function se(t,a,n,r){var i;if(!t.length)return"";let o=(i=G[a])!=null?i:G.en,s=d=>`<button type="button" class="rv-btn" data-rv-${d} aria-label="${e(d==="prev"?o.prev:o.next)}">${f("arrow",18,d==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ke(t,a)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${xe}`}var xe=`<style>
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
upd()}})()<\/script>`;var ie=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function le({site:t,markets:a,url:n,abs:r}){var i;let o=(i=a.find(d=>d.default))!=null?i:a[0],s=a.map(d=>({id:d.id,lang:d.lang,country:d.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${a.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${r(`${d.id}/`)}">`).join(`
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
<body><p>${a.map(d=>`<a href="${n(`${d.id}/`)}">${e(d.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Me="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Nunito+Sans:wght@400;600;700;800&display=swap",ce=8,de=["eggless","nutFree","lessSweet"],we=()=>new Date().toISOString().slice(0,10),pe=(t,a)=>{let n=new Date(`${t}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)};function De(t,a){var n;return((n=t.products)!=null?n:[]).map(r=>{var o;return{...r,variants:((o=r.variants)!=null?o:[]).map(s=>({...s,price:q(s,a)})).filter(s=>s.price!=null)}}).filter(r=>r.variants.length>0).map(r=>({...r,from:Math.min(...r.variants.map(o=>o.price))}))}function Se(t,a){var r,o;let n=(t!=null?t:[]).filter(s=>Number(s==null?void 0:s.serves)>0).sort((s,i)=>s.serves-i.serves);return(o=(r=n.find(s=>s.serves>=a))!=null?r:n[n.length-1])!=null?o:null}function ze(t,a,n=[],r=[]){let o=pe(t,Math.max(0,Number(a)||0));for(let s=0;s<60;s++){let i=new Date(`${o}T12:00:00Z`).getUTCDay();if(!n.includes(i)&&!r.includes(o))return o;o=pe(o,1)}return o}function ea({site:t,catalog:a,i18n:n,template:r,basePath:o="/",siteUrl:s=t.domain}){var $,b,m,S,z,N,P,D;let i=J(o),d=y=>new URL(i(y),s).href,h=a.markets,g=Z(t.orderForm),l=g&&!g.error?g:null,p=[];for(let y of h){let c=y.lang,v=(b=($=n[c])!=null?$:n.en)!=null?b:n.vi,T=w=>I(w,c,"en"),j=De(a,y),C=(S=(m=t.orderChannels)==null?void 0:m[y.id])!=null?S:["phone"],L=w=>K(w,y),u={...(z=t.contact)!=null?z:{},...(P=(N=t.branches)==null?void 0:N[y.id])!=null?P:{}},x=((D=t.shipping)!=null?D:[]).filter(w=>{var M;return(w==null?void 0:w.id)&&(!((M=w.markets)!=null&&M.length)||w.markets.includes(y.id))}).map(w=>{var M,B;return{...w,price:(B=q((M=w.fee)!=null?M:{basePrice:0},y))!=null?B:0,free:w.freeOver?q(w.freeOver,y):null}}),k={site:t,catalog:a,market:y,markets:h,lang:c,t:v,L:T,url:i,abs:d,channels:C,money:L,items:j,template:r,gform:l,ships:x,contact:u};p.push({path:`${y.id}/index.html`,html:Ne(k)})}return p.push({path:"index.html",html:le({site:t,markets:h,url:i,abs:d})}),p}function Ne(t){var N,P,D,y,c,v,T,j,C,L,u,x;let{site:a,market:n,markets:r,lang:o,t:s,L:i,url:d,abs:h,channels:g}=t,l=`${a.name} \xB7 ${i(a.tagline)}`,p=(N=a.theme)!=null?N:{},$=["primary","ink","bg","surface","soft","accent"].filter(k=>p[k]).map(k=>`--${k}:${p[k]}`).join(";"),b=(P=r.find(k=>k.default))!=null?P:r[0],m=r.map(k=>({id:k.id,lang:k.lang,country:k.country,currency:k.currency,href:d(`${k.id}/`)})),S=t.contact,z=a.heroImage||((D=t.items[0])==null?void 0:D.image);return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(l)}</title>
<meta name="description" content="${e(i(a.intro))}">
<link rel="canonical" href="${h(`${n.id}/`)}">
${r.map(k=>`<link rel="alternate" hreflang="${e(k.lang)}-${e(k.country)}" href="${h(`${k.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${h(`${b.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(l)}">
<meta property="og:description" content="${e(i(a.intro))}">
<meta property="og:url" content="${h(`${n.id}/`)}">
${z?`<meta property="og:image" content="${e(h(A(z)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((y=p.primary)!=null?y:"#7A3B4E")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Me}">
<link rel="stylesheet" href="${d("assets/style.css")}">
<style>:root{${$}}</style>
${W(Be(t))}${((c=a.faq)!=null?c:[]).length?W(Fe(t)):""}
<script src="${d("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(m))}' data-copied="${e(s.copied)}" data-wa="${e(E((v=S.whatsapp)!=null?v:""))}" data-email="${e((T=S.email)!=null?T:"")}" data-tz="${e((L=(C=(j=a.timezones)==null?void 0:j[n.id])!=null?C:a.timezone)!=null?L:"America/Los_Angeles")}" data-store="kp-cake-${e(String((u=a.name)!=null?u:"").toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-"))}-${e(n.id)}">
<a class="skip" href="#main">${e(s.skip)}</a>
${ae(s)}
${i(a.announcement)?`<p class="announce">${e(i(a.announcement))}</p>`:""}
${Pe(t)}
<main id="main">
${[Te,je,Ce,Le,qe,Re,Ee,Ae,Ve].map(k=>k(t)).join(`
`)}
</main>
${Oe(t)}
<nav class="dock" aria-label="${e(s.nav.cart)}">
  <a href="${e(V(g[0],S))}" ${H(g[0])}>${f(g[0],20)}<span>${e((x=s.via[g[0]])!=null?x:g[0])}</span></a>
  <a class="primary" href="#cart">${f("bag",20)}<span>${e(s.nav.cart)}</span><b class="count" data-count hidden>0</b></a>
</nav>
</body>
</html>
`}function Pe({site:t,market:a,markets:n,t:r,url:o}){let s=[["#shop",r.nav.shop],["#design",r.nav.design],["#care",r.nav.care],["#visit",r.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${o(`${a.id}/`)}">
      ${t.logo?`<img src="${e(R(o,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${f("gift",20)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${s.map(([i,d])=>`<a href="${i}">${e(d)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(r.market.label)}">${f("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(ee(a))}</span></span></summary>
        <ul>${n.map(i=>`<li><a href="${o(`${i.id}/`)}" hreflang="${e(i.lang)}"${i.id===a.id?' aria-current="true"':""}>${e(i.country)} \xB7 ${e(i.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--primary btn--sm" href="#cart" aria-label="${e(r.nav.cart)}">${f("bag",16)} <span class="hide-sm">${e(r.nav.cart)}</span> <b class="count" data-count hidden>0</b></a>
      <details class="mnav">
        <summary aria-label="${e(r.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${s.map(([i,d])=>`<a href="${i}">${e(d)}</a>`).join("")}<a href="#cart">${e(r.nav.cart)}</a></nav>
      </details>
    </div>
  </div>
</header>`}function Te(t){var b,m,S,z,N,P,D,y;let{site:a,market:n,t:r,L:o,url:s,money:i}=t,d=(b=a.calendar)!=null?b:{},h=Number(d.leadDays)||2,g=ze(we(),h,(m=a.closedDays)!=null?m:[],(S=d.booked)!=null?S:[]),l=c=>new Intl.DateTimeFormat(n.lang,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(`${c}T00:00:00Z`)),p=((N=(z=a.cake)==null?void 0:z.sizes)!=null?N:[]).filter(c=>o(c==null?void 0:c.label)&&Number(c.serves)>0).map(c=>({...c,price:q(c,n)})).filter(c=>c.price!=null),$=(c,v)=>c?`<div class="b-tile b-img ${v}"><img src="${e(R(s,c))}" alt="" width="1024" height="768"${v==="b-img1"?' fetchpriority="high"':' loading="lazy"'}></div>`:"";return`<section class="hero">
  <div class="wrap bento">
    <div class="b-tile b-main">
      ${o(t.contact.kicker)||o(a.heroKicker)?`<p class="kicker">${e(o(t.contact.kicker)||o(a.heroKicker))}</p>`:""}
      <h1>${e(o(a.tagline))}</h1>
      <p class="lead">${e(o(a.intro))}</p>
      <div class="actions"><a class="btn btn--primary btn--lg" href="#design">${f("gift",18)} ${e(r.hero.design)}</a><a class="btn btn--line btn--lg" href="#shop">${e(r.hero.shop)}</a></div>
    </div>
    <div class="b-tile b-count" data-next data-lead="${h}" data-closed='${e(JSON.stringify((P=a.closedDays)!=null?P:[]))}' data-booked='${e(JSON.stringify((D=d.booked)!=null?D:[]))}'>
      <p class="b-label">${f("calendar",16)} ${e(r.hero.nextLabel)}</p>
      <p class="b-big"><b data-next-date>${e(l(g))}</b></p>
      <p class="b-sub">${e(r.hero.lead.replace("{n}",h))}</p>
    </div>
    ${p.length?`<div class="b-tile b-deadline b-sizes">
      <p class="b-label">${f("users",16)} ${e(r.hero.sizesLabel)}</p>
      <ul class="serve-list">${p.slice(0,4).map(c=>`<li><b>${e(o(c.label))}</b><span>${e(r.hero.serves.replace("{n}",c.serves))}</span><em>${e(i(c.price))}</em></li>`).join("")}</ul>
    </div>`:""}
    ${$(a.heroImage,"b-img1")}
    ${$(a.heroImage2,"b-img2")}
    <div class="b-tile b-open">
      ${_(a,r)}
      <ul class="ticks">${((y=a.promises)!=null?y:[]).slice(0,3).filter(c=>o(c==null?void 0:c.title)).map(c=>{var v;return`<li>${f((v=c.icon)!=null?v:"check",16)} ${e(o(c.title))}</li>`}).join("")}</ul>
    </div>
  </div>
</section>`}function je(t){var g;let{catalog:a,items:n,t:r,L:o,url:s,money:i}=t;if(!n.length)return"";let d=((g=a.categories)!=null?g:[]).filter(l=>n.some(p=>p.category===l.id)),h=(l,p)=>{var $;return(($=l.tags)!=null?$:[]).includes(p)};return`<section class="section" id="shop" aria-labelledby="shop-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(r.shop.kicker)}</p><h2 id="shop-title" class="h2">${e(r.shop.title)}</h2></div><p class="lead">${e(r.shop.text)}</p></div>
    <form class="chips" data-chips onsubmit="return false">
      <div class="chip-row" role="group" aria-label="${e(r.shop.type)}">
        <label class="chip"><input type="radio" name="cat" value="" checked><span>${e(r.shop.all)} <small>${n.length}</small></span></label>
        ${d.map(l=>`<label class="chip"><input type="radio" name="cat" value="${e(l.id)}"><span>${e(o(l.name))} <small>${n.filter(p=>p.category===l.id).length}</small></span></label>`).join("")}
      </div>
      <div class="chip-row chip-row--tags" role="group" aria-label="${e(r.shop.prefs)}">
        ${de.map(l=>`<label class="chip chip--tag"><input type="checkbox" name="tag" value="${l}"><span>${e(r.tags[l])}</span></label>`).join("")}
      </div>
    </form>
    <ul class="pgrid" data-grid>${n.map(l=>{var p,$;return`<li class="pcard${l.feature?" is-feature":""}" id="p-${e(l.id)}" data-lead="${Number(l.lead)||0}" data-cat="${e(l.category)}" data-tags="${e(de.filter(b=>h(l,b)).join(" "))}">
      <div class="pimg">${l.image?`<img sizes="${l.feature?(p=O.wide)!=null?p:O.card:O.card}" src="${e(R(s,l.image))}" alt="${e(o(l.name))}" width="600" height="450" loading="lazy">`:""}${o(l.badge)?`<span class="tag">${e(o(l.badge))}</span>`:""}</div>
      <div class="pbody">
        <h3>${e(o(l.name))}</h3>
        <p class="desc">${e(o(l.description))}</p>
        <ul class="ptags">${(($=l.tags)!=null?$:[]).filter(b=>r.tagShort[b]).map(b=>`<li class="t-${e(b)}">${e(r.tagShort[b])}</li>`).join("")}${o(l.keep)?`<li class="t-keep">${f("clock",12)} ${e(o(l.keep))}</li>`:""}</ul>
        <div class="buy-row" data-item="${e(l.id)}">
          ${l.variants.length>1?`<select class="var" data-var aria-label="${e(o(l.name))}">${l.variants.map((b,m)=>`<option value="${m}">${e(o(b.label))}${b.serves?` (${e(r.hero.serves.replace("{n}",b.serves))})`:""} \xB7 ${e(i(b.price))}</option>`).join("")}</select>`:`<p class="vlabel">${e(o(l.variants[0].label))}${l.variants[0].serves?` \xB7 ${e(r.hero.serves.replace("{n}",l.variants[0].serves))}`:""}</p>`}
          <div class="row-end">
            <b class="price" data-price-out>${e(i(l.variants[0].price))}</b>
            <button type="button" class="btn btn--primary btn--sm" data-add>${f("plus",16)} <span data-add-label data-added="${e(r.shop.added)}">${e(r.shop.add)}</span></button>
          </div>
        </div>
      </div>
    </li>`}).join("")}</ul>
    <p class="empty" data-empty hidden>${e(r.shop.empty)}</p>
  </div>
</section>`}function Ce(t){var y,c,v,T,j,C,L;let{site:a,market:n,t:r,L:o,money:s}=t,i=(y=a.cake)!=null?y:{},d=u=>{var x;return u!=null&&u.add&&(x=q(u.add,n))!=null?x:0},h=((c=i.sizes)!=null?c:[]).filter(u=>(u==null?void 0:u.id)&&o(u.label)).map(u=>({id:u.id,n:o(u.label),serves:Number(u.serves)||0,tiers:Number(u.tiers)||1,p:q(u,n)})).filter(u=>u.p!=null),g=u=>(u!=null?u:[]).filter(x=>(x==null?void 0:x.id)&&o(x.label)).map(x=>({id:x.id,n:o(x.label),text:o(x.text),p:d(x),lead:Number(x.lead)||0})),l=g(i.flavors),p=g(i.fillings),$=g(i.finishes),b=g(i.decor);if(!h.length||!l.length||!$.length)return"";let m=r.builder,S=Number(i.messageMax)||30,z=u=>u?` +${s(u)}`:"",N={sizes:h,flavors:l,fillings:p,finishes:$,decor:b,lead:Number((v=a.calendar)==null?void 0:v.leadDays)||2,closed:(T=a.closedDays)!=null?T:[],booked:(C=(j=a.calendar)==null?void 0:j.booked)!=null?C:[]},P=(L=Se(h,Number(i.guests)||12))!=null?L:h[0],D=(u,x,k,w)=>x.map((M,B)=>`<label class="opt ${k}"><input type="radio" name="${u}" value="${e(M.id)}"${(w?M.id===w:!B)?" checked":""}><span><b>${e(M.n)}</b>${M.text?`<small>${e(M.text)}</small>`:""}<em>${M.serves?e(r.hero.serves.replace("{n}",M.serves))+" \xB7 "+e(s(M.p)):e(M.p?`+${s(M.p)}`:m.included)}${M.lead?` \xB7 ${e(m.leadPlus.replace("{n}",M.lead))}`:""}</em></span></label>`).join("");return`<section class="section section--soft" id="design" aria-labelledby="design-title">
  <script type="application/json" id="kp-cake">${JSON.stringify(N).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(m.kicker)}</p><h2 id="design-title" class="h2">${e(m.title)}</h2></div><p class="lead">${e(m.text)}</p></div>
    <form class="tray builder" data-builder onsubmit="return false">
      <div class="tray-left b-tile">
        <div class="guests"><label for="guests">${f("users",18)} ${e(m.guests)}</label><input id="guests" type="number" name="guests" min="1" max="300" value="${Number(i.guests)||12}" inputmode="numeric" data-guests><p class="small" data-reco data-tpl="${e(m.reco)}" data-big="${e(m.tooMany)}"></p></div>
        <fieldset class="opts"><legend>${e(m.size)}</legend><div class="grid2">${D("size",h,"opt--card",P.id)}</div></fieldset>
        <div class="row-2">
          <label><span>${e(m.flavor)}</span><select name="flavor">${l.map(u=>`<option value="${e(u.id)}">${e(u.n)}${e(z(u.p))}</option>`).join("")}</select></label>
          ${p.length?`<label><span>${e(m.filling)}</span><select name="filling">${p.map(u=>`<option value="${e(u.id)}">${e(u.n)}${e(z(u.p))}</option>`).join("")}</select></label>`:""}
        </div>
        <fieldset class="opts"><legend>${e(m.finish)}</legend><div class="grid3">${D("finish",$,"opt--card")}</div></fieldset>
        ${b.length?`<fieldset class="opts"><legend>${e(m.decor)}</legend><div class="grid3">${D("decor",b,"opt--card")}</div></fieldset>`:""}
        <label class="msg"><span>${e(m.message)} <small data-msg-count>0/${S}</small></span><input name="message" maxlength="${S}" placeholder="${e(m.messageHint)}" data-msg></label>
      </div>
      <div class="tray-right b-tile">
        <p class="tray-h">${e(m.summary)}</p>
        <div class="cake-pic" aria-hidden="true" data-cake-pic><i></i><i></i><i></i><span data-cake-msg></span></div>
        <dl class="sum" data-cake-sum>
          <div><dt data-l-size>\u2014</dt><dd data-p-size>\u2014</dd></div>
          <div><dt>${e(m.extras)}</dt><dd data-p-extra>\u2014</dd></div>
          <div class="sum-total"><dt>${e(m.total)}</dt><dd data-p-total>\u2014</dd></div>
        </dl>
        <p class="b-sub small" data-cake-date data-tpl="${e(m.earliest)}"></p>
        <button type="button" class="btn btn--primary btn--lg btn--full" data-cake-add data-added="${e(r.shop.added)}">${f("bag",18)} <span>${e(m.add)}</span></button>
        <noscript><p class="small">${e(m.noJs)}</p></noscript>
      </div>
    </form>
  </div>
</section>`}function Le(t){var N,P,D,y;let{site:a,items:n,t:r,L:o,money:s,channels:i,gform:d,market:h,ships:g}=t,l=r.cart,p=r.book,$=n.map(c=>({id:c.id,name:o(c.name),lead:Number(c.lead)||0,v:c.variants.map(v=>({label:o(v.label),p:v.price}))})),b=Number(a.deposit)||0,m=r.orderText.replace(/\{\w+\}/g,"\u2026"),S=d?` data-gform="${e(d.action)}" data-gmap='${e(JSON.stringify(d.fields))}'`:"",z=c=>i.map((v,T)=>{var j;return`<button type="submit" class="btn ${c!=null?c:T?"btn--line":"btn--primary"} btn--lg" data-channel="${e(v)}" data-href="${e(V(v,t.contact,m))}">${f(v,18)} ${e(v==="phone"?p.call:p.send.replace("{channel}",(j=r.via[v])!=null?j:v))}</button>`}).join("");return`<section class="section section--soft" id="cart" aria-labelledby="cart-title">
  <script type="application/json" id="kp-items">${JSON.stringify($).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap quote">
    <div class="q-list">
      <p class="kicker">${e(l.kicker)}</p>
      <h2 id="cart-title" class="h2">${e(l.title)}</h2>
      <ul class="q-items" data-q-items></ul>
      <p class="q-empty" data-q-empty>${f("bag",18)} ${e(l.empty)} <a class="link" href="#shop">${e(l.browse)}</a></p>
      ${g.length?`<fieldset class="opts"><legend>${f("truck",16)} ${e(l.ship)}</legend><div class="col">${g.map((c,v)=>{var T;return`<label class="opt opt--wide"><input type="radio" name="ship" value="${e(c.id)}" form="order-form" data-fee="${c.price}" data-free="${(T=c.free)!=null?T:""}"${v?"":" checked"}><span><b>${e(o(c.label))}</b><em>${c.price?e(s(c.price)):e(l.freeShip)}${c.free!=null?` \xB7 ${e(l.freeOver.replace("{price}",s(c.free)))}`:""}${o(c.days)?` \xB7 ${e(o(c.days))}`:""}</em></span></label>`}).join("")}</div></fieldset>`:""}
      <dl class="sum">
        <div><dt>${e(l.subtotal)}</dt><dd data-sum-sub>${e(s(0))}</dd></div>
        <div><dt>${e(l.shipFee)}</dt><dd data-sum-ship>${e(s(0))}</dd></div>
        <div class="sum-total"><dt>${e(l.total)}</dt><dd data-sum-total>${e(s(0))}</dd></div>
        ${b?`<div class="sum-dep"><dt>${e(l.deposit.replace("{n}",b))}</dt><dd data-sum-dep data-pct="${b}">${e(s(0))}</dd></div>`:""}
      </dl>
      ${b?`<p class="small muted">${e(l.depositNote)}</p>`:""}
      <p class="small muted" data-free-hint data-tpl="${e(l.moreForFree)}" hidden></p>
      ${o(a.taxNote)?`<p class="small muted">${e(o(a.taxNote))}</p>`:""}
    </div>
    <form class="order" id="order-form" data-order-form${S} data-text="${e(r.orderText)}" data-market="${e(`${h.id.toUpperCase()} \xB7 ${h.currency}`)}" data-currency="${e(h.currency)}" data-lang="${e(h.lang)}" data-lead="${Number((N=a.calendar)==null?void 0:N.leadDays)||2}" data-closed='${e(JSON.stringify((P=a.closedDays)!=null?P:[]))}' data-booked='${e(JSON.stringify((y=(D=a.calendar)==null?void 0:D.booked)!=null?y:[]))}' novalidate>
      <div class="order-fields">
        <p class="order-title">${f("calendar",20)} ${e(p.title)}</p>
        <fieldset class="opts"><legend>${e(l.wish)}</legend><div class="row">${l.wishes.map((c,v)=>`<label class="opt"><input type="radio" name="wish" value="${e(c)}"${v?"":" checked"}><span>${e(c)}</span></label>`).join("")}<label class="opt"><input type="radio" name="wish" value="" data-own><span>${e(l.ownWish)}</span></label></div>
          <input class="own" name="wishText" maxlength="80" placeholder="${e(l.ownHint)}" data-own-text hidden></fieldset>
        <div class="fields">
          <label><span>${e(p.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(p.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label class="wide"><span>${e(p.address)}</span><input name="address" autocomplete="street-address"></label>
          <label><span>${e(p.date)} *</span><input name="date" type="date" required data-date></label>
          <label><span>${e(p.note)}</span><input name="note" placeholder="${e(p.noteHint)}"></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="warn" data-late-warn hidden data-closed-msg="${e(p.closedDay)}" data-booked-msg="${e(p.booked)}">${f("alert",16)} <span></span></p>
        <p class="small muted" data-min-note data-tpl="${e(p.minNote)}"></p>
        <p class="form-err" data-err hidden data-empty-msg="${e(p.needItems)}" data-req-msg="${e(p.required)}">${e(p.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${f("bag",18)} <span>${e(p.submit)}</span></button></div>
        <noscript><p>${i.map(c=>{var v;return`<a href="${e(V(c,t.contact,m))}" ${H(c)}>${e((v=r.via[c])!=null?v:c)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${d?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${f(d?"check":"arrow",22)} ${e(d?p.done:p.stepTitle)}</p>
        <p>${e(d?p.doneText:p.stepText)}</p>
        <div class="buy">${z(d?"btn--line":void 0)}</div>
        ${d?"":`<button type="button" class="link back" data-edit>${e(p.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function qe({site:t,t:a,L:n,url:r}){var s;let o=((s=t.storage)!=null?s:[]).filter(i=>n(i==null?void 0:i.title));return o.length?`<section class="section" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.storage.kicker)}</p><h2 id="st-title" class="h2">${e(a.storage.title)}</h2></div></div>
    <ul class="store-bento" id="care">${o.map((i,d)=>{var h;return`<li class="b-tile${d===0?" is-wide":""}">${f((h=i.icon)!=null?h:"leaf",24)}<b>${e(n(i.title))}</b><p>${e(n(i.text))}</p></li>`}).join("")}
      ${t.heroImage3?`<li class="b-tile b-img"><img src="${e(R(r,t.heroImage3))}" alt="" width="1024" height="768" loading="lazy"></li>`:""}</ul>
  </div>
</section>`:""}function Re({site:t,t:a,url:n}){var o;let r=((o=t.album)!=null?o:[]).filter(s=>s==null?void 0:s.image);return r.length?`<section class="section section--soft" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.album.kicker)}</p><h2 id="album-title" class="h2">${e(a.album.title)}</h2></div></div>
    <ul class="album" data-album>${r.map((s,i)=>`<li${i>=ce?' class="is-more"':""}><a href="${e(R(n,s.image))}" data-zoom="${i}"><img sizes="${O.card}" src="${e(R(n,s.image))}" alt="" width="600" height="450" loading="lazy"></a></li>`).join("")}</ul>
    ${r.length>ce?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(a.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(a.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(a.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(a.album.prev)}">${f("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(a.album.next)}">${f("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function Ee({site:t,t:a,L:n,lang:r}){let o=te(t,a,r,"btn btn--line"),s=re(t);return t.showReviews===!1||!s.length&&!o?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><div><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div></div>
    ${se(s,r,"reviews",i=>`<figure class="review">
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(d,h)=>`<span class="${h<i.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(i.text))}</blockquote>
      <figcaption>${e(i.name)}${n(i.bought)?`<small>${e(n(i.bought))}</small>`:""}${oe(i,r)}</figcaption>
    </figure>`)}${o}
  </div>
</section>`}function Ae({site:t,t:a,L:n}){var o;let r=((o=t.faq)!=null?o:[]).filter(s=>n(s==null?void 0:s.q));return r.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${r.map((s,i)=>`<details${i===0?" open":""}><summary>${e(n(s.q))}</summary><p>${e(n(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ve({site:t,t:a,L:n,channels:r,contact:o}){var h,g;let s=o,i=encodeURIComponent((h=s.mapQuery)!=null?h:n(s.address)),d=l=>l.length===7?a.visit.everyDay:X(l,a.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(a.visit.title)}</h2>
      ${_(t,a)}
      ${((g=t.hours)!=null?g:[]).length?`<table class="hours"><tbody>${t.hours.map(l=>`<tr><th scope="row">${e(d(l.days))}</th><td>${e(l.open)} \u2013 ${e(l.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(s.address)?`<p class="addr">${f("pin",18)} ${e(n(s.address))}</p>`:""}
      <div class="actions">
        ${r.map((l,p)=>{var $;return`<a class="btn ${p?"btn--line":"btn--primary"}" href="${e(V(l,s))}" ${H(l)}>${f(l,18)} ${e(($=a.via[l])!=null?$:l)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Oe({site:t,t:a,L:n,market:r,contact:o}){var d;let s=o,i=Object.entries((d=t.social)!=null?d:{}).filter(([,h])=>h);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p></div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${s.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${E(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${n(s.address)?`<li>${e(n(s.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${i.map(([h,g])=>`<li><a href="${e(g)}" target="_blank" rel="noopener">${e(h==="tiktok"?"TikTok":h==="youtube"?"YouTube":h[0].toUpperCase()+h.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ie(t,a,r.lang)}</div>
</footer>`}function Be({site:t,market:a,L:n,abs:r,items:o,contact:s}){var h,g;let i=s,d=t.heroImage||((h=o[0])==null?void 0:h.image);return{"@context":"https://schema.org","@type":"Bakery",name:t.name,url:r(`${a.id}/`),...d?{image:r(A(d))}:{},description:n(t.intro),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:n(i.address)},currenciesAccepted:a.currency,openingHoursSpecification:Q((g=t.hours)!=null?g:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:t.name,itemListElement:o.flatMap(l=>l.variants.map(p=>({"@type":"Offer",name:l.variants.length>1?`${n(l.name)} \xB7 ${n(p.label)}`:n(l.name),price:p.price,priceCurrency:a.currency,availability:"https://schema.org/InStock",itemOffered:{"@type":"Product",name:n(l.name),description:n(l.description),...l.image?{image:r(A(l.image))}:{}}})))}}}var Fe=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{ze as earliestDate,ea as renderSite,Se as sizeFor};
