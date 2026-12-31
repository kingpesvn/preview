var de={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,n=>de[n]);function O(t,n,a="vi"){var o,r,i;return t==null?"":typeof t!="object"?String(t):(i=(r=(o=t[n])!=null?o:t[a])!=null?r:Object.values(t)[0])!=null?i:""}var he={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},N=t=>{var n;return(n=he[t])!=null?n:"en-US"};function ue(t,n="1"){if(n==="0.99")return Math.max(.99,Math.ceil(t)-.01);let a=Number(n)||1;return Math.max(a,Math.round(t/a)*a)}function V(t,n){var o,r;if(n.default)return t.basePrice;let a=(r=(o=t.prices)==null?void 0:o[n.id])!=null?r:{mode:"auto"};return a.mode==="hidden"?null:a.mode==="manual"?a.amount:ue(t.basePrice*n.rate,n.rounding)}var me=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function _(t,n){let a={style:"currency",currency:n.currency};return me.has(n.currency)&&(a.maximumFractionDigits=0),new Intl.NumberFormat(N(n.lang),a).format(t)}function K(t="/"){let n=t.endsWith("/")?t:`${t}/`;return(a="")=>n+String(a).replace(/^\//,"")}var ge=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,C=(t,n)=>{let a=ge(n);return a==null?n:t(a)},T=(t="")=>String(t).replace(/\D/g,"");function B(t,n,a=""){switch(t){case"phone":return`tel:${T(n.phone)}`;case"zalo":return`https://zalo.me/${T(n.zalo||n.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(n.messenger)}`;case"whatsapp":return`https://wa.me/${T(n.whatsapp)}${a?`?text=${encodeURIComponent(a)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(n.kakao)}/chat`;case"email":return`mailto:${n.email}${a?`?subject=${encodeURIComponent(a)}`:""}`;default:return"#"}}var A=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,fe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function J(t){if(!t||typeof t!="string")return null;let n;try{n=new URL(t.trim())}catch{return{error:"not-google"}}if(n.hostname==="forms.gle")return{error:"short-link"};let a=n.hostname==="docs.google.com"&&n.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!a)return{error:"not-google"};let o={};for(let[r,i]of n.searchParams){if(!/^entry\.\d+$/.test(r))continue;let s=i.trim().replace(/^\{|\}$/g,"").toLowerCase();fe.includes(s)&&(o[s]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${a[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var F={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var ve={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,n=20,a="")=>{var o;return`<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${(o=ve[t])!=null?o:""}</svg>`};function Y(t){var a,o;return(o=(a=new Intl.NumberFormat(N(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:a.value)!=null?o:t.currency}var X=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',Q=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var Z={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},be=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ye=t=>{var n;try{let a=new URL(String((n=t.googleReview)!=null?n:"").trim());return a.protocol==="https:"&&be.test(a.hostname)?a.href:""}catch{return""}},ee=(t,n,a,o="btn btn--line")=>{var s;let r=ye(t);if(!r)return"";let i=typeof n.reviews=="object"&&((s=n.reviews)==null?void 0:s.google)||Z[a]||Z.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${v("star",16)} ${e(i)}</a></p>`},E={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},te={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ae=t=>{var n;return((n=t.reviews)!=null?n:[]).filter(a=>a&&(a.name||a.text)&&!(typeof a.text=="object"&&a.text&&!Object.values(a.text).some(Boolean)&&!a.name))};function ne(t,n){var i,s,c;let a=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=t==null?void 0:t.date)!=null?i:"").trim());if(!a)return"";let o=new Date(Date.UTC(+a[1],+a[2]-1,+((s=a[3])!=null?s:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=te[n])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function $e(t,n){var s,c;let a=t.filter(l=>l.rating>=1&&l.rating<=5);if(a.length<2)return"";let o=a.reduce((l,h)=>l+Number(h.rating),0)/a.length,r=(s=E[n])!=null?s:E.en,i=new Intl.NumberFormat((c=te[n])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function oe(t,n,a,o){var s;if(!t.length)return"";let r=(s=E[n])!=null?s:E.en,i=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?r.prev:r.next)}">${v("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${$e(t,n)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${a} rv-track" tabindex="0">${t.map(o).join("")}</div>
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
upd()}})()<\/script>`;var re=(t,n,a)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(a==="vi"||a==="ja"?a:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(n.footer.madeWith)}</a>`;function se({site:t,markets:n,url:a,abs:o}){var s;let r=(s=n.find(c=>c.default))!=null?s:n[0],i=n.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${n.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(i)}, root = ${JSON.stringify(a(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${n.map(c=>`<a href="${a(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var xe="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;1,500&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Inter:wght@400;500;600;700&display=swap",q=t=>String(t!=null?t:"").split(/\n\s*\n/).map(n=>n.trim()).filter(Boolean),G=["hardcover","paperback","ebook","audio"],Me={hardcover:"book",paperback:"book",ebook:"laptop",audio:"music"};function we(t,n){var a;return((a=t.products)!=null?a:[]).map(o=>{var r;return{...o,formats:((r=o.formats)!=null?r:[]).map(i=>({...i,price:V(i,n)})).filter(i=>i.price!=null&&G.includes(i.id)).sort((i,s)=>G.indexOf(i.id)-G.indexOf(s.id))}}).filter(o=>o.formats.length)}function Se({pages:t=0,wpp:n=275,wpm:a=250,daily:o=30}){let r=Math.round(t*n/Math.max(1,a));return{minutes:r,days:o>0?Math.ceil(r/o):0}}function ot({qty:t=1,subtotal:n=0,first:a=0,extra:o=0,freeOver:r=0}){return t<1||r>0&&n>=r?0:a+o*(t-1)}function rt({site:t,catalog:n,i18n:a,template:o,basePath:r="/",siteUrl:i=t.domain}){let s=K(r),c=p=>new URL(s(p),i).href,l=n.markets,h=J(t.bookingForm),m=h&&!h.error?h:null,u=l.map(p=>{var k,w,b,H,I,U,W;let f=p.lang,y=(w=(k=a[f])!=null?k:a.en)!=null?w:a.vi,$=x=>O(x,f,"en"),P=(H=(b=t.bookingChannels)==null?void 0:b[p.id])!=null?H:["email"],M=x=>Number.isInteger(x)?new Intl.NumberFormat(N(f),{style:"currency",currency:p.currency,maximumFractionDigits:0}).format(x):_(x,p),z=x=>{var R;return x&&Number(x.basePrice)&&(R=V(x,p))!=null?R:0},S=we(n,p),D=((I=n.categories)!=null?I:[]).filter(x=>$(x==null?void 0:x.name)&&S.some(R=>R.category===x.id)),d=(U=t.timezone)!=null?U:"America/New_York",g={site:t,catalog:n,market:p,markets:l,lang:f,t:y,L:$,url:s,abs:c,channels:P,money:M,conv:z,template:o,gform:m,books:S,series:D,tz:d,contact:(W=t.contact)!=null?W:{}};return{path:`${p.id}/index.html`,html:De(g)}});return u.push({path:"index.html",html:se({site:t,markets:l,url:s,abs:c})}),u}var ie=t=>{var n;return(n=t.find(a=>a.featured))!=null?n:[...t].sort((a,o)=>(Number(o.year)||0)-(Number(a.year)||0))[0]};function De(t){var S,D,d,g,k,w;let{site:n,market:a,markets:o,lang:r,t:i,L:s,url:c,abs:l,contact:h,tz:m,books:u}=t,p=`${n.name} \xB7 ${s(n.tagline)}`,f=(S=n.theme)!=null?S:{},y=["primary","ink","bg","surface","soft","accent"].filter(b=>f[b]).map(b=>`--${b}:${f[b]}`).join(";"),$=(D=o.find(b=>b.default))!=null?D:o[0],P=o.map(b=>({id:b.id,lang:b.lang,country:b.country,currency:b.currency,href:c(`${b.id}/`)})),M=ie(u),z=M!=null&&M.image?C(c,M.image):c("assets/photos/hero.webp");return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(p)}</title>
<meta name="description" content="${e(s(n.intro))}">
<link rel="canonical" href="${l(`${a.id}/`)}">
${o.map(b=>`<link rel="alternate" hreflang="${e(b.lang)}-${e(b.country)}" href="${l(`${b.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${$.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(p)}">
<meta property="og:description" content="${e(s(n.intro))}">
<meta property="og:url" content="${l(`${a.id}/`)}">
<meta property="og:site_name" content="${e(n.name)}">
<meta property="og:image" content="${e(new URL(z,l("")).href)}">
<meta name="theme-color" content="${e((d=f.bg)!=null?d:"#F6F1E9")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${xe}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${y}}</style>
<noscript><style>.rt-out,.ev-left,.ev-local{display:none}</style></noscript>
${A(He(t))}${((g=n.faq)!=null?g:[]).length?A(Ie(t)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(a.id)}" data-markets='${e(JSON.stringify(P))}' data-tz="${e(m)}" data-locale="${e(N(r))}" data-wa="${e(T((k=h.whatsapp)!=null?k:""))}" data-email="${e((w=h.email)!=null?w:"")}" data-copied="${e(i.copied)}" data-money='${e(JSON.stringify({locale:N(r),currency:a.currency}))}'>
<a class="skip" href="#main">${e(i.skip)}</a>
${Q(i)}
${ze(t)}
<main id="main">
${[je,Te,Ce,qe,Re,Le,Oe,Ve,Be,Ae,Fe].map(b=>b(t)).join(`
`)}
</main>
${Ge(t)}
<nav class="dock" aria-label="Menu">
  <a href="#books">${v("book",20)}<span>${e(i.nav.books)}</span></a>
  <a class="primary" href="#signed">${v("gift",20)}<span>${e(i.nav.signed)}</span></a>
</nav>
</body>
</html>
`}var Ne=t=>[["#books",t.nav.books],["#reading",t.nav.reading],["#signed",t.nav.signed],["#events",t.nav.events],["#about",t.nav.about],["#contact",t.nav.contact]];function ze({site:t,market:n,markets:a,t:o,L:r,url:i,lang:s}){let c=Ne(o);return`<header class="mast">
  <div class="wrap mast-top">
    <p class="mast-date" data-today data-lang="${e(N(s))}"></p>
    ${r(t.heroKicker)?`<p class="mast-issue">${e(r(t.heroKicker))}</p>`:""}
    <div class="mast-end">
      ${a.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${v("globe",16)}<span>${e(n.id.toUpperCase())}<span class="cur"> \xB7 ${e(Y(n))}</span></span></summary>
        <ul>${a.map(l=>`<li><a href="${i(`${l.id}/`)}" hreflang="${e(l.lang)}"${l.id===n.id?' aria-current="true"':""}>${e(l.country)} \xB7 ${e(l.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--accent btn--sm" href="#newsletter">${v("email",16)} ${e(o.nav.newsletter)}</a>
    </div>
  </div>
  <div class="wrap mast-name"><a href="${i(`${n.id}/`)}">${t.logo?`<img src="${e(C(i,t.logo))}" alt="" width="56" height="56">`:""}<span>${e(t.name)}</span></a></div>
  <nav class="wrap mast-nav" aria-label="Menu">${c.map(([l,h],m)=>`<a href="${l}"><b>${String(m+1).padStart(2,"0")}</b> ${e(h)}</a>`).join("")}</nav>
  <details class="mnav wrap">
    <summary>${v("menu",20)} ${e(o.nav.openMenu)}</summary>
    <nav aria-label="Menu">${c.map(([l,h],m)=>`<a href="${l}"><b>${String(m+1).padStart(2,"0")}</b> ${e(h)}</a>`).join("")}</nav>
  </details>
</header>`}function le({site:t,L:n,url:a,series:o},r,i="",s=!1){let c=o.find(h=>h.id===r.category),l=t.coverText!==!1;return`<span class="bcover ${i}"${l?"":" data-plain"}>
    ${r.image?`<img src="${e(C(a,r.image))}" alt="${l?"":e(n(r.name))}" width="800" height="1200"${s?' fetchpriority="high"':` loading="lazy" sizes="${F.card}"`}>`:""}
    ${l?`<span class="bc-text" aria-hidden="true">${c&&r.seriesNo?`<small>${e(n(c.name))} \xB7 ${e(String(r.seriesNo))}</small>`:""}<b>${e(n(r.name))}</b><em>${e(t.name)}</em></span>`:""}
  </span>`}var ce=(t,n)=>{var a;return(a=t.formats[n])!=null?a:n},Pe=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;function pe({t,money:n},a){return`<ul class="fmts">${a.formats.map(o=>{var i;let r=`${v((i=Me[o.id])!=null?i:"book",16)}<span>${e(ce(t,o.id))}</span><b>${e(n(o.price))}</b>`;return o.url?`<li><a class="fmt" href="${e(o.url)}" target="_blank" rel="noopener">${r}</a></li>`:a.signed&&(o.id==="hardcover"||o.id==="paperback")?`<li><a class="fmt" href="#signed" data-pick-book="${e(a.id)}" data-pick-fmt="${e(o.id)}">${r}</a></li>`:`<li><span class="fmt">${r}</span></li>`}).join("")}</ul>`}function je(t){var h,m,u;let{site:n,t:a,L:o,books:r,series:i}=t,s=ie(r);if(!s)return"";let c=i.find(p=>p.id===s.category),l=((h=n.press)!=null?h:[]).filter(p=>o(p==null?void 0:p.quote))[0];return`<section class="cover">
  <div class="wrap feat">
    <figure class="feat-fig">${le(t,s,"bcover--xl",!0)}</figure>
    <div class="feat-copy">
      <p class="kicker">${e(o(s.badge)||a.feature.kicker)}</p>
      <h1>${e(o(s.name))}</h1>
      <p class="feat-meta">${c?`${e(o(c.name))}${s.seriesNo?` \xB7 ${e(a.shelf.book.replace("{n}",String(s.seriesNo)))}`:""} \xB7 `:""}${e(String((m=s.year)!=null?m:""))}${s.pages?` \xB7 ${e(a.shelf.pages.replace("{n}",String(s.pages)))}`:""}</p>
      ${o(s.description)?`<p class="lead dropcap">${e(o(s.description))}</p>`:""}
      ${pe(t,s)}
      <div class="actions">
        ${q(o(s.excerpt)).length?`<a class="btn btn--accent btn--lg" href="#excerpt">${v("book",18)} ${e(a.feature.read)}</a>`:""}
        ${s.signed?`<a class="link" href="#signed" data-pick-book="${e(s.id)}">${e(a.feature.signed)} ${v("arrow",16)}</a>`:""}
      </div>
      ${l?`<blockquote class="pull">\u201C${e(o(l.quote))}\u201D<cite>${e((u=o(l.outlet))!=null?u:"")}</cite></blockquote>`:""}
    </div>
  </div>
  ${o(n.tagline)?`<p class="wrap feat-tag">${e(o(n.tagline))}</p>`:""}
</section>`}var j=(t,n,a,o,r)=>`<header class="sec-head"><p class="sec-no">${t}</p><div><p class="kicker">${e(n)}</p><h2 id="${o}" class="h2">${e(a)}</h2>${r?`<p class="lead">${e(r)}</p>`:""}</div></header>`;function Te(t){let{t:n,L:a,books:o,series:r}=t;if(!o.length)return"";let i=n.shelf;return`<section class="sec" id="books" aria-labelledby="bk-title">
  <div class="wrap">
    ${j("01",i.kicker,i.title,"bk-title",i.text)}
    ${r.length>1?`<div class="chips" role="group" aria-label="${e(i.filter)}" data-series><button type="button" aria-pressed="true" data-s="">${e(i.all)}</button>${r.map(s=>`<button type="button" aria-pressed="false" data-s="${e(s.id)}">${e(a(s.name))}</button>`).join("")}</div>`:""}
    <ul class="shelf" data-shelf>${o.map((s,c)=>{var h,m;let l=r.find(u=>u.id===s.category);return`<li class="book" data-s="${e((h=s.category)!=null?h:"")}" id="book-${e(s.id)}">
      ${le(t,s)}
      <div class="book-info">
        <p class="book-s">${l?e(a(l.name)):""}${l&&s.seriesNo?` \xB7 ${e(i.book.replace("{n}",String(s.seriesNo)))}`:""}</p>
        <h3>${e(a(s.name))}</h3>
        <p class="book-meta">${e(String((m=s.year)!=null?m:""))}${s.pages?` \xB7 ${e(i.pages.replace("{n}",String(s.pages)))}`:""}${s.audioMinutes?` \xB7 ${v("music",13)} ${e(Pe(Number(s.audioMinutes)))}`:""}${a(s.badge)?` <span class="tag">${e(a(s.badge))}</span>`:""}</p>
        ${a(s.description)?`<details class="blurb"><summary>${e(i.blurb)}</summary><p>${e(a(s.description))}</p></details>`:""}
        ${pe(t,s)}
      </div>
    </li>`}).join("")}</ul>
    ${a(t.site.retailNote)?`<p class="small muted center">${e(a(t.site.retailNote))}</p>`:""}
  </div>
</section>`}function Ce(t){var M,z,S,D;let{site:n,t:a,L:o,books:r,series:i}=t,s=r.filter(d=>Number(d.pages)>0);if(!s.length)return"";let c=a.reading,l=((M=n.speeds)!=null?M:[]).filter(d=>(d==null?void 0:d.id)&&Number(d.wpm)>0),h=l.length?l:[{id:"avg",name:c.avg,wpm:250}],m=((z=n.dailyMinutes)!=null?z:[15,30,60]).map(Number).filter(d=>d>0),u=Number(n.wpp)||275,p=[...i.filter(d=>s.filter(g=>g.category===d.id).length>1),{id:"",name:null}],f=d=>s.filter(g=>!d||g.category===d).sort((g,k)=>d?(Number(g.seriesNo)||0)-(Number(k.seriesNo)||0):(Number(g.year)||0)-(Number(k.year)||0)),y=s.map(d=>({id:d.id,p:Number(d.pages),a:Number(d.audioMinutes)||0})),$=(S=h.find(d=>d.default))!=null?S:h[Math.floor(h.length/2)],P=Se({pages:f(p[0].id).reduce((d,g)=>d+Number(g.pages),0),wpp:u,wpm:Number($.wpm),daily:(D=m[1])!=null?D:m[0]});return`<section class="sec sec--paper" id="reading" aria-labelledby="rd-title">
  <div class="wrap">
    ${j("02",c.kicker,c.title,"rd-title",c.text)}
    <form class="reader" data-reader data-wpp="${u}" data-books='${e(JSON.stringify(y))}' data-l='${e(JSON.stringify({hours:c.hours,days:c.days,finish:c.finish,audio:c.audioLine,each:c.each}))}' onsubmit="return false">
      <div class="reader-opts">
        <fieldset><legend>${e(c.which)}</legend><div class="chips">${p.map((d,g)=>`<label><input type="radio" name="grp" value="${e(d.id)}"${g?"":" checked"}><span>${e(d.name?o(d.name):c.allBooks)}</span></label>`).join("")}</div></fieldset>
        <fieldset><legend>${e(c.speed)}</legend><div class="chips">${h.map(d=>`<label><input type="radio" name="wpm" value="${Number(d.wpm)}"${d===$?" checked":""}><span>${e(o(d.name)||d.id)} <small>${e(c.wpm.replace("{n}",String(d.wpm)))}</small></span></label>`).join("")}</div></fieldset>
        <fieldset><legend>${e(c.daily)}</legend><div class="chips">${m.map((d,g)=>`<label><input type="radio" name="daily" value="${d}"${g===1||m.length===1?" checked":""}><span>${e(c.min.replace("{n}",String(d)))}</span></label>`).join("")}</div></fieldset>
      </div>
      <div class="reader-out">
        ${p.map((d,g)=>`<ol class="rorder" data-grp="${e(d.id)}"${g?" hidden":""}>${f(d.id).map(k=>{var w;return`<li data-id="${e(k.id)}"><b>${e(o(k.name))}</b><span>${e(String((w=k.year)!=null?w:""))} \xB7 ${e(c.pagesShort.replace("{n}",String(k.pages)))}</span><em class="rt-out" data-each></em></li>`}).join("")}</ol>`).join("")}
        <p class="rt-total"><span>${e(c.total)}</span><b data-rt-hours>${e(c.hours.replace("{n}",String(Math.round(P.minutes/6)/10)))}</b></p>
        <p class="rt-out" data-rt-days></p>
        <p class="rt-out small muted" data-rt-audio></p>
      </div>
    </form>
  </div>
</section>`}function qe(t){var D;let{site:n,t:a,L:o,books:r,money:i,conv:s,channels:c,gform:l,market:h,contact:m}=t,u=r.filter(d=>d.signed).map(d=>({...d,print:d.formats.filter(g=>g.id==="hardcover"||g.id==="paperback")})).filter(d=>d.print.length);if(!u.length)return"";let p=a.signed,f=(D=n.shipping)!=null?D:{},y={first:s(f),extra:s(f.extra),freeOver:s(f.freeOver),days:Number(f.days)||5},$=Number(n.inscriptionMax)||80,P=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",M=a.orderText.replace(/\{\w+\}/g,"\u2026"),z=d=>c.map((g,k)=>{var w;return`<button type="submit" class="btn ${d!=null?d:k?"btn--line":"btn--accent"}" data-channel="${e(g)}" data-href="${e(B(g,m,M))}">${v(g,18)} ${e(g==="phone"?p.call:p.send.replace("{channel}",(w=a.via[g])!=null?w:g))}</button>`}).join(""),S=u.map(d=>({id:d.id,n:o(d.name),f:Object.fromEntries(d.print.map(g=>[g.id,g.price]))}));return`<section class="sec" id="signed" aria-labelledby="sg-title">
  <div class="wrap">
    ${j("03",p.kicker,p.title,"sg-title",o(n.signedNote)||p.text)}
    <form class="order" data-order novalidate${P} data-text="${e(a.orderText)}" data-market="${e(`${h.id.toUpperCase()} \xB7 ${h.currency}`)}" data-currency="${e(h.currency)}"
      data-d='${e(JSON.stringify({books:S,ship:y}))}' data-l='${e(JSON.stringify({ship:p.shipL,free:p.shipFree,ships:p.ships,line:p.line,fmt:a.formats}))}'>
      <div class="order-main">
        <label class="field"><span>${e(p.book)}</span><select name="book">${u.map(d=>`<option value="${e(d.id)}">${e(o(d.name))}</option>`).join("")}</select></label>
        <fieldset class="field"><legend>${e(p.format)}</legend><div class="chips" data-fmts>${["hardcover","paperback"].map((d,g)=>`<label data-fmt="${d}"><input type="radio" name="fmt" value="${d}"${g?"":" checked"}><span>${e(ce(a,d))} <small data-fmt-price="${d}"></small></span></label>`).join("")}</div></fieldset>
        <label class="field field--qty"><span>${e(p.qty)}</span><input name="qty" type="number" min="1" max="10" value="1" inputmode="numeric"></label>
        <label class="field"><span>${e(p.to)}</span><input name="to" maxlength="40" placeholder="${e(p.toHint)}"></label>
        <label class="field"><span>${e(p.message)} <small data-left>${$}</small></span><textarea name="message" rows="2" maxlength="${$}" placeholder="${e(p.messageHint)}"></textarea></label>
        <p class="small muted">${e(p.inscriptionNote)}</p>
      </div>
      <aside class="order-side">
        <div class="ticket">
          <p class="ticket-h">${e(p.estimate)}</p>
          <dl class="lines" data-lines></dl>
          <p class="total"><span>${e(p.total)}</span><b data-total>\u2014</b></p>
          <p class="small" data-ships></p>
          <p class="small muted">${e(o(f.note)||p.note)}</p>
        </div>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(p.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(p.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
          </div>
          <label class="field"><span>${e(p.address)} *</span><textarea name="address" rows="2" autocomplete="street-address" required maxlength="240"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(p.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${v("gift",18)} ${e(p.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${v(l?"check":"arrow",22)} ${e(l?p.done:p.stepTitle)}</p>
          <p>${e(l?p.doneText:p.stepText)}</p>
          <div class="actions">${z(l?"btn--line":void 0)}</div>
          ${l?"":`<button type="button" class="link" data-edit>${e(p.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </aside>
    </form>
  </div>
</section>`}function Re(t){var h;let{site:n,t:a,L:o,books:r}=t,i=(h=r.find(m=>m.featured&&q(o(m.excerpt)).length))!=null?h:r.find(m=>q(o(m.excerpt)).length);if(!i)return"";let s=q(o(i.excerpt)),c=s.join(" ").split(/\s+/).length,l=Math.max(1,Math.round(c/250));return`<section class="sec sec--paper" id="excerpt" aria-labelledby="ex-title">
  <div class="wrap excerpt">
    ${j("04",a.excerpt.kicker,o(i.name),"ex-title",a.excerpt.time.replace("{n}",String(l)))}
    <article class="ex-body">${s.map((m,u)=>`<p${u===0?' class="dropcap"':""}>${e(m)}</p>`).join("")}</article>
    <p class="ex-end">${e(a.excerpt.end)} <a class="link" href="#book-${e(i.id)}">${e(a.excerpt.cta)} ${v("arrow",16)}</a></p>
  </div>
</section>`}var L=t=>String(t).padStart(2,"0");function Ee(t,n,a,o){var m;let r=String(n.date).replace(/-/g,""),[i,s]=String((m=n.time)!=null?m:"18:00").split(":").map(Number),c=i*60+s+(Number(n.minutes)||90),l=`${r}T${L(i)}${L(s)}00/${r}T${L(Math.floor(c/60)%24)}${L(c%60)}00`;return`https://calendar.google.com/calendar/render?${new URLSearchParams({action:"TEMPLATE",text:`${t.name}: ${a(n.title)}`,dates:l,ctz:n.tz||o,location:[a(n.place),a(n.city)].filter(Boolean).join(", "),details:n.url||""}).toString()}`}function Le(t){var m;let{site:n,t:a,L:o,market:r,tz:i,lang:s}=t,c=((m=n.events)!=null?m:[]).filter(u=>{var p;return/^\d{4}-\d{2}-\d{2}$/.test((p=u==null?void 0:u.date)!=null?p:"")&&o(u.title)&&(!u.markets||u.markets.includes(r.id))}).sort((u,p)=>{var f,y;return(u.date+((f=u.time)!=null?f:"")).localeCompare(p.date+((y=p.time)!=null?y:""))});if(!c.length)return"";let l=a.events,h=u=>{let[p,f,y]=u.split("-").map(Number),$=new Date(Date.UTC(p,f-1,y));return{day:String(y),mon:new Intl.DateTimeFormat(N(s),{month:"short",timeZone:"UTC"}).format($),wd:new Intl.DateTimeFormat(N(s),{weekday:"long",timeZone:"UTC"}).format($)}};return`<section class="sec" id="events" aria-labelledby="ev-title">
  <div class="wrap">
    ${j("05",l.kicker,l.title,"ev-title",l.text)}
    <ul class="events" data-events data-l='${e(JSON.stringify({today:l.today,tomorrow:l.tomorrow,left:l.left,local:l.local}))}'>${c.map(u=>{var f,y,$;let p=h(u.date);return`<li class="ev" data-date="${e(u.date)}" data-time="${e((f=u.time)!=null?f:"")}" data-tz="${e(u.tz||i)}" data-type="${e((y=u.type)!=null?y:"")}">
        <p class="ev-date"><b>${e(p.day)}</b><span>${e(p.mon)}</span></p>
        <div class="ev-info">
          <p class="ev-type">${e(($=l.types[u.type])!=null?$:"")}<span class="ev-left" data-left></span></p>
          <h3>${e(o(u.title))}</h3>
          <p class="muted">${e(p.wd)}${u.time?` \xB7 ${e(u.time)}`:""}${u.type==="virtual"?` (${e(u.tz||i)})`:""}${o(u.place)||o(u.city)?` \xB7 ${e([o(u.place),o(u.city)].filter(Boolean).join(", "))}`:""}</p>
          ${u.type==="virtual"?'<p class="ev-local small" data-local></p>':""}
        </div>
        <div class="ev-act">
          ${u.url?`<a class="btn btn--line btn--sm" href="${e(u.url)}" target="_blank" rel="noopener">${e(u.type==="virtual"?l.join:l.details)}</a>`:""}
          <a class="link" href="${e(Ee(n,u,o,i))}" target="_blank" rel="noopener">${v("calendar",15)} ${e(l.cal)}</a>
        </div>
      </li>`}).join("")}</ul>
    <p class="muted center" data-ev-empty hidden>${e(l.empty)}</p>
  </div>
</section>`}function Oe({site:t,t:n,L:a,contact:o}){let r=t.newsletter;if(!r||t.showNewsletter===!1)return"";let i=n.news,s=r.url||(o.email?`mailto:${o.email}?subject=${encodeURIComponent(i.subject)}`:"");return s?`<section class="sec sec--ink" id="newsletter" aria-labelledby="nl-title">
  <div class="wrap news">
    <div>
      <p class="kicker">${e(i.kicker)}</p>
      <h2 id="nl-title" class="h2">${e(a(r.title)||i.title)}</h2>
      <p class="lead">${e(a(r.text)||i.text)}</p>
    </div>
    <form class="news-form" data-news action="${e(s)}" data-subject="${e(i.subject)}" data-ok="${e(i.ok)}">
      ${a(r.gift)?`<p class="news-gift">${v("gift",18)} ${e(a(r.gift))}</p>`:""}
      <label class="field"><span>${e(i.email)}</span><input name="email" type="email" autocomplete="email" required maxlength="120" placeholder="you@example.com"></label>
      <button class="btn btn--accent btn--full" type="submit">${e(i.cta)}</button>
      <p class="small">${e(i.privacy)}</p>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`:""}function Ve({site:t,t:n,L:a,url:o}){var c,l;let r=(c=t.about)!=null?c:{};if(!a(r.text)&&!a(t.bioShort))return"";let i=n.about,s=[["short",i.short,a(t.bioShort)],["long",i.long,a(t.bioLong)]].filter(h=>h[2]);return`<section class="sec sec--paper" id="about" aria-labelledby="ab-title">
  <div class="wrap">
    ${j("06",i.kicker,i.title,"ab-title")}
    <div class="about">
      <figure class="about-fig"><img src="${e(C(o,r.image||"photos/desk.webp"))}" alt="" width="1000" height="750" loading="lazy" sizes="${F.wide}">${a(r.caption)?`<figcaption>${e(a(r.caption))}</figcaption>`:""}</figure>
      <div class="about-copy">
        ${q(a(r.text)).map((h,m)=>`<p${m===0?' class="dropcap"':""}>${e(h)}</p>`).join("")}
        ${a(r.quote)?`<blockquote class="pull">\u201C${e(a(r.quote))}\u201D</blockquote>`:""}
      </div>
    </div>
    ${s.length?`<div class="press">
      <h3>${e(i.press)}</h3>
      <div class="bios">${s.map(([h,m,u])=>`<div class="bio"><p class="bio-h"><b>${e(m)}</b> <small>${e(i.words.replace("{n}",String(u.split(/\s+/).length)))}</small></p><p data-bio="${h}">${e(u)}</p><button type="button" class="link" data-copy="${h}" data-done="${e(i.copied)}">${e(i.copy)}</button></div>`).join("")}</div>
      ${((l=t.press)!=null?l:[]).filter(h=>a(h==null?void 0:h.quote)).length?`<ul class="quotes">${t.press.filter(h=>a(h==null?void 0:h.quote)).map(h=>{var m;return`<li><blockquote>\u201C${e(a(h.quote))}\u201D</blockquote><cite>${e((m=a(h.outlet))!=null?m:"")}</cite></li>`}).join("")}</ul>`:""}
    </div>`:""}
  </div>
</section>`}function Be({site:t,t:n,L:a,lang:o}){let r=ee(t,n,o,"btn btn--line"),i=ae(t);return t.showReviews===!1||!i.length&&!r?"":`<section class="sec" aria-labelledby="rev-title">
  <div class="wrap">
    <h2 id="rev-title" class="h2 center">${e(n.reviews.title)}</h2>
    ${oe(i,o,"reviews",s=>`<figure class="review">
      <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(c,l)=>`<span class="${l<s.rating?"on":""}">${v("star",15)}</span>`).join("")}</p>
      <blockquote>${e(a(s.text))}</blockquote>
      <figcaption>${e(s.name)}${a(s.bought)?`<small>${e(a(s.bought))}</small>`:""}${ne(s,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ae({site:t,t:n,L:a}){var r;let o=((r=t.faq)!=null?r:[]).filter(i=>a(i==null?void 0:i.q));return o.length?`<section class="sec sec--paper" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(n.faq.title)}</h2>
    <div>${o.map((i,s)=>`<details${s===0?" open":""}><summary>${e(a(i.q))}</summary><p>${e(a(i.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Fe({site:t,t:n,L:a,channels:o,contact:r}){var c;let i=((c=t.desks)!=null?c:[]).filter(l=>a(l==null?void 0:l.title)&&l.email),s=n.contact;return`<section class="sec" id="contact" aria-labelledby="ct-title">
  <div class="wrap">
    ${j("07",s.kicker,s.title,"ct-title",s.text)}
    ${i.length?`<ul class="desks">${i.map(l=>`<li><p class="desk-h">${e(a(l.title))}</p>${l.name?`<p>${e(l.name)}</p>`:""}${a(l.note)?`<p class="muted small">${e(a(l.note))}</p>`:""}<a class="link" href="mailto:${e(l.email)}">${v("email",15)} ${e(l.email)}</a></li>`).join("")}</ul>`:""}
    <div class="actions center-row">${o.map(l=>{var h;return`<a class="btn btn--line" href="${e(B(l,r))}" ${X(l)}>${v(l,18)} ${e((h=n.via[l])!=null?h:l)}</a>`}).join("")}</div>
    ${a(r.address)?`<p class="muted small center">${v("pin",14)} ${e(a(r.address))}</p>`:""}
  </div>
</section>`}function Ge({site:t,t:n,L:a,market:o,contact:r}){var s;let i=Object.entries((s=t.social)!=null?s:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(a(t.tagline))}</p>${a(t.legal)?`<p class="small muted">${e(a(t.legal))}</p>`:""}</div>
    <div><p class="foot-h">${e(n.footer.contact)}</p><ul>
      ${r.phone?`<li><a href="tel:${T(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${a(r.address)?`<li>${e(a(r.address))}</li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(n.footer.follow)}</p><ul>${i.map(([c,l])=>`<li><a href="${e(l)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${re(t,n,o.lang)}</div>
</footer>`}function He({site:t,market:n,L:a,abs:o,url:r,books:i}){var c;return{"@context":"https://schema.org","@graph":[{...{"@type":"Person",name:t.name,url:o(`${n.id}/`),description:a(t.intro),sameAs:Object.values((c=t.social)!=null?c:{}).filter(Boolean)},"@id":`${o(`${n.id}/`)}#author`},...i.map(l=>({"@type":"Book",name:a(l.name),author:{"@id":`${o(`${n.id}/`)}#author`},datePublished:l.year?String(l.year):void 0,numberOfPages:l.pages||void 0,image:l.image?new URL(C(r,l.image),o("")).href:void 0,description:a(l.description),offers:l.formats.map(h=>({"@type":"Offer",name:h.id,price:h.price,priceCurrency:n.currency,...h.url?{url:h.url}:{}}))}))]}}var Ie=({site:t,L:n})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(a=>n(a==null?void 0:a.q)).map(a=>({"@type":"Question",name:n(a.q),acceptedAnswer:{"@type":"Answer",text:n(a.a)}}))});export{we as booksFor,Se as readingTime,rt as renderSite,ot as shippingFor};
