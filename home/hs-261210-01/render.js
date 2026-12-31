var he={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(n="")=>String(n).replace(/[&<>"']/g,a=>he[a]);function G(n,a,t="vi"){var o,r,i;return n==null?"":typeof n!="object"?String(n):(i=(r=(o=n[a])!=null?o:n[t])!=null?r:Object.values(n)[0])!=null?i:""}var ue={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},H=n=>{var a;return(a=ue[n])!=null?a:"en-US"};function me(n,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(n)-.01);let t=Number(a)||1;return Math.max(t,Math.round(n/t)*t)}function A(n,a){var o,r;if(a.default)return n.basePrice;let t=(r=(o=n.prices)==null?void 0:o[a.id])!=null?r:{mode:"auto"};return t.mode==="hidden"?null:t.mode==="manual"?t.amount:me(n.basePrice*a.rate,a.rounding)}var ge=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function K(n,a){let t={style:"currency",currency:a.currency};return ge.has(a.currency)&&(t.maximumFractionDigits=0),new Intl.NumberFormat(H(a.lang),t).format(n)}function J(n="/"){let a=n.endsWith("/")?n:`${n}/`;return(t="")=>a+String(t).replace(/^\//,"")}var V=(n="")=>n.startsWith("uploads/")?n:/^([a-z]+:|\/)/i.test(n)?null:`assets/${n}`,L=(n,a)=>{let t=V(a);return t==null?a:n(t)},P=(n="")=>String(n).replace(/\D/g,"");function R(n,a,t=""){switch(n){case"phone":return`tel:${P(a.phone)}`;case"zalo":return`https://zalo.me/${P(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${P(a.whatsapp)}${t?`?text=${encodeURIComponent(t)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${t?`?subject=${encodeURIComponent(t)}`:""}`;default:return"#"}}var I=n=>`<script type="application/ld+json">${JSON.stringify(n).replace(/</g,"\\u003c")}<\/script>`,fe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Z(n){if(!n||typeof n!="string")return null;let a;try{a=new URL(n.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let t=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!t)return{error:"not-google"};let o={};for(let[r,i]of a.searchParams){if(!/^entry\.\d+$/.test(r))continue;let l=i.trim().replace(/^\{|\}$/g,"").toLowerCase();fe.includes(l)&&(o[l]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${t[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var U={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ve={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},m=(n,a=20,t="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${(o=ve[n])!=null?o:""}</svg>`},B=[1,2,3,4,5,6,0],be=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function X(n,a){let t=n.map(r=>B.indexOf(r)).sort((r,i)=>r-i);return t.every((r,i)=>i===0||r===t[i-1]+1)&&t.length>2?`${a[B[t[0]]]} \u2013 ${a[B[t.at(-1)]]}`:t.map(r=>a[B[r]]).join(", ")}var Q=n=>n.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(t=>be[t]),opens:a.open,closes:a.close}));function ee(n){var t,o;return(o=(t=new Intl.NumberFormat(H(n.lang),{style:"currency",currency:n.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:t.value)!=null?o:n.currency}var F=n=>n==="phone"||n==="email"?"":'target="_blank" rel="noopener"',te=n=>`<div class="suggest" id="market-suggest" data-suggest="${e(n.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(n.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(n.market.dismiss)}">\xD7</button>
</div>`,ae=(n,a)=>{var t;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(n.hours))}' data-tz="${e((t=n.timezone)!=null?t:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},Y={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ye=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,$e=n=>{var a;try{let t=new URL(String((a=n.googleReview)!=null?a:"").trim());return t.protocol==="https:"&&ye.test(t.hostname)?t.href:""}catch{return""}},ne=(n,a,t,o="btn btn--line")=>{var l;let r=$e(n);if(!r)return"";let i=typeof a.reviews=="object"&&((l=a.reviews)==null?void 0:l.google)||Y[t]||Y.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${m("star",16)} ${e(i)}</a></p>`},O={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},oe={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},re=n=>{var a;return((a=n.reviews)!=null?a:[]).filter(t=>t&&(t.name||t.text)&&!(typeof t.text=="object"&&t.text&&!Object.values(t.text).some(Boolean)&&!t.name))};function ie(n,a){var i,l,d;let t=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=n==null?void 0:n.date)!=null?i:"").trim());if(!t)return"";let o=new Date(Date.UTC(+t[1],+t[2]-1,+((l=t[3])!=null?l:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((d=oe[a])!=null?d:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(n.date)}">${e(r)}</time>`}function ke(n,a){var l,d;let t=n.filter(p=>p.rating>=1&&p.rating<=5);if(t.length<2)return"";let o=t.reduce((p,h)=>p+Number(h.rating),0)/t.length,r=(l=O[a])!=null?l:O.en,i=new Intl.NumberFormat((d=oe[a])!=null?d:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${m("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(n.length)))}</span></p>`}function se(n,a,t,o){var l;if(!n.length)return"";let r=(l=O[a])!=null?l:O.en,i=d=>`<button type="button" class="rv-btn" data-rv-${d} aria-label="${e(d==="prev"?r.prev:r.next)}">${m("arrow",18,d==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ke(n,a)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${t} rv-track" tabindex="0">${n.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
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
upd()}})()<\/script>`;var le=(n,a,t)=>n.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(t==="vi"||t==="ja"?t:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function ce({site:n,markets:a,url:t,abs:o}){var l;let r=(l=a.find(d=>d.default))!=null?l:a[0],i=a.map(d=>({id:d.id,lang:d.lang,country:d.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(n.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${a.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${o(`${d.id}/`)}">`).join(`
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
<body><p>${a.map(d=>`<a href="${t(`${d.id}/`)}">${e(d.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Me="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",de=8,pe=["home","car","business"],we=["job","lock","key"];function De(n,a){var t;return((t=n.products)!=null?t:[]).map(o=>{var r;return{...o,variants:((r=o.variants)!=null?r:[]).map(i=>({...i,price:A(i,a)})).filter(i=>i.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(r=>r.price))}))}var Se=n=>String(n!=null?n:"").split(`
`).map(a=>a.trim()).filter(Boolean);function tt({site:n,catalog:a,i18n:t,template:o,basePath:r="/",siteUrl:i=n.domain}){var c,D,b,s,y,M;let l=J(r),d=k=>new URL(l(k),i).href,p=a.markets,h=Z(n.orderForm),g=h&&!h.error?h:null,v=[];for(let k of p){let S=k.lang,z=(D=(c=t[S])!=null?c:t.en)!=null?D:t.vi,q=$=>G($,S,"en"),w=De(a,k),u=(s=(b=n.orderChannels)==null?void 0:b[k.id])!=null?s:["phone"],x=$=>K($,k),j=$=>{var N;return(N=z.unit[$])!=null?N:$},C=((y=n.zones)!=null?y:[]).filter($=>($==null?void 0:$.id)&&q($.label)).map($=>{var N,f;return{...$,price:(f=A((N=$.fee)!=null?N:{basePrice:0},k))!=null?f:0}}),T=((M=n.bands)!=null?M:[]).filter($=>$==null?void 0:$.id).map($=>{var N,f;return{...$,price:(f=A((N=$.fee)!=null?N:{basePrice:0},k))!=null?f:0}}),E={site:n,catalog:a,market:k,markets:p,lang:S,t:z,L:q,url:l,abs:d,channels:u,money:x,items:w,template:o,gform:g,unitLabel:j,zones:C,bands:T};v.push({path:`${k.id}/index.html`,html:ze(E)})}return v.push({path:"index.html",html:ce({site:n,markets:p,url:l,abs:d})}),v}function ze(n){var S,z,q,w,u,x,j,C,T,E,$,N;let{site:a,market:t,markets:o,lang:r,t:i,L:l,url:d,abs:p,channels:h,bands:g}=n,v=`${a.name} \xB7 ${l(a.tagline)}`,c=(S=a.theme)!=null?S:{},D=["primary","ink","bg","surface","soft","accent"].filter(f=>c[f]).map(f=>`--${f}:${c[f]}`).join(";"),b=(z=o.find(f=>f.default))!=null?z:o[0],s=o.map(f=>({id:f.id,lang:f.lang,country:f.country,currency:f.currency,href:d(`${f.id}/`)})),y=(q=a.contact)!=null?q:{},M=a.heroImage||((w=n.items[0])==null?void 0:w.image),k=g.map(f=>{var W,_;return{id:f.id,label:l(f.label),from:(W=f.from)!=null?W:"",to:(_=f.to)!=null?_:"",p:f.price}});return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(l(a.intro))}">
<link rel="canonical" href="${p(`${t.id}/`)}">
${o.map(f=>`<link rel="alternate" hreflang="${e(f.lang)}-${e(f.country)}" href="${p(`${f.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${b.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(l(a.intro))}">
<meta property="og:url" content="${p(`${t.id}/`)}">
${M?`<meta property="og:image" content="${e(p(V(M)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((u=c.primary)!=null?u:"#1F3A5F")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Me}">
<link rel="stylesheet" href="${d("assets/style.css")}">
<style>:root{${D}}</style>
${I(Fe(n))}${((x=a.faq)!=null?x:[]).length?I(Ge(n)):""}
<script src="${d("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(t.id)}" data-markets='${e(JSON.stringify(s))}' data-copied="${e(i.copied)}" data-wa="${e(P((j=y.whatsapp)!=null?j:""))}" data-email="${e((C=y.email)!=null?C:"")}" data-tz="${e((T=a.timezone)!=null?T:"America/Chicago")}" data-holidays="${e(((E=a.holidays)!=null?E:[]).join(" "))}" data-store="kp-lock-${e(String(($=a.name)!=null?$:"").toLowerCase().replace(/[^a-z0-9]+/g,"-"))}-${e(t.id)}">
<script type="application/json" id="kp-bands">${JSON.stringify(k).replace(/</g,"\\u003c")}<\/script>
<a class="skip" href="#main">${e(i.skip)}</a>
${te(i)}
${l(a.announcement)?`<p class="announce">${e(l(a.announcement))}</p>`:""}
${qe(n)}
<main id="main">
${[Ne,je,Pe,Ce,Te,Le,Re,Ee,Ae,Ve,Be].map(f=>f(n)).join(`
`)}
</main>
${Oe(n)}
<nav class="dock" aria-label="${e(i.nav.quote)}">
  ${y.phone?`<a class="sos" href="tel:${e(P(y.phone))}">${m("phone",20)}<span>${e(i.hero.callShort)}</span></a>`:`<a href="${e(R(h[0],y))}" ${F(h[0])}>${m(h[0],20)}<span>${e((N=i.via[h[0]])!=null?N:h[0])}</span></a>`}
  <a class="primary" href="#quote">${m("doc",20)}<span>${e(i.nav.quote)}</span><b class="count" data-count hidden>0</b></a>
</nav>
</body>
</html>
`}function qe({site:n,market:a,markets:t,t:o,url:r}){var d;let i=(d=n.contact)!=null?d:{},l=[["#services",o.nav.services],["#advisor",o.nav.advisor],["#how",o.nav.how],["#visit",o.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${r(`${a.id}/`)}">
      ${n.logo?`<img src="${e(L(r,n.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${m("key",20)}</span>`}
      <span>${e(n.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${l.map(([p,h])=>`<a href="${p}">${e(h)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${t.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${m("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(ee(a))}</span></span></summary>
        <ul>${t.map(p=>`<li><a href="${r(`${p.id}/`)}" hreflang="${e(p.lang)}"${p.id===a.id?' aria-current="true"':""}>${e(p.country)} \xB7 ${e(p.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      ${i.phone?`<a class="btn btn--sos btn--sm hide-sm" href="tel:${e(P(i.phone))}">${m("phone",16)} ${e(i.phone)}</a>`:""}
      <a class="btn btn--primary btn--sm hide-sm" href="#quote">${m("doc",16)} ${e(o.nav.quote)} <b class="count" data-count hidden>0</b></a>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${m("menu",22)}</summary>
        <nav aria-label="Menu">${l.map(([p,h])=>`<a href="${p}">${e(h)}</a>`).join("")}<a href="#quote">${e(o.nav.quote)}</a></nav>
      </details>
    </div>
  </div>
</header>`}function Ne(n){var v,c,D;let{site:a,t,L:o,url:r,zones:i,bands:l,money:d}=n,p=(v=a.contact)!=null?v:{},h=a.heroImage,g=l.find(b=>b.id==="day");return`<section class="hero">
  ${h?`<img class="hero-img" src="${e(L(r,h))}" alt="" width="1600" height="900" fetchpriority="high">`:""}
  <div class="wrap hero-in">
    <div class="hero-copy">
      ${o(a.heroKicker)?`<p class="kicker">${e(o(a.heroKicker))}</p>`:""}
      <h1>${e(o(a.tagline))}</h1>
      <p class="lead">${e(o(a.intro))}</p>
      <div class="actions">
        ${p.phone?`<a class="btn btn--sos btn--lg" href="tel:${e(P(p.phone))}">${m("phone",20)} ${e(t.hero.call)} \xB7 ${e(p.phone)}</a>`:""}
        <a class="btn btn--ghost btn--lg" href="#services">${e(t.hero.browse)}</a>
      </div>
      <ul class="ticks">${((c=a.promises)!=null?c:[]).slice(0,3).filter(b=>o(b==null?void 0:b.title)).map(b=>`<li>${m("check",16)} ${e(o(b.title))}</li>`).join("")}</ul>
    </div>
    ${i.length?`<div class="eta" data-eta>
      <p class="eta-title">${m("clock",20)} ${e(t.eta.title)}</p>
      <label><span>${e(t.eta.zone)}</span><select data-eta-zone>${i.map(b=>{var s;return`<option value="${e(b.id)}" data-eta="${e((s=b.eta)!=null?s:"")}" data-fee="${b.price}">${e(o(b.label))}</option>`}).join("")}</select></label>
      <div class="eta-out">
        <p><span>${e(t.eta.arrive)}</span><b data-eta-min>${e(t.eta.minutes.replace("{n}",(D=i[0].eta)!=null?D:""))}</b></p>
        <p><span>${e(t.eta.fee)}</span><b data-eta-fee>${e(d(i[0].price))}</b></p>
      </div>
      <p class="eta-band" data-eta-band data-tpl="${e(t.eta.now)}" data-free="${e(t.eta.noSurcharge)}">${e(g?t.eta.now.replace("{band}",o(g.label)).replace("{fee}",t.eta.noSurcharge):"")}</p>
      <noscript><table class="zt"><tbody>${i.map(b=>{var s;return`<tr><th scope="row">${e(o(b.label))}</th><td>${e(t.eta.minutes.replace("{n}",(s=b.eta)!=null?s:""))}</td><td>${e(d(b.price))}</td></tr>`}).join("")}</tbody></table></noscript>
      <p class="eta-note">${e(t.eta.note)}</p>
    </div>`:""}
  </div>
</section>`}function je(n){var b;let{catalog:a,items:t,t:o,L:r,url:i,money:l,unitLabel:d}=n;if(!t.length)return"";let p=((b=a.categories)!=null?b:[]).filter(s=>t.some(y=>y.category===s.id)),h=we.filter(s=>t.some(y=>y.unit===s)),g=pe.filter(s=>t.some(y=>{var M;return((M=y.where)!=null?M:[]).includes(s)})),v=(s,y)=>t.filter(M=>{var k;return s==="where"?((k=M.where)!=null?k:[]).includes(y):M[s]===y}).length,c=(s,y,M,k)=>`<label class="ck"><input type="checkbox" name="${s}" value="${e(y)}"><span>${e(M)}</span><small>${k}</small></label>`,D=(s,y)=>s.unit==="job"?l(y):o.per.replace("{price}",l(y)).replace("{unit}",d(s.unit));return`<section class="section" id="services" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(o.services.kicker)}</p><h2 id="svc-title" class="h2">${e(o.services.title)}</h2></div><p class="lead">${e(o.services.text)}</p></div>
    <div class="cat">
      <details class="filters" open data-filters>
        <summary>${m("search",18)} ${e(o.filter.title)} <span class="fcount" data-fcount hidden></span></summary>
        <form class="fbody" data-filter-form onsubmit="return false">
          <label class="search">${m("search",16)}<input type="search" name="q" placeholder="${e(o.filter.search)}" autocomplete="off"></label>
          ${g.length>1?`<fieldset><legend>${e(o.filter.where)}</legend>${g.map(s=>c("where",s,o.where[s],v("where",s))).join("")}</fieldset>`:""}
          ${p.length>1?`<fieldset><legend>${e(o.filter.type)}</legend>${p.map(s=>c("cat",s.id,r(s.name),v("category",s.id))).join("")}</fieldset>`:""}
          ${h.length>1?`<fieldset><legend>${e(o.filter.unit)}</legend>${h.map(s=>c("unit",s,o.filter.units[s],v("unit",s))).join("")}</fieldset>`:""}
          <fieldset><legend>${e(o.filter.more)}</legend>${c("h24","1",o.filter.h24,t.filter(s=>s.h24).length)}</fieldset>
          <button type="reset" class="link" data-reset>${e(o.filter.reset)}</button>
        </form>
      </details>
      <div class="results">
        <div class="res-bar">
          <p data-res-count data-tpl="${e(o.filter.count)}">${e(o.filter.count.replace("{n}",t.length))}</p>
          <label class="sort"><span>${e(o.filter.sort)}</span><select data-sort><option value="">${e(o.filter.sortDefault)}</option><option value="asc">${e(o.filter.sortAsc)}</option><option value="desc">${e(o.filter.sortDesc)}</option></select></label>
        </div>
        <ul class="grid" data-grid>${t.map((s,y)=>{var M,k,S,z,q;return`<li class="card" id="s-${e(s.id)}" data-i="${y}" data-cat="${e(s.category)}" data-unit="${e(s.unit)}" data-where="${e(((M=s.where)!=null?M:[]).join(" "))}" data-h24="${s.h24?1:0}" data-from="${s.from}" data-name="${e(`${r(s.name)} ${r(s.description)}`.toLowerCase())}">
          <div class="card-img">${s.image?`<img sizes="${U.card}" src="${e(L(i,s.image))}" alt="${e(r(s.name))}" width="600" height="450" loading="lazy">`:""}${r(s.badge)?`<span class="tag">${e(r(s.badge))}</span>`:""}${s.h24?`<span class="rec">${m("clock",13)} 24/7</span>`:""}</div>
          <div class="card-body">
            <p class="card-cat">${e((z=r((S=((k=a.categories)!=null?k:[]).find(w=>w.id===s.category))==null?void 0:S.name))!=null?z:"")}</p>
            <h3>${e(r(s.name))}</h3>
            <p class="desc">${e(r(s.description))}</p>
            <ul class="meta">${r(s.time)?`<li>${m("clock",14)} ${e(r(s.time))}</li>`:""}${((q=s.where)!=null?q:[]).map(w=>{var u;return`<li>${e((u=o.where[w])!=null?u:w)}</li>`}).join("")}</ul>
            <div class="buy-row" data-item="${e(s.id)}" data-unit="${e(s.unit)}">
              ${s.variants.length>1?`<select class="var" data-var aria-label="${e(r(s.name))}">${s.variants.map((w,u)=>`<option value="${u}" data-price="${w.price}">${e(r(w.label))} \xB7 ${e(l(w.price))}</option>`).join("")}</select>`:""}
              <p class="price"><small>${e(o.services.from)}</small> <b data-price-out data-tpl="${e(s.unit==="job"?"{price}":o.per.replace("{unit}",d(s.unit)))}">${e(D(s,s.variants[0].price))}</b></p>
              ${s.unit==="job"?"":`<div class="qty"><button type="button" data-step="-1" aria-label="\u2212">${m("minus",14)}</button><input type="number" inputmode="numeric" min="1" max="40" value="${Number(s.qty)>0?Number(s.qty):1}" data-qty aria-label="${e(d(s.unit))}"><span>${e(d(s.unit))}</span><button type="button" data-step="1" aria-label="+">${m("plus",14)}</button></div>`}
              <button type="button" class="btn btn--line btn--sm btn--full" data-add>${m("plus",16)} <span data-add-label data-added="${e(o.services.added)}">${e(o.services.add)}</span></button>
            </div>
          </div>
        </li>`}).join("")}</ul>
        <p class="empty" data-empty hidden>${e(o.filter.empty)}</p>
      </div>
    </div>
  </div>
</section>`}function Pe(n){var v;let{site:a,items:t,t:o,L:r,money:i}=n,l=(v=a.advisor)!=null?v:{},d=c=>t.find(D=>D.id===l[c]),p=["rekey","replace","smart"].map(c=>({k:c,p:d(c)})).filter(c=>c.p);if(!p.length)return"";let h=o.advisor,g=(c,D)=>`<div class="row">${D.map(([b,s],y)=>`<label class="opt"><input type="radio" name="${c}" value="${e(b)}"${y?"":" checked"}><span>${e(s)}</span></label>`).join("")}</div>`;return`<section class="section section--soft" id="advisor" aria-labelledby="adv-title">
  <div class="wrap adv">
    <div>
      <p class="kicker">${e(h.kicker)}</p>
      <h2 id="adv-title" class="h2">${e(h.title)}</h2>
      <p class="lead">${e(h.text)}</p>
      <ul class="adv-why">${p.map(c=>`<li><b>${e(h.names[c.k])}</b> ${e(h.why[c.k])}</li>`).join("")}</ul>
    </div>
    <form class="adv-card" data-advisor onsubmit="return false" data-recs='${e(JSON.stringify(Object.fromEntries(p.map(c=>[c.k,{id:c.p.id,name:r(c.p.name),p:c.p.variants[0].price,unit:c.p.unit}]))))}'>
      <fieldset class="opts"><legend>${e(h.q1)}</legend>${g("why",Object.entries(h.reasons))}</fieldset>
      <fieldset class="opts"><legend>${e(h.q2)}</legend>${g("state",Object.entries(h.states))}</fieldset>
      <label class="adv-doors"><span>${e(h.q3)}</span><input type="number" name="doors" min="1" max="20" value="2" inputmode="numeric"></label>
      <div class="adv-out" aria-live="polite">
        <p class="adv-kind" data-adv-kind>${e(h.names[p[0].k])}</p>
        <p data-adv-why>${e(h.why[p[0].k])}</p>
        <p class="adv-price"><span>${e(h.estimate)}</span><b data-adv-price>${e(i(p[0].p.variants[0].price*2))}</b></p>
      </div>
      <button type="button" class="btn btn--primary btn--full" data-adv-add>${m("plus",18)} ${e(o.services.add)}</button>
      <script type="application/json" data-adv-text>${JSON.stringify({names:h.names,why:h.why}).replace(/</g,"\\u003c")}<\/script>
    </form>
  </div>
</section>`}function Ce(n){var k,S,z,q,w;let{site:a,items:t,t:o,L:r,money:i,channels:l,gform:d,market:p,unitLabel:h,zones:g,bands:v}=n;if(!t.length)return"";let c=o.book,D=t.map(u=>({id:u.id,name:r(u.name),unit:u.unit,u:h(u.unit),v:u.variants.map(x=>({label:r(x.label),p:x.price}))})),b=o.orderText.replace(/\{\w+\}/g,"\u2026"),s=d?` data-gform="${e(d.action)}" data-gmap='${e(JSON.stringify(d.fields))}'`:"",y=u=>l.map((x,j)=>{var C,T;return`<button type="submit" class="btn ${u!=null?u:j?"btn--line":"btn--primary"} btn--lg" data-channel="${e(x)}" data-href="${e(R(x,(C=a.contact)!=null?C:{},b))}">${m(x,18)} ${e(x==="phone"?c.call:c.send.replace("{channel}",(T=o.via[x])!=null?T:x))}</button>`}).join(""),M=((k=a.slots)!=null?k:[]).filter(Boolean);return`<section class="section" id="quote" aria-labelledby="quote-title">
  <script type="application/json" id="kp-items">${JSON.stringify(D).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap quote">
    <div class="q-list">
      <p class="kicker">${e(o.quote.kicker)}</p>
      <h2 id="quote-title" class="h2">${e(o.quote.title)}</h2>
      <p class="lead">${e(o.quote.text)}</p>
      <ul class="q-items" data-q-items></ul>
      <p class="q-empty" data-q-empty>${m("doc",18)} ${e(o.quote.empty)} <a class="link" href="#services">${e(o.quote.browse)}</a></p>
      ${g.length?`<label class="q-zone"><span>${m("pin",16)} ${e(o.quote.zone)}</span><select name="zone" form="book-form" data-q-zone>${g.map(u=>`<option value="${e(u.id)}" data-fee="${u.price}">${e(r(u.label))} \xB7 ${e(i(u.price))}</option>`).join("")}</select></label>`:""}
      <fieldset class="opts"><legend>${m("clock",16)} ${e(o.quote.when)}</legend><div class="row">
        <label class="opt"><input type="radio" name="when" value="now" form="book-form" checked><span>${e(o.quote.asap)}</span></label>
        <label class="opt"><input type="radio" name="when" value="later" form="book-form"><span>${e(o.quote.later)}</span></label>
      </div>
        <div class="q-later" data-later hidden>
          <label><span>${e(c.date)}</span><input name="date" type="date" form="book-form" data-date></label>
          <label><span>${e(c.slot)}</span><select name="slot" form="book-form" data-slot>${M.map(u=>`<option>${e(u)}</option>`).join("")}</select></label>
        </div>
      </fieldset>
      <dl class="sum">
        <div><dt>${e(o.quote.subtotal)}</dt><dd data-sum-sub>${e(i(0))}</dd></div>
        <div><dt>${e(o.quote.trip)}</dt><dd data-sum-trip>${e(i((z=(S=g[0])==null?void 0:S.price)!=null?z:0))}</dd></div>
        <div><dt data-sum-band-label>${e(o.quote.band)}</dt><dd data-sum-band>${e(i(0))}</dd></div>
        <div class="sum-total"><dt>${e(o.quote.total)}</dt><dd data-sum-total>${e(i((w=(q=g[0])==null?void 0:q.price)!=null?w:0))}</dd></div>
      </dl>
      ${v.length?`<table class="bands"><caption>${e(o.quote.bandsTitle)}</caption><tbody>${v.map(u=>`<tr><th scope="row">${e(r(u.label))}</th><td>${u.from&&u.to?`${e(u.from)}\u2013${e(u.to)}`:""}</td><td>${u.price?`+${e(i(u.price))}`:e(o.eta.noSurcharge)}</td></tr>`).join("")}</tbody></table>`:""}
      <p class="small muted">${e(o.quote.note)}</p>
    </div>
    <form class="order" id="book-form" data-book-form${s} data-text="${e(o.orderText)}" data-market="${e(`${p.id.toUpperCase()} \xB7 ${p.currency}`)}" data-currency="${e(p.currency)}" data-lang="${e(p.lang)}" novalidate>
      <div class="order-fields">
        <p class="order-title">${m("key",20)} ${e(c.title)}</p>
        <fieldset class="opts"><legend>${e(c.where)}</legend><div class="row">${pe.map((u,x)=>`<label class="opt"><input type="radio" name="where" value="${e(o.where[u])}"${x?"":" checked"}><span>${e(o.where[u])}</span></label>`).join("")}</div></fieldset>
        <div class="fields">
          <label class="wide"><span>${e(c.address)} *</span><input name="address" autocomplete="street-address" required></label>
          <label><span>${e(c.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(c.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label class="wide"><span>${e(c.vehicle)}</span><input name="vehicle" placeholder="${e(c.vehicleHint)}"></label>
          <label class="wide"><span>${e(c.note)}</span><input name="note" placeholder="${e(c.noteHint)}"></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <label class="consent"><input type="checkbox" name="id" required> <span>${e(c.idConfirm)}</span></label>
        <p class="form-err" data-err hidden data-empty-msg="${e(c.needItems)}" data-req-msg="${e(c.required)}" data-id-msg="${e(c.idRequired)}">${e(c.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${m("key",18)} <span>${e(c.submit)}</span></button></div>
        <noscript><p>${l.map(u=>{var x,j;return`<a href="${e(R(u,(x=a.contact)!=null?x:{},b))}" ${F(u)}>${e((j=o.via[u])!=null?j:u)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${d?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${m(d?"check":"arrow",22)} ${e(d?c.done:c.stepTitle)}</p>
        <p>${e(d?c.doneText:c.stepText)}</p>
        <div class="buy">${y(d?"btn--line":void 0)}</div>
        ${d?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Te({site:n,t:a,L:t}){let o=Se(t(n.idDocs));return o.length?`<section class="section section--soft" aria-labelledby="id-title">
  <div class="wrap idc">
    <div class="idc-icon" aria-hidden="true">${m("shield",40)}</div>
    <div>
      <p class="kicker">${e(a.id.kicker)}</p>
      <h2 id="id-title" class="h2">${e(a.id.title)}</h2>
      <p class="lead">${e(a.id.text)}</p>
    </div>
    <ul class="idc-list">${o.map(r=>`<li>${m("check",16)} ${e(r)}</li>`).join("")}</ul>
  </div>
</section>`:""}function Le({site:n,t:a,L:t}){var r;let o=((r=n.promises)!=null?r:[]).filter(i=>t(i==null?void 0:i.title));return o.length?`<section class="section section--dark" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(a.promises.title)}</h2></div></div>
    <ul class="promises">${o.map(i=>{var l;return`<li>${m((l=i.icon)!=null?l:"shield",26)}<b>${e(t(i.title))}</b><p>${e(t(i.text))}</p></li>`}).join("")}</ul>
  </div>
</section>`:""}function Re({site:n,t:a,L:t}){var r;let o=((r=n.steps)!=null?r:[]).filter(i=>t(i==null?void 0:i.title));return o.length?`<section class="section" id="how" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.steps.kicker)}</p><h2 id="steps-title" class="h2">${e(a.steps.title)}</h2></div></div>
    <ol class="steps">${o.map((i,l)=>`<li><span class="n">${l+1}</span><b>${e(t(i.title))}</b>${t(i.text)?`<p>${e(t(i.text))}</p>`:""}</li>`).join("")}</ol>
    ${t(n.areas)?`<p class="areas">${m("pin",18)} <span><b>${e(a.steps.areas)}</b> ${e(t(n.areas))}</span></p>`:""}
  </div>
</section>`:""}function Ee({site:n,t:a,url:t}){var r;let o=((r=n.album)!=null?r:[]).filter(i=>i==null?void 0:i.image);return o.length?`<section class="section section--soft" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.album.kicker)}</p><h2 id="album-title" class="h2">${e(a.album.title)}</h2></div></div>
    <ul class="album" data-album>${o.map((i,l)=>`<li${l>=de?' class="is-more"':""}><a href="${e(L(t,i.image))}" data-zoom="${l}"><img sizes="${U.card}" src="${e(L(t,i.image))}" alt="" width="600" height="450" loading="lazy"></a></li>`).join("")}</ul>
    ${o.length>de?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(a.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(a.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(a.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(a.album.prev)}">${m("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(a.album.next)}">${m("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function Ae({site:n,t:a,L:t,lang:o}){let r=ne(n,a,o,"btn btn--line"),i=re(n);return n.showReviews===!1||!i.length&&!r?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><div><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div></div>
    ${se(i,o,"reviews",l=>`<figure class="review">
      <p class="stars" aria-label="${e(l.rating)}/5">${Array.from({length:5},(d,p)=>`<span class="${p<l.rating?"on":""}">${m("star",15)}</span>`).join("")}</p>
      <blockquote>${e(t(l.text))}</blockquote>
      <figcaption>${e(l.name)}${t(l.bought)?`<small>${e(t(l.bought))}</small>`:""}${ie(l,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ve({site:n,t:a,L:t}){var r;let o=((r=n.faq)!=null?r:[]).filter(i=>t(i==null?void 0:i.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${o.map((i,l)=>`<details${l===0?" open":""}><summary>${e(t(i.q))}</summary><p>${e(t(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Be({site:n,t:a,L:t,channels:o}){var d,p,h;let r=(d=n.contact)!=null?d:{},i=encodeURIComponent((p=r.mapQuery)!=null?p:t(r.address)),l=g=>g.length===7?a.visit.everyDay:X(g,a.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(a.visit.title)}</h2>
      ${ae(n,a)}
      ${((h=n.hours)!=null?h:[]).length?`<table class="hours"><tbody>${n.hours.map(g=>`<tr><th scope="row">${e(l(g.days))}</th><td>${e(g.open)} \u2013 ${e(g.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${t(n.license)?`<p class="addr">${m("shield",18)} ${e(t(n.license))}</p>`:""}
      ${t(r.address)?`<p class="addr">${m("pin",18)} ${e(t(r.address))}</p>`:""}
      <div class="actions">
        ${o.map((g,v)=>{var c;return`<a class="btn ${v?"btn--line":"btn--primary"}" href="${e(R(g,r))}" ${F(g)}>${m(g,18)} ${e((c=a.via[g])!=null?c:g)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Oe({site:n,t:a,L:t,market:o}){var l,d;let r=(l=n.contact)!=null?l:{},i=Object.entries((d=n.social)!=null?d:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(n.name)}</p><p class="muted">${e(t(n.tagline))}</p>${t(n.license)?`<p class="muted small">${e(t(n.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${P(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${t(r.address)?`<li>${e(t(r.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${i.map(([p,h])=>`<li><a href="${e(h)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${n.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(n.name)}</span>${le(n,a,o.lang)}</div>
</footer>`}function Fe({site:n,market:a,L:t,abs:o,items:r,unitLabel:i}){var p,h,g;let l=(p=n.contact)!=null?p:{},d=n.heroImage||((h=r[0])==null?void 0:h.image);return{"@context":"https://schema.org","@type":"Locksmith",name:n.name,url:o(`${a.id}/`),...d?{image:o(V(d))}:{},description:t(n.intro),telephone:l.phone,email:l.email,address:{"@type":"PostalAddress",streetAddress:t(l.address)},...t(n.areas)?{areaServed:t(n.areas)}:{},currenciesAccepted:a.currency,openingHoursSpecification:Q((g=n.hours)!=null?g:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:n.name,itemListElement:r.flatMap(v=>v.variants.map(c=>({"@type":"Offer",name:v.variants.length>1?`${t(v.name)} \xB7 ${t(c.label)}`:t(v.name),priceSpecification:{"@type":"UnitPriceSpecification",price:c.price,priceCurrency:a.currency,unitText:i(v.unit)},itemOffered:{"@type":"Service",name:t(v.name),description:t(v.description)}})))}}}var Ge=({site:n,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:n.faq.filter(t=>a(t==null?void 0:t.q)).map(t=>({"@type":"Question",name:a(t.q),acceptedAnswer:{"@type":"Answer",text:a(t.a)}}))});export{tt as renderSite};
