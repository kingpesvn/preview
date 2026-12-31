var ce={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>ce[a]);function L(t,a,n="vi"){var o,s,c;return t==null?"":typeof t!="object"?String(t):(c=(s=(o=t[a])!=null?o:t[n])!=null?s:Object.values(t)[0])!=null?c:""}var pe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},T=t=>{var a;return(a=pe[t])!=null?a:"en-US"};function de(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function F(t,a){var o,s;if(a.default)return t.basePrice;let n=(s=(o=t.prices)==null?void 0:o[a.id])!=null?s:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:de(t.basePrice*a.rate,a.rounding)}var he=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function U(t,a){let n={style:"currency",currency:a.currency};return he.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(T(a.lang),n).format(t)}function W(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var E=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,q=(t,a)=>{let n=E(a);return n==null?a:t(n)},C=(t="")=>String(t).replace(/\D/g,"");function G(t,a,n=""){switch(t){case"phone":return`tel:${C(a.phone)}`;case"zalo":return`https://zalo.me/${C(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${C(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var I=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,ue=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function _(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[s,c]of a.searchParams){if(!/^entry\.\d+$/.test(s))continue;let i=c.trim().replace(/^\{|\}$/g,"").toLowerCase();ue.includes(i)&&(o[i]=s)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var A={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var me={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=me[t])!=null?o:""}</svg>`},O=[1,2,3,4,5,6,0],ge=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function J(t,a){let n=t.map(s=>O.indexOf(s)).sort((s,c)=>s-c);return n.every((s,c)=>c===0||s===n[c-1]+1)&&n.length>2?`${a[O[n[0]]]} \u2013 ${a[O[n.at(-1)]]}`:n.map(s=>a[O[s]]).join(", ")}var Z=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>ge[n]),opens:a.open,closes:a.close}));function Y(t){var n,o;return(o=(n=new Intl.NumberFormat(T(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(s=>s.type==="currency"))==null?void 0:n.value)!=null?o:t.currency}var X=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',Q=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,ee=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},K={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},fe=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,be=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&fe.test(n.hostname)?n.href:""}catch{return""}},te=(t,a,n,o="btn btn--line")=>{var i;let s=be(t);if(!s)return"";let c=typeof a.reviews=="object"&&((i=a.reviews)==null?void 0:i.google)||K[n]||K.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(s)}" target="_blank" rel="noopener">${f("star",16)} ${e(c)}</a></p>`},V={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ae={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ne=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function oe(t,a){var c,i,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((c=t==null?void 0:t.date)!=null?c:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(o.getTime()))return"";let s=new Intl.DateTimeFormat((l=ae[a])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(s)}</time>`}function ve(t,a){var i,l;let n=t.filter(r=>r.rating>=1&&r.rating<=5);if(n.length<2)return"";let o=n.reduce((r,m)=>r+Number(m.rating),0)/n.length,s=(i=V[a])!=null?i:V.en,c=new Intl.NumberFormat((l=ae[a])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${c}</strong><span>\xB7</span><span>${e(s.count.replace("{n}",String(t.length)))}</span></p>`}function re(t,a,n,o){var i;if(!t.length)return"";let s=(i=V[a])!=null?i:V.en,c=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?s.prev:s.next)}">${f("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ve(t,a)}<div class="rv" data-rv data-rv-more="${e(s.more)}" data-rv-less="${e(s.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(o).join("")}</div>
      <div class="rv-nav" hidden>${c("prev")}${c("next")}</div>
    </div>${ye}`}var ye=`<style>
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
upd()}})()<\/script>`;var ie=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function se({site:t,markets:a,url:n,abs:o}){var i;let s=(i=a.find(l=>l.default))!=null?i:a[0],c=a.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(s.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${s.id}/`)}">
${a.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${o(`${l.id}/`)}">`).join(`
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
`}var $e="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",ke={passport:"plane",visa:"globe",id:"card",work:"briefcase"};function xe(t,a){var n;return((n=t.products)!=null?n:[]).filter(o=>!Array.isArray(o.onlyIn)||!o.onlyIn.length||o.onlyIn.includes(a.id)).map(o=>{var s;return{...o,variants:((s=o.variants)!=null?s:[]).map(c=>({...c,price:F(c,a)})).filter(c=>c.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(s=>s.price))}))}var Me=t=>{var a;return((a=t.units)!=null?a:t.country==="US"?"imperial":"metric")==="imperial"},we={0:"",1:"\u215B",2:"\xBC",3:"\u215C",4:"\xBD",5:"\u215D",6:"\xBE",7:"\u215E"},le=t=>{let a=Math.round(t/25.4*8);return`${Math.floor(a/8)||""}${we[a%8]}`||"0"};function B(t,a){let[n,o]=(t!=null?t:[]).map(Number);return!n||!o?"":Me(a)?`${le(n)} \xD7 ${le(o)} in (${n} \xD7 ${o} mm)`:`${n} \xD7 ${o} mm`}function Ye({site:t,catalog:a,i18n:n,template:o,basePath:s="/",siteUrl:c=t.domain}){let i=W(s),l=u=>new URL(i(u),c).href,r=a.markets,m=_(t.bookingForm),b=m&&!m.error?m:null,d=r.map(u=>{var M,w,S,D,z;let v=u.lang,y=(w=(M=n[v])!=null?M:n.en)!=null?w:n.vi,k=p=>L(p,v,"en"),h=(D=(S=t.bookingChannels)==null?void 0:S[u.id])!=null?D:["phone"],$=p=>Number.isInteger(p)?new Intl.NumberFormat(T(v),{style:"currency",currency:u.currency,maximumFractionDigits:0}).format(p):U(p,u),x=xe(a,u),N=p=>{var g;return p&&Number(p.basePrice)&&(g=F(p,u))!=null?g:0},j=((z=t.who)!=null?z:[]).filter(p=>(p==null?void 0:p.id)&&k(p.name)),P={site:t,catalog:a,market:u,markets:r,lang:v,t:y,L:k,url:i,abs:l,channels:h,money:$,docs:x,template:o,gform:b,conv:N,who:j};return{path:`${u.id}/index.html`,html:Se(P)}});return d.push({path:"index.html",html:se({site:t,markets:r,url:i,abs:l})}),d}function Se(t){var k,h,$,x,N,j,P,M,w,S,D,z,p;let{site:a,market:n,markets:o,lang:s,t:c,L:i,url:l,abs:r}=t,m=`${a.name} \xB7 ${i(a.tagline)}`,b=(k=a.theme)!=null?k:{},d=["primary","ink","bg","surface","soft","accent"].filter(g=>b[g]).map(g=>`--${g}:${b[g]}`).join(";"),u=(h=o.find(g=>g.default))!=null?h:o[0],v=o.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:l(`${g.id}/`)})),y=($=a.contact)!=null?$:{};return`<!doctype html>
<html lang="${e(s)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(m)}</title>
<meta name="description" content="${e(i(a.intro))}">
<link rel="canonical" href="${r(`${n.id}/`)}">
${o.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${r(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${r(`${u.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(m)}">
<meta property="og:description" content="${e(i(a.intro))}">
<meta property="og:url" content="${r(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(r(E(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((x=b.bg)!=null?x:"#F6F5F1")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${$e}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${d}}</style>
${I(Oe(t))}${((N=a.faq)!=null?N:[]).length?I(Ve(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(v))}' data-wa="${e(C((j=y.whatsapp)!=null?j:""))}" data-email="${e((P=y.email)!=null?P:"")}" data-copied="${e(c.copied)}" data-tz="${e((S=(w=(M=a.timezones)==null?void 0:M[n.id])!=null?w:a.timezone)!=null?S:"America/Los_Angeles")}"
  data-hours='${e(JSON.stringify((D=a.hours)!=null?D:[]))}' data-slots='${e(JSON.stringify(((z=a.slots)!=null?z:[]).filter(g=>/^\d{1,2}:\d{2}$/.test(g))))}' data-closed='${e(JSON.stringify(((p=a.closedDays)!=null?p:[]).map(Number)))}' data-locale="${e(T(s))}">
<a class="skip" href="#main">${e(c.skip)}</a>
${Q(c)}
${De(t)}
<main id="main">
${[ze,Ne,Pe,je,Ce,Te,qe,Re,Ee].map(g=>g(t)).join(`
`)}
</main>
${Ae(t)}
<a class="fab" href="#book" data-fab>${f("calendar",20)} <span>${e(c.nav.book)}</span></a>
</body>
</html>
`}function De({site:t,market:a,markets:n,t:o,url:s}){let c=[["#documents",o.nav.documents],["#prints",o.nav.prints],["#gallery",o.nav.gallery],["#contact",o.nav.contact]];return`<header class="header">
  <div class="pill">
    <a class="brand" href="${s(`${a.id}/`)}">
      ${t.logo?`<img src="${e(q(s,t.logo))}" alt="" width="32" height="32">`:`<span class="brand-mark" aria-hidden="true">${f("camera",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${c.map(([i,l])=>`<a href="${i}">${e(l)}</a>`).join("")}</nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(o.market.label)}">${f("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(Y(a))}</span></span></summary>
      <ul>${n.map(i=>`<li><a href="${s(`${i.id}/`)}" hreflang="${e(i.lang)}"${i.id===a.id?' aria-current="true"':""}>${e(i.country)} \xB7 ${e(i.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
    <details class="mnav">
      <summary aria-label="${e(o.nav.openMenu)}">${f("menu",20)}</summary>
      <nav aria-label="Menu">${c.map(([i,l])=>`<a href="${i}">${e(l)}</a>`).join("")}</nav>
    </details>
    <a class="btn btn--accent btn--sm" href="#book">${e(o.nav.book)}</a>
  </div>
</header>`}function ze({site:t,t:a,L:n,url:o,docs:s,money:c,market:i}){var b,d;let l=((b=t.trust)!=null?b:[]).filter(u=>n(u==null?void 0:u.text)),r=s.length?Math.min(...s.map(u=>u.from)):null,m=(d=s.find(u=>u.badge))!=null?d:s[0];return`<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${n(t.heroKicker)?`<p class="kicker">${e(n(t.heroKicker))}</p>`:""}
      <h1>${e(n(t.tagline))}</h1>
      ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
      <a class="btn btn--accent btn--xl" href="#book">${f("camera",22)} ${e(a.hero.cta)} ${f("arrow",20)}</a>
      <p class="next-slot" data-next-slot data-l='${e(JSON.stringify({today:a.hero.today,tomorrow:a.hero.tomorrow}))}' hidden>${f("clock",16)} <span>${e(a.hero.next)}</span> <b data-next-text></b></p>
      ${l.length?`<ul class="trust">${l.map(u=>{var v;return`<li>${f((v=u.icon)!=null?v:"check",18)} ${e(n(u.text))}</li>`}).join("")}</ul>`:""}
    </div>
    <figure class="hero-fig">
      <img src="${e(q(o,t.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="1400" fetchpriority="high">
      ${m?`<figcaption class="idcard" aria-hidden="true"><span class="id-photo"><i class="id-head"></i></span><span class="id-meta"><b>${e(n(m.name))}</b><code>${e(B(m.mm,i))}</code>${r!=null?`<small>${e(a.hero.from)} ${e(c(r))}</small>`:""}</span></figcaption>`:""}
    </figure>
  </div>
</section>`}function Ne({t,L:a,money:n,docs:o,who:s,market:c}){if(!o.length)return"";let i=t.docs,l=[...new Set(o.map(r=>r.kind).filter(Boolean))];return`<section class="section section--soft" id="documents" aria-labelledby="dc-title">
  <div class="wrap">
    <div class="sec-head sec-head--row"><div><p class="kicker">${e(i.kicker)}</p><h2 id="dc-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p></div>
    ${l.length>1?`<div class="sizes" role="group" aria-label="${e(i.filter)}" data-kinds><button type="button" class="size-btn" data-kind="" aria-pressed="true"><b>${e(i.all)}</b><small>${o.length}</small></button>${l.map(r=>{var m;return`<button type="button" class="size-btn" data-kind="${e(r)}" aria-pressed="false"><b>${e((m=i.kinds[r])!=null?m:r)}</b><small>${o.filter(b=>b.kind===r).length}</small></button>`}).join("")}</div>`:""}</div>
    <ul class="docs" data-docs>${o.map(r=>{var m,b,d,u,v;return`<li class="doc${r.badge?" is-hot":""}" data-kind="${e((m=r.kind)!=null?m:"")}">
      <div class="doc-top">
        <span class="frame" style="aspect-ratio:${Number((b=r.mm)==null?void 0:b[0])||35} / ${Number((d=r.mm)==null?void 0:d[1])||45}" aria-hidden="true"><i class="id-head"></i></span>
        <div>
          <p class="svc-k">${f((u=ke[r.kind])!=null?u:"doc",14)} ${e((v=i.kinds[r.kind])!=null?v:"")}${a(r.badge)?`<span class="tag">${e(a(r.badge))}</span>`:""}</p>
          <h3>${e(a(r.name))}</h3>
          <p class="doc-size"><code>${e(B(r.mm,c))}</code></p>
        </div>
      </div>
      ${a(r.description)?`<p class="doc-desc">${e(a(r.description))}</p>`:""}
      <dl class="spec">
        ${a(r.head)?`<div><dt>${e(i.head)}</dt><dd>${e(a(r.head))}</dd></div>`:""}
        ${a(r.bg)?`<div><dt>${e(i.bg)}</dt><dd>${e(a(r.bg))}</dd></div>`:""}
        ${Number(r.photos)?`<div><dt>${e(i.photos)}</dt><dd>${e(i.nPhotos.replace("{n}",r.photos))}</dd></div>`:""}
      </dl>
      <dl class="tiers">${r.variants.map(y=>{var k,h,$;return`<div data-who="${e((k=y.who)!=null?k:"")}"><dt>${e(($=a((h=s.find(x=>x.id===y.who))==null?void 0:h.name))!=null?$:"")}</dt><dd>${e(n(y.price))}</dd></div>`}).join("")}</dl>
      <p class="meta">${f("clock",14)} ${e(i.minutes.replace("{n}",Number(r.minutes)||10))}${r.mobile?` \xB7 ${f("truck",14)} ${e(i.mobileOk)}`:""}</p>
      <a class="link" href="#book" data-pick-doc="${e(r.id)}">${e(i.book)} ${f("arrow",14)}</a>
    </li>`}).join("")}</ul>
    <p class="empty muted" data-docs-empty hidden>${e(i.empty)}</p>
  </div>
</section>`}function Pe({site:t,t:a,L:n,money:o,conv:s,market:c}){var b,d,u,v,y,k;let i=((b=t.prints)!=null?b:[]).filter(h=>(h==null?void 0:h.id)&&n(h.name)&&(!Array.isArray(h.onlyIn)||!h.onlyIn.length||h.onlyIn.includes(c.id))).map(h=>({...h,p:s(h)})).filter(h=>h.p>0);if(!i.length)return"";let l=a.prints,r=((d=t.printTiers)!=null?d:[]).filter(h=>Number(h.from)>1&&Number(h.pct)>0).sort((h,$)=>h.from-$.from),m=(u=t.contact)!=null?u:{};return`<section class="section" id="prints" aria-labelledby="pr-title">
  <div class="wrap plan">
    <div class="plan-copy">
      <p class="kicker">${e(l.kicker)}</p>
      <h2 id="pr-title" class="h2">${e(l.title)}</h2>
      <p class="lead">${e(l.text)}</p>
      <table class="ptable"><thead><tr><th scope="col">${e(l.size)}</th><th scope="col">${e(l.each)}</th>${r.map(h=>`<th scope="col">${e(l.from.replace("{n}",h.from))}</th>`).join("")}</tr></thead>
        <tbody>${i.map(h=>`<tr><th scope="row">${e(n(h.name))}${h.mm?`<small>${e(B(h.mm,c))}</small>`:""}</th><td>${e(o(h.p))}</td>${r.map($=>`<td>${e(o(Math.round(h.p*(100-$.pct))/100))}</td>`).join("")}</tr>`).join("")}</tbody></table>
    </div>
    <form class="plan-calc" data-prints onsubmit="return false" data-tiers='${e(JSON.stringify(r.map(h=>({from:Number(h.from),pct:Number(h.pct)}))))}' data-cutoff="${e(/^\d{1,2}:\d{2}$/.test((v=t.printCutoff)!=null?v:"")?t.printCutoff:"15:00")}" data-max="${Number(t.printSameDayMax)||100}"
      data-l='${e(JSON.stringify({save:l.save,today:l.today,next:l.next,subject:l.subject,body:l.body}))}' data-email="${e((y=m.email)!=null?y:"")}">
      <div class="row2">
        <label class="field"><span>${e(l.size)}</span><select name="psize">${i.map(h=>`<option value="${e(h.id)}" data-price="${h.p}">${e(n(h.name))}</option>`).join("")}</select></label>
        <label class="field"><span>${e(l.qty)}</span><input name="pqty" type="number" min="1" max="2000" value="24" inputmode="numeric"></label>
      </div>
      <div class="chips" role="radiogroup" aria-label="${e(l.finish)}">${l.finishes.map((h,$)=>`<label class="chip"><input type="radio" name="finish" value="${e(h)}"${$?"":" checked"}><span>${e(h)}</span></label>`).join("")}</div>
      <dl class="lines">
        <div><dt>${e(l.each)}</dt><dd data-pr-each>\u2014</dd></div>
        <div data-pr-save-row hidden><dt data-pr-save-l>\u2014</dt><dd data-pr-save>\u2014</dd></div>
      </dl>
      <p class="total"><span>${e(l.total)}</span><b data-pr-total>\u2014</b></p>
      <p class="hint" data-pr-ready>\u2014</p>
      <a class="btn btn--accent btn--full" href="mailto:${e((k=m.email)!=null?k:"")}" data-pr-send>${f("email",16)} ${e(l.send)}</a>
      <p class="fine">${e(l.fine)}</p>
    </form>
  </div>
</section>`}function je(t){var P,M,w,S,D,z;let{site:a,t:n,L:o,docs:s,money:c,channels:i,gform:l,market:r,conv:m,who:b}=t;if(!s.length)return"";let d=n.book,u=(P=a.contact)!=null?P:{},v=((M=a.addons)!=null?M:[]).filter(p=>(p==null?void 0:p.id)&&o(p.name)).map(p=>({...p,p:m(p)})),y=m(a.mobile),k=l?` data-gform="${e(l.action)}" data-gmap='${e(JSON.stringify(l.fields))}'`:"",h=n.orderText.replace(/\{\w+\}/g,"\u2026"),$=p=>i.map((g,R)=>{var H;return`<button type="submit" class="btn ${p!=null?p:R?"btn--line":"btn--accent"}" data-channel="${e(g)}" data-href="${e(G(g,u,h))}">${f(g,18)} ${e(g==="phone"?d.call:d.send.replace("{channel}",(H=n.via[g])!=null?H:g))}</button>`}).join(""),x={docs:s.map(p=>({id:p.id,n:o(p.name),min:Number(p.minutes)||10,m:!!p.mobile,v:Object.fromEntries(p.variants.map(g=>{var R;return[(R=g.who)!=null?R:"",g.price]}))})),who:b.map(p=>({id:p.id,n:o(p.name),min:Number(p.minutes)||0})),addons:v.map(p=>({id:p.id,n:o(p.name),p:p.p,min:Number(p.minutes)||0})),mobile:y},N=((w=a.slots)!=null?w:[]).filter(p=>/^\d{1,2}:\d{2}$/.test(p)),j=(S=s.find(p=>p.badge))!=null?S:s[0];return`<section class="section quote-sec" id="book" aria-labelledby="q-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(d.kicker)}</p><h2 id="q-title" class="h2">${e(d.title)}</h2><p class="lead">${e(d.text)}</p></div>
    <form class="quote" data-book novalidate${k} data-text="${e(n.orderText)}" data-market="${e(`${r.id.toUpperCase()} \xB7 ${r.currency}`)}"
      data-d='${e(JSON.stringify(x))}' data-currency="${e(r.currency)}"
      data-l='${e(JSON.stringify({people:d.peopleLine,mobile:d.mobileL,minutes:n.docs.minutes,ready:d.readyAt,readyNext:d.readyNext,shopOnly:d.shopOnlyWarn,closed:d.closedWarn,past:d.pastWarn,shop:d.atShop}))}'>
      <div class="q-main">
        ${b.length?`<fieldset class="field"><legend><b>1</b> ${e(d.who)}</legend>
          <div class="tabs tabs--3">${b.map((p,g)=>`<label class="tab"><input type="radio" name="who" value="${e(p.id)}" data-label="${e(o(p.name))}"${g?"":" checked"}><span>${f("users",20)}<b>${e(o(p.name))}</b>${o(p.hint)?`<small>${e(o(p.hint))}</small>`:""}</span></label>`).join("")}</div>
        </fieldset>`:""}
        <fieldset class="field"><legend><b>2</b> ${e(d.doc)}</legend>
          <label class="field"><span class="sr">${e(d.doc)}</span><select name="doc">${s.map(p=>`<option value="${e(p.id)}"${p===j?" selected":""}>${e(o(p.name))} \xB7 ${e(B(p.mm,r))}</option>`).join("")}</select></label>
          <label class="field field--people"><span>${e(d.people)}</span><span class="stepper"><button type="button" data-step="-1" aria-label="\u2212">${f("minus",16)}</button><input name="people" type="number" min="1" max="8" value="1" inputmode="numeric"><button type="button" data-step="1" aria-label="+">${f("plus",16)}</button></span></label>
        </fieldset>
        <fieldset class="field"><legend><b>3</b> ${e(d.extras)}</legend>
          ${v.length?`<div class="chips">${v.map(p=>`<label class="chip"><input type="checkbox" name="addon" value="${e(p.id)}"><span>${e(o(p.name))} <small>+${e(c(p.p))}</small></span></label>`).join("")}</div>`:""}
        </fieldset>
        <fieldset class="field"><legend><b>4</b> ${e(d.where)}</legend>
          <div class="tabs tabs--2">
            <label class="tab"><input type="radio" name="where" value="shop" checked><span>${f("camera",20)}<b>${e(d.atShop)}</b><small>${e((z=o((D=a.contact)==null?void 0:D.address))!=null?z:"")}</small></span></label>
            ${y?`<label class="tab"><input type="radio" name="where" value="mobile"><span>${f("truck",20)}<b>${e(d.mobile)}</b><small>+${e(c(y))} \xB7 ${e(d.mobileHint)}</small></span></label>`:""}
          </div>
          <label class="field" data-addr hidden><span>${e(d.address)} *</span><input name="address" maxlength="200" autocomplete="street-address" placeholder="${e(d.addressHint)}"></label>
          <p class="hint" data-where-msg hidden></p>
        </fieldset>
        <fieldset class="field"><legend><b>5</b> ${e(d.when)}</legend>
          <div class="row2">
            <label class="field"><span>${e(d.date)}</span><input name="date" type="date" data-date></label>
            ${N.length?`<label class="field"><span>${e(d.slot)}</span><select name="slot">${N.map(p=>`<option>${e(p)}</option>`).join("")}</select></label>`:""}
          </div>
          <p class="hint" data-when-msg hidden></p>
        </fieldset>
      </div>
      <aside class="q-side">
        <div class="ticket">
          <p class="ticket-h">${e(d.estimate)}</p>
          <dl class="lines" data-lines></dl>
          <p class="total"><span>${e(d.total)}</span><b data-total>\u2014</b></p>
          <p class="ready"><span>${f("clock",16)} <span data-dur>\u2014</span></span><b data-ready>\u2014</b></p>
          <p class="fine">${e(o(a.note)||d.note)}</p>
        </div>
        <div class="order-fields">
          <div class="row2">
            <label class="field"><span>${e(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
          </div>
          <label class="field"><span>${e(d.note2)}</span><textarea name="note" rows="2" maxlength="400" placeholder="${e(d.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(d.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${f("calendar",18)} ${e(d.submit)}</button>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${f(l?"check":"arrow",22)} ${e(l?d.done:d.stepTitle)}</p>
          <p>${e(l?d.doneText:d.stepText)}</p>
          <div class="buy">${$(l?"btn--line":void 0)}</div>
          ${l?"":`<button type="button" class="link" data-edit>${e(d.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </aside>
    </form>
  </div>
</section>`}function Ce({site:t,t:a,L:n,url:o}){var c;let s=((c=t.gallery)!=null?c:[]).filter(i=>i==null?void 0:i.image);return s.length?`<section class="section section--ink" id="gallery" aria-labelledby="gl-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.gallery.kicker)}</p><h2 id="gl-title" class="h2">${e(a.gallery.title)}</h2></div>
    <ul class="gal">${s.map((i,l)=>{var r;return`<li${l===0?' class="big"':""}><img src="${e(q(o,i.image))}" alt="${e((r=n(i.caption))!=null?r:"")}" width="900" height="700" loading="lazy" sizes="${l===0?A.wide:A.card}">${n(i.caption)?`<span>${e(n(i.caption))}</span>`:""}</li>`}).join("")}</ul>
  </div>
</section>`:""}function Te({site:t,t:a,L:n,url:o}){var i,l;let s=((i=t.steps)!=null?i:[]).filter(r=>n(r==null?void 0:r.title)),c=((l=t.promises)!=null?l:[]).filter(r=>n(r==null?void 0:r.title));return!s.length&&!c.length?"":`<section class="section" id="process" aria-labelledby="pc-title">
  <div class="wrap">
    <div class="sec-head"><p class="kicker">${e(a.process.kicker)}</p><h2 id="pc-title" class="h2">${e(a.process.title)}</h2></div>
    ${s.length?`<ol class="steps">${s.map((r,m)=>`<li><span class="num">${String(m+1).padStart(2,"0")}</span><b>${e(n(r.title))}</b><p>${e(n(r.text))}</p></li>`).join("")}</ol>`:""}
    ${c.length?`<div class="promise">
      <img src="${e(q(o,t.processImage||"photos/process.webp"))}" alt="" width="1000" height="750" loading="lazy" sizes="${A.wide}">
      <ul>${c.map(r=>{var m;return`<li>${f((m=r.icon)!=null?m:"shield",24)}<div><b>${e(n(r.title))}</b><p>${e(n(r.text))}</p></div></li>`}).join("")}</ul>
    </div>`:""}
    ${n(t.disclaimer)?`<p class="disclaimer">${f("alert",16)} ${e(n(t.disclaimer))}</p>`:""}
  </div>
</section>`}function qe({site:t,t:a,L:n,lang:o}){let s=te(t,a,o,"btn btn--line"),c=ne(t);return t.showReviews===!1||!c.length&&!s?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${re(c,o,"reviews",i=>`<figure class="review">
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(l,r)=>`<span class="${r<i.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(i.text))}</blockquote>
      <figcaption>${e(i.name)}${n(i.bought)?`<small>${e(n(i.bought))}</small>`:""}${oe(i,o)}</figcaption>
    </figure>`)}${s}
  </div>
</section>`}function Re({site:t,t:a,L:n}){var s;let o=((s=t.faq)!=null?s:[]).filter(c=>n(c==null?void 0:c.q));return o.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${o.map((c,i)=>`<details${i===0?" open":""}><summary>${e(n(c.q))}</summary><p>${e(n(c.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ee({site:t,t:a,L:n,channels:o,market:s}){var r,m,b,d;let c=(r=t.contact)!=null?r:{},i=encodeURIComponent(n(c.mapQuery)||n(c.address)||""),l=u=>u.length===7?a.visit.everyDay:J(u,a.days);return`<section class="section section--ink" id="contact" aria-labelledby="ct-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="ct-title" class="h2">${e(a.visit.title)}</h2>
      ${n(c.address)?`<p class="addr">${f("pin",18)} ${e(n(c.address))}</p>`:""}
      ${ee({...t,timezone:(b=(m=t.timezones)==null?void 0:m[s.id])!=null?b:t.timezone},a)}
      ${((d=t.hours)!=null?d:[]).length?`<table class="hours"><tbody>${t.hours.map(u=>`<tr><th scope="row">${e(l(u.days))}</th><td>${e(u.open)} \u2013 ${e(u.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(t.mobileArea)?`<p class="areas"><b>${e(a.visit.mobileArea)}</b> ${e(n(t.mobileArea))}</p>`:""}
      <div class="actions">
        <a class="btn btn--accent" href="#book">${e(a.nav.book)}</a>
        ${o.map(u=>{var v;return`<a class="btn btn--line" href="${e(G(u,c))}" ${X(u)}>${f(u,18)} ${e((v=a.via[u])!=null?v:u)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${i}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ae({site:t,t:a,L:n,market:o}){var i,l;let s=(i=t.contact)!=null?i:{},c=Object.entries((l=t.social)!=null?l:{}).filter(([,r])=>r);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p></div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${s.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${C(s.phone)}">${e(s.phone)}</a></li>`:""}
      ${s.email?`<li><a href="mailto:${e(s.email)}">${e(s.email)}</a></li>`:""}
      ${n(s.address)?`<li>${e(n(s.address))}</li>`:""}</ul></div>
    ${c.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${c.map(([r,m])=>`<li><a href="${e(m)}" target="_blank" rel="noopener">${e(r==="tiktok"?"TikTok":r==="youtube"?"YouTube":r[0].toUpperCase()+r.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${n(t.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(n(t.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ie(t,a,o.lang)}</div>
</footer>`}function Oe({site:t,market:a,L:n,abs:o,docs:s}){var i,l;let c=(i=t.contact)!=null?i:{};return{"@context":"https://schema.org","@type":"LocalBusiness",additionalType:"https://en.wikipedia.org/wiki/Photographic_studio",name:t.name,url:o(`${a.id}/`),description:n(t.intro),image:o(E(t.heroImage||"photos/hero.webp")),telephone:c.phone,email:c.email,address:{"@type":"PostalAddress",streetAddress:n(c.address)},openingHoursSpecification:Z((l=t.hours)!=null?l:[]),hasOfferCatalog:{"@type":"OfferCatalog",name:t.name,itemListElement:s.map(r=>({"@type":"Offer",itemOffered:{"@type":"Service",name:n(r.name)},priceSpecification:{"@type":"PriceSpecification",minPrice:r.from,maxPrice:Math.max(...r.variants.map(m=>m.price)),priceCurrency:a.currency}}))}}}var Ve=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{Ye as renderSite,B as sizeText};
