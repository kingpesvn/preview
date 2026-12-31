var de={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(a="")=>String(a).replace(/[&<>"']/g,t=>de[t]);function G(a,t,n="vi"){var o,r,i;return a==null?"":typeof a!="object"?String(a):(i=(r=(o=a[t])!=null?o:a[n])!=null?r:Object.values(a)[0])!=null?i:""}var he={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},R=a=>{var t;return(t=he[a])!=null?t:"en-US"};function ue(a,t="1"){if(t==="0.99")return Math.max(.99,Math.ceil(a)-.01);let n=Number(t)||1;return Math.max(n,Math.round(a/n)*n)}function _(a,t){var o,r;if(t.default)return a.basePrice;let n=(r=(o=a.prices)==null?void 0:o[t.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ue(a.basePrice*t.rate,t.rounding)}var me=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function K(a,t){let n={style:"currency",currency:t.currency};return me.has(t.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(R(t.lang),n).format(a)}function J(a="/"){let t=a.endsWith("/")?a:`${a}/`;return(n="")=>t+String(n).replace(/^\//,"")}var A=(a="")=>a.startsWith("uploads/")?a:/^([a-z]+:|\/)/i.test(a)?null:`assets/${a}`,P=(a,t)=>{let n=A(t);return n==null?t:a(n)},T=(a="")=>String(a).replace(/\D/g,"");function q(a,t,n=""){switch(a){case"phone":return`tel:${T(t.phone)}`;case"zalo":return`https://zalo.me/${T(t.zalo||t.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(t.messenger)}`;case"whatsapp":return`https://wa.me/${T(t.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(t.kakao)}/chat`;case"email":return`mailto:${t.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var H=a=>`<script type="application/ld+json">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>`,ge=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Z(a){if(!a||typeof a!="string")return null;let t;try{t=new URL(a.trim())}catch{return{error:"not-google"}}if(t.hostname==="forms.gle")return{error:"short-link"};let n=t.hostname==="docs.google.com"&&t.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,i]of t.searchParams){if(!/^entry\.\d+$/.test(r))continue;let s=i.trim().replace(/^\{|\}$/g,"").toLowerCase();ge.includes(s)&&(o[s]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var E={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var fe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(a,t=20,n="")=>{var o;return`<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=fe[a])!=null?o:""}</svg>`},V=[1,2,3,4,5,6,0],ve=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function Q(a,t){let n=a.map(r=>V.indexOf(r)).sort((r,i)=>r-i);return n.every((r,i)=>i===0||r===n[i-1]+1)&&n.length>2?`${t[V[n[0]]]} \u2013 ${t[V[n.at(-1)]]}`:n.map(r=>t[V[r]]).join(", ")}var X=a=>a.map(t=>({"@type":"OpeningHoursSpecification",dayOfWeek:t.days.map(n=>ve[n]),opens:t.open,closes:t.close}));function ee(a){var n,o;return(o=(n=new Intl.NumberFormat(R(a.lang),{style:"currency",currency:a.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:a.currency}var F=a=>a==="phone"||a==="email"?"":'target="_blank" rel="noopener"',te=a=>`<div class="suggest" id="market-suggest" data-suggest="${e(a.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(a.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(a.market.dismiss)}">\xD7</button>
</div>`,I=(a,t)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(a.hours))}' data-tz="${e((n=a.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(t.visit.open)}" data-closed="${e(t.visit.closed)}" hidden></p>`},Y={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},be=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ye=a=>{var t;try{let n=new URL(String((t=a.googleReview)!=null?t:"").trim());return n.protocol==="https:"&&be.test(n.hostname)?n.href:""}catch{return""}},ae=(a,t,n,o="btn btn--line")=>{var s;let r=ye(a);if(!r)return"";let i=typeof t.reviews=="object"&&((s=t.reviews)==null?void 0:s.google)||Y[n]||Y.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${f("star",16)} ${e(i)}</a></p>`},B={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ne={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},oe=a=>{var t;return((t=a.reviews)!=null?t:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function re(a,t){var i,s,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=a==null?void 0:a.date)!=null?i:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((l=ne[t])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(a.date)}">${e(r)}</time>`}function $e(a,t){var s,l;let n=a.filter(c=>c.rating>=1&&c.rating<=5);if(n.length<2)return"";let o=n.reduce((c,p)=>c+Number(p.rating),0)/n.length,r=(s=B[t])!=null?s:B.en,i=new Intl.NumberFormat((l=ne[t])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(a.length)))}</span></p>`}function ie(a,t,n,o){var s;if(!a.length)return"";let r=(s=B[t])!=null?s:B.en,i=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?r.prev:r.next)}">${f("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${$e(a,t)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${a.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${ke}`}var ke=`<style>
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
upd()}})()<\/script>`;var se=(a,t,n)=>a.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(t.footer.madeWith)}</a>`;function le({site:a,markets:t,url:n,abs:o}){var s;let r=(s=t.find(l=>l.default))!=null?s:t[0],i=t.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(a.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${t.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${o(`${l.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(i)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${t.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var xe="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;600&display=swap",ce=8;function Me(a,t){var n;return((n=a.products)!=null?n:[]).map(o=>{var r;return{...o,variants:((r=o.variants)!=null?r:[]).map(i=>({...i,price:_(i,t)})).filter(i=>i.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(r=>r.price))}))}var we=a=>String(a).split(/\s+/).filter(Boolean).slice(-2).map(t=>t[0]).join("").toUpperCase(),L=a=>{let t=/^(\d{1,2}):(\d{2})$/.exec(String(a!=null?a:""));return t?+t[1]*60+ +t[2]:null},Se=a=>`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`,pe=a=>String(a!=null?a:"").split(`
`).map(t=>t.trim()).filter(Boolean),De=new Set(["treat"]);function ze(a){let t=o=>o===a?" on":"",n=(o,r,i)=>Array.from({length:r},(s,l)=>`<rect class="v${t(i)}" x="53" y="${o+l*8}" width="14" height="6" rx="2"/>`).join("");return`<svg class="spine-svg" viewBox="0 0 120 200" role="img" aria-label="${e(a)}">
<circle class="z${t("head")}" cx="60" cy="19" r="13"/>
${n(36,3,"neck")}
<path class="z${t("shoulder")}" d="M22 64 Q40 56 54 60 M66 60 Q80 56 98 64" fill="none" stroke-width="7" stroke-linecap="round"/>
${n(62,6,"upper")}${n(110,3,"lower")}
<path class="z${t("hip")}" d="M42 136 Q60 128 78 136 L82 150 Q60 160 38 150Z"/>
<path class="leg" d="M48 156 L44 196 M72 156 L76 196" fill="none" stroke-width="5" stroke-linecap="round"/>
<circle class="z${t("knee")}" cx="46" cy="176" r="5"/><circle class="z${t("knee")}" cx="74" cy="176" r="5"/>
</svg>`}function nt({site:a,catalog:t,i18n:n,template:o,basePath:r="/",siteUrl:i=a.domain}){var b,$,x,k;let s=J(r),l=d=>new URL(s(d),i).href,c=t.markets,p=Z(a.orderForm),g=p&&!p.error?p:null,m=[];for(let d of c){let v=d.lang,w=($=(b=n[v])!=null?b:n.en)!=null?$:n.vi,S=y=>G(y,v,"en"),M=Me(t,d),D=(k=(x=a.orderChannels)==null?void 0:x[d.id])!=null?k:["phone"],j={site:a,catalog:t,market:d,markets:c,lang:v,t:w,L:S,url:s,abs:l,channels:D,money:y=>Number.isInteger(y)?new Intl.NumberFormat(R(v),{style:"currency",currency:d.currency,maximumFractionDigits:0}).format(y):K(y,d),items:M,template:o,gform:g,isPmu:y=>{var h,u;return De.has(y.category)||((u=((h=t.categories)!=null?h:[]).find(z=>z.id===y.category))==null?void 0:u.kind)==="pmu"}};m.push({path:`${d.id}/index.html`,html:Ne(j)})}return m.push({path:"index.html",html:le({site:a,markets:c,url:s,abs:l})}),m}function Ne(a){var v,w,S,M,D,N,C,j,y,h;let{site:t,market:n,markets:o,lang:r,t:i,L:s,url:l,abs:c,channels:p}=a,g=`${t.name} \xB7 ${s(t.tagline)}`,m=(v=t.theme)!=null?v:{},b=["primary","ink","bg","surface","soft","accent"].filter(u=>m[u]).map(u=>`--${u}:${m[u]}`).join(";"),$=(w=o.find(u=>u.default))!=null?w:o[0],x=o.map(u=>({id:u.id,lang:u.lang,country:u.country,currency:u.currency,href:l(`${u.id}/`)})),k=(S=t.contact)!=null?S:{},d=t.heroImage||((M=a.items[0])==null?void 0:M.image);return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(g)}</title>
<meta name="description" content="${e(s(t.intro))}">
<link rel="canonical" href="${c(`${n.id}/`)}">
${o.map(u=>`<link rel="alternate" hreflang="${e(u.lang)}-${e(u.country)}" href="${c(`${u.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${$.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(g)}">
<meta property="og:description" content="${e(s(t.intro))}">
<meta property="og:url" content="${c(`${n.id}/`)}">
${d?`<meta property="og:image" content="${e(c(A(d)))}">`:""}
<meta property="og:site_name" content="${e(t.name)}">
<meta name="theme-color" content="${e((D=m.bg)!=null?D:"#F4F7F5")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${xe}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${b}}</style>
${H(He(a))}${((N=t.faq)!=null?N:[]).length?H(Ie(a)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(x))}' data-copied="${e(i.copied)}" data-wa="${e(T((C=k.whatsapp)!=null?C:""))}" data-email="${e((j=k.email)!=null?j:"")}" data-tz="${e((y=t.timezone)!=null?y:"America/Los_Angeles")}">
<a class="skip" href="#main">${e(i.skip)}</a>
${te(i)}
${s(t.announcement)?`<p class="announce">${e(s(t.announcement))}</p>`:""}
${Pe(a)}
<main id="main">
${[je,Ce,Te,Le,Re,qe,Ee,Ae,Ve,Be,Fe,Oe].map(u=>u(a)).join(`
`)}
</main>
${Ge(a)}
<nav class="dock" aria-label="${e(i.nav.book)}">
  <a href="${e(q(p[0],k))}" ${F(p[0])}>${f(p[0],20)}<span>${e((h=i.via[p[0]])!=null?h:p[0])}</span></a>
  <a class="primary" href="#book">${f("calendar",20)}<span>${e(i.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Pe({site:a,market:t,markets:n,t:o,url:r}){let i=[["#styles",o.nav.styles],["#pmu",o.nav.pmu],["#care",o.nav.care],["#prices",o.nav.prices],["#visit",o.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${r(`${t.id}/`)}">
      ${a.logo?`<img src="${e(P(r,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${f("plus",18)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([s,l])=>`<a href="${s}">${e(l)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${f("globe",16)}<span>${e(t.id.toUpperCase())}<span class="cur"> \xB7 ${e(ee(t))}</span></span></summary>
        <ul>${n.map(s=>`<li><a href="${r(`${s.id}/`)}" hreflang="${e(s.lang)}"${s.id===t.id?' aria-current="true"':""}>${e(s.country)} \xB7 ${e(s.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--primary btn--sm hide-sm" href="#book">${e(o.nav.book)}</a>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${f("menu",22)}</summary>
        <nav aria-label="Menu">${i.map(([s,l])=>`<a href="${s}">${e(l)}</a>`).join("")}<a href="#book">${e(o.nav.book)}</a></nav>
      </details>
    </div>
  </div>
</header>`}function je({site:a,t,L:n,url:o}){let r=a.heroImage,i=[["#styles",t.ch.lash],["#pmu",t.ch.pmu],["#journey",t.ch.journey],["#care",t.ch.care],["#book",t.ch.book]];return`<section class="hero">
  ${r?`<img class="hero-img" src="${e(P(o,r))}" alt="" width="1600" height="1000" fetchpriority="high">`:""}
  <div class="wrap hero-copy">
    ${n(a.heroKicker)?`<p class="kicker">${e(n(a.heroKicker))}</p>`:""}
    <h1>${e(n(a.tagline))}</h1>
    <p class="lead">${e(n(a.intro))}</p>
    <div class="actions"><a class="btn btn--primary btn--lg" href="#book">${e(t.hero.book)}</a><a class="btn btn--ghost btn--lg" href="#styles">${e(t.hero.styles)}</a></div>
    ${I(a,t)}
  </div>
  <ol class="wrap toc">${i.map(([s,l],c)=>`<li><a href="${s}"><span>${String(c+1).padStart(2,"0")}</span>${e(l)}</a></li>`).join("")}</ol>
</section>`}var O=(a,{id:t,n,kicker:o,title:r,text:i,image:s,body:l,flip:c})=>`<section class="chapter${c?" chapter--flip":""}" id="${t}" aria-labelledby="${t}-title">
  ${s?`<figure class="ch-pic"><img sizes="${E.wide}" src="${e(P(a.url,s))}" alt="" width="1000" height="1250" loading="lazy"></figure>`:""}
  <div class="ch-body">
    <p class="ch-n">${String(n).padStart(2,"0")} <span>${e(o)}</span></p>
    <h2 id="${t}-title" class="h2">${e(r)}</h2>
    ${i?`<p class="lead">${e(i)}</p>`:""}
    ${l}
  </div>
</section>`;function Ce(a){var b,$,x,k;let{site:t,t:n,L:o,url:r,items:i,money:s}=a,l=((b=t.styles)!=null?b:[]).filter(d=>(d==null?void 0:d.code)&&o(d.name));if(!l.length)return"";let c=(($=t.looks)!=null?$:[]).filter(d=>(d==null?void 0:d.id)&&l.some(v=>v.look===d.id)),p=((x=t.eyeShapes)!=null?x:[]).filter(d=>(d==null?void 0:d.id)&&o(d.label)),g=d=>i.find(v=>v.id===d.service),m=`${p.length?`<div class="shapes" data-shapes><p class="mini">${e(n.lash.shape)}</p><div class="row">${p.map(d=>{var v;return`<button type="button" class="pill" data-shape="${e(d.id)}" data-styles="${e(((v=d.styles)!=null?v:[]).join(" "))}" aria-pressed="false">${e(o(d.label))}</button>`}).join("")}</div>
      ${p.map(d=>`<p class="shape-tip" data-shape-tip="${e(d.id)}" hidden>${f("check",16)} ${e(o(d.text))}</p>`).join("")}</div>`:""}
    ${c.length>1?`<div class="row looks" role="group" aria-label="${e(n.lash.look)}"><button type="button" class="chip is-on" data-look="">${e(n.lash.all)}</button>${c.map(d=>`<button type="button" class="chip" data-look="${e(d.id)}">${e(o(d.label))}</button>`).join("")}</div>`:""}
    <ul class="styles" data-styles-grid>${l.map(d=>{var w,S,M,D;let v=g(d);return`<li class="style" data-code="${e(d.code)}" data-look="${e((w=d.look)!=null?w:"")}">
      ${d.image?`<img sizes="${E.card}" src="${e(P(r,d.image))}" alt="${e(o(d.name))}" width="600" height="450" loading="lazy">`:`<div class="style-art">${ze(d.look)}</div>`}
      <div><p class="code">${e(d.code)}</p><h3>${e(o(d.name))}</h3>
      <p class="facts">${[(M=o((S=c.find(N=>N.id===d.look))==null?void 0:S.label))!=null?M:"",o(d.visits)?n.lash.curl.replace("{v}",o(d.visits)):""].filter(Boolean).map(e).join(" \xB7 ")}</p>
      <p class="muted">${e(o(d.text))}</p>
      ${v?`<p class="from">${e(o(v.name))} \xB7 ${e(n.from.replace("{price}",s(v.from)))}</p>`:""}
      <a class="link" href="#book" data-pick-style="${e(`${d.code} ${o(d.name)}`)}" data-service="${e((D=d.service)!=null?D:"")}">${e(n.lash.pick)} \u2192</a></div>
      <span class="fit" aria-hidden="true">${e(n.lash.fit)}</span>
    </li>`}).join("")}</ul>`;return O(a,{id:"styles",n:1,kicker:n.ch.lash,title:n.lash.title,text:n.lash.text,image:(k=t.chapters)==null?void 0:k.lash,body:m})}function Te(a){var g;let{site:t,t:n,L:o,url:r,items:i,money:s,isPmu:l}=a,c=i.filter(l);if(!c.length)return"";let p=`<ul class="pmu">${c.map(m=>`<li>
      ${m.image?`<img sizes="${E.thumb}" src="${e(P(r,m.image))}" alt="" width="240" height="240" loading="lazy">`:"<span></span>"}
      <div><h3>${e(o(m.name))}</h3><p class="muted">${e(o(m.description))}</p>
      ${o(m.sessions)?`<p class="sess">${f("calendar",15)} ${e(o(m.sessions))}</p>`:""}
      <p class="from">${e(n.from.replace("{price}",s(m.from)))}${m.minutes?` \xB7 ${e(n.min.replace("{n}",m.minutes))}`:""}</p>
      <a class="link" href="#book" data-book="${e(m.id)}">${e(n.pmu.book)} \u2192</a></div>
    </li>`).join("")}</ul>
    ${pe(o(t.notes)).length?`<div class="notes notes--flag"><p class="mini">${f("shield",15)} ${e(n.pmu.notes)}</p><ul>${pe(o(t.notes)).map(m=>`<li>${e(m)}</li>`).join("")}</ul></div>`:""}`;return O(a,{id:"pmu",n:2,kicker:n.ch.pmu,title:n.pmu.title,text:n.pmu.text,image:(g=t.chapters)==null?void 0:g.pmu,body:p,flip:!0})}function Le(a){var s,l;let{site:t,t:n,L:o}=a,r=((s=t.journey)!=null?s:[]).filter(c=>o(c==null?void 0:c.title));if(!r.length)return"";let i=`<ol class="timeline">${r.map((c,p)=>`<li><span class="dot">${p+1}</span><div><b>${e(o(c.title))}</b>${o(c.text)?`<p>${e(o(c.text))}</p>`:""}</div></li>`).join("")}</ol>`;return O(a,{id:"journey",n:3,kicker:n.ch.journey,title:n.journey.title,text:n.journey.text,image:(l=t.chapters)==null?void 0:l.journey,body:i})}function Re(a){var s,l;let{site:t,t:n,L:o}=a,r=((s=t.aftercare)!=null?s:[]).filter(c=>o(c==null?void 0:c.when)&&o(c==null?void 0:c.text));if(!r.length)return"";let i=`<ol class="care">${r.map(c=>`<li><span class="when">${e(o(c.when))}</span><p>${e(o(c.text))}</p></li>`).join("")}</ol>`;return O(a,{id:"care",n:4,kicker:n.ch.care,title:n.care.title,text:n.care.text,image:(l=t.chapters)==null?void 0:l.care,body:i,flip:!0})}function qe({catalog:a,items:t,t:n,L:o,money:r,site:i,market:s}){var p,g;let l=o((p=i.insurance)==null?void 0:p[s.id]);if(!t.length)return"";let c=((g=a.categories)!=null?g:[]).filter(m=>t.some(b=>b.category===m.id));return`<section class="section section--soft" id="prices" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(n.prices.kicker)}</p><h2 id="pr-title" class="h2">${e(n.prices.title)}</h2><p class="lead">${e(n.prices.text)}</p></div>
    <div class="ptable">${c.map(m=>`<div class="pgroup"><h3>${e(o(m.name))}</h3><ul>${t.filter(b=>b.category===m.id).map(b=>`<li>
      <div><b>${e(o(b.name))}</b>${o(b.badge)?` <span class="tag">${e(o(b.badge))}</span>`:""}${b.minutes?`<small>${e(n.min.replace("{n}",b.minutes))}</small>`:""}</div>
      <dl>${b.variants.map($=>`<div><dt>${e(o($.label))}</dt><dd>${e(r($.price))}</dd></div>`).join("")}</dl>
    </li>`).join("")}</ul></div>`).join("")}</div>
    ${l?`<p class="ins">${f("card",18)} <span>${e(l)}</span></p>`:""}
  </div>
</section>`}function Ee(a){var N,C,j,y;let{site:t,items:n,t:o,L:r,money:i,channels:s,gform:l,market:c}=a;if(!n.length)return"";let p=o.book,g=Number((N=t.booking)==null?void 0:N.step)||30,m=((C=t.hours)!=null?C:[]).filter(h=>L(h.open)!=null&&L(h.close)!=null),b=m.length?Math.min(...m.map(h=>L(h.open))):540,$=m.length?Math.max(...m.map(h=>L(h.close))):1200,x=[];for(let h=b;h+60<=$;h+=g)x.push(Se(h));let k=((j=t.team)!=null?j:[]).filter(h=>h==null?void 0:h.name),d=n.map(h=>({id:h.id,m:Number(h.minutes)||90,v:h.variants.map(u=>({l:r(u.label),p:u.price,money:i(u.price)}))})),v=o.orderText.replace(/\{\w+\}/g,"\u2026"),w=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",S=h=>s.map((u,z)=>{var U,W;return`<button type="submit" class="btn ${h!=null?h:z?"btn--line":"btn--primary"} btn--lg" data-channel="${e(u)}" data-href="${e(q(u,(U=t.contact)!=null?U:{},v))}">${f(u,18)} ${e(u==="phone"?p.call:p.send.replace("{channel}",(W=o.via[u])!=null?W:u))}</button>`}).join(""),M=(h,u)=>u.map(z=>`<label class="opt opt--check"><input type="checkbox" name="${h}" value="${e(z)}"><span>${e(z)}</span></label>`).join(""),D=m.map(h=>({d:h.days,o:L(h.open),c:L(h.close)}));return`<section class="chapter chapter--book" id="book" aria-labelledby="book-title">
  <div class="ch-body">
    <p class="ch-n">05 <span>${e(o.ch.book)}</span></p>
    <h2 id="book-title" class="h2">${e(p.title)}</h2>
    <p class="lead">${e(p.text)}</p>
    <form class="order" data-book-form${w} data-svc='${e(JSON.stringify(d))}' data-hours='${e(JSON.stringify(D))}' data-step="${g}" data-lead="${Number((y=t.booking)==null?void 0:y.lead)||120}" data-text="${e(o.orderText)}" data-market="${e(`${c.id.toUpperCase()} \xB7 ${c.currency}`)}" novalidate>
      <div class="order-fields">
        <div class="fields">
          <label class="wide"><span>${e(p.service)} *</span><select name="service" data-svc-sel>${n.map((h,u)=>`<option value="${e(h.id)}"${u?"":" selected"}>${e(r(h.name))}</option>`).join("")}</select></label>
        </div>
        <fieldset class="opts"><legend>${e(p.option)}</legend><div class="row" data-vars>${n[0].variants.map((h,u)=>`<label class="opt"><input type="radio" name="variant" value="${e(r(h.label))}"${u?"":" checked"}><span>${e(r(h.label))} \xB7 ${e(i(h.price))}</span></label>`).join("")}</div></fieldset>
        <div class="fields">
          <label><span>${e(p.style)}</span><input name="style" placeholder="${e(p.styleHint)}" data-style></label>
          ${k.length?`<label><span>${e(p.artist)}</span><select name="artist"><option value="">${e(p.anyArtist)}</option>${k.map(h=>`<option>${e(h.name)}</option>`).join("")}</select></label>`:""}
          <label><span>${e(p.date)} *</span><input name="date" type="date" required data-date></label>
          <label><span>${e(p.time)} *</span><select name="time" required data-time>${x.map(h=>`<option>${h}</option>`).join("")}</select></label>
        </div>
        <p class="small muted" data-time-note data-none="${e(p.noTime)}" data-closed="${e(p.closedDay)}" hidden></p>
        <fieldset class="opts"><legend>${f("shield",16)} ${e(p.health)}</legend><div class="row">${M("health",p.healthList)}</div><p class="small muted">${e(p.healthNote)}</p></fieldset>
        <fieldset class="opts"><legend>${e(p.flags)}</legend><div class="row">${M("flag",p.flagList)}</div><p class="warn" data-flag-warn hidden>${e(p.flagWarn)}</p></fieldset>
        <div class="fields">
          <label><span>${e(p.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(p.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label class="wide"><span>${e(p.note)}</span><input name="note" placeholder="${e(p.noteHint)}"></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="total"><span>${e(p.total)}</span><b data-total>${e(i(n[0].variants[0].price))}</b></p>
        <p class="form-err" data-err hidden>${e(p.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${f("calendar",18)} <span>${e(p.submit)}</span></button></div>
        <noscript><p>${s.map(h=>{var u,z;return`<a href="${e(q(h,(u=t.contact)!=null?u:{},v))}" ${F(h)}>${e((z=o.via[h])!=null?z:h)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${l?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${f(l?"check":"arrow",22)} ${e(l?p.done:p.stepTitle)}</p>
        <p>${e(l?p.doneText:p.stepText)}</p>
        <div class="buy">${S(l?"btn--line":void 0)}</div>
        ${l?"":`<button type="button" class="link back" data-edit>${e(p.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Ae({site:a,t,L:n}){var r;let o=((r=a.team)!=null?r:[]).filter(i=>i==null?void 0:i.name);return o.length?`<section class="section" id="team" aria-labelledby="team-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.team.kicker)}</p><h2 id="team-title" class="h2">${e(t.team.title)}</h2></div>
    <ul class="team">${o.map(i=>`<li><span class="ava" aria-hidden="true">${e(we(i.name))}</span><b>${e(i.name)}</b><span class="muted">${e(n(i.role))}</span>${i.years?`<span class="yrs">${e(t.team.years.replace("{n}",i.years))}</span>`:""}${n(i.skills)?`<small>${e(n(i.skills))}</small>`:""}</li>`).join("")}</ul>
  </div>
</section>`:""}function Ve({site:a,t,url:n}){var r;let o=((r=a.album)!=null?r:[]).filter(i=>i==null?void 0:i.image);return o.length?`<section class="section section--soft" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(t.album.kicker)}</p><h2 id="album-title" class="h2">${e(t.album.title)}</h2></div>
    <ul class="album" data-album>${o.map((i,s)=>`<li${s>=ce?' class="is-more"':""}><a href="${e(P(n,i.image))}" data-zoom="${s}"><img sizes="${E.card}" src="${e(P(n,i.image))}" alt="" width="600" height="750" loading="lazy"></a></li>`).join("")}</ul>
    ${o.length>ce?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(t.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(t.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(t.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(t.album.prev)}">${f("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(t.album.next)}">${f("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function Be({site:a,t,L:n,lang:o}){let r=ae(a,t,o,"btn btn--line"),i=oe(a);return a.showReviews===!1||!i.length&&!r?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(t.reviews.title)}</h2></div>
    ${ie(i,o,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(l,c)=>`<span class="${c<s.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(s.text))}</blockquote>
      <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${re(s,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Fe({site:a,t,L:n}){var r;let o=((r=a.faq)!=null?r:[]).filter(i=>n(i==null?void 0:i.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(t.faq.title)}</h2>
    <div>${o.map((i,s)=>`<details${s===0?" open":""}><summary>${e(n(i.q))}</summary><p>${e(n(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Oe({site:a,t,L:n,channels:o}){var l,c,p;let r=(l=a.contact)!=null?l:{},i=encodeURIComponent((c=r.mapQuery)!=null?c:n(r.address)),s=g=>g.length===7?t.visit.everyDay:Q(g,t.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(t.visit.title)}</h2>
      ${I(a,t)}
      ${((p=a.hours)!=null?p:[]).length?`<table class="hours"><tbody>${a.hours.map(g=>`<tr><th scope="row">${e(s(g.days))}</th><td>${e(g.open)} \u2013 ${e(g.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(r.address)?`<p class="addr">${f("pin",18)} ${e(n(r.address))}</p>`:""}
      <div class="actions">
        <a class="btn btn--line" href="https://www.google.com/maps/dir/?api=1&amp;destination=${i}" target="_blank" rel="noopener">${e(t.visit.directions)} ${f("arrow",16)}</a>
        ${o.map(g=>{var m;return`<a class="btn btn--line" href="${e(q(g,r))}" ${F(g)}>${f(g,18)} ${e((m=t.via[g])!=null?m:g)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(t.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ge({site:a,t,L:n,market:o}){var s,l;let r=(s=a.contact)!=null?s:{},i=Object.entries((l=a.social)!=null?l:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(a.name)}</p><p class="muted">${e(n(a.tagline))}</p></div>
    <div><p class="foot-h">${e(t.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(t.footer.hotline)}: <a href="tel:${T(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(t.footer.follow)}</p><ul>${i.map(([c,p])=>`<li><a href="${e(p)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${se(a,t,o.lang)}</div>
</footer>`}function He({site:a,market:t,L:n,abs:o,items:r}){var l,c,p;let i=(l=a.contact)!=null?l:{},s=a.heroImage||((c=r[0])==null?void 0:c.image);return{"@context":"https://schema.org","@type":"MedicalClinic",medicalSpecialty:"Chiropractic",name:a.name,url:o(`${t.id}/`),...s?{image:o(A(s))}:{},description:n(a.intro),telephone:i.phone,email:i.email,address:{"@type":"PostalAddress",streetAddress:n(i.address)},currenciesAccepted:t.currency,openingHoursSpecification:X((p=a.hours)!=null?p:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:a.name,itemListElement:r.flatMap(g=>g.variants.map(m=>({"@type":"Offer",name:`${n(g.name)} \xB7 ${n(m.label)}`,price:m.price,priceCurrency:t.currency,itemOffered:{"@type":"Service",name:n(g.name)}})))}}}var Ie=({site:a,L:t})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.filter(n=>t(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:t(n.q),acceptedAnswer:{"@type":"Answer",text:t(n.a)}}))});export{nt as renderSite};
