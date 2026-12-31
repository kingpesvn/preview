var ie={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>ie[a]);function O(t,a,n="vi"){var l,i,o;return t==null?"":typeof t!="object"?String(t):(o=(i=(l=t[a])!=null?l:t[n])!=null?i:Object.values(t)[0])!=null?o:""}var le={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},T=t=>{var a;return(a=le[t])!=null?a:"en-US"};function ce(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function I(t,a){var l,i;if(a.default)return t.basePrice;let n=(i=(l=t.prices)==null?void 0:l[a.id])!=null?i:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ce(t.basePrice*a.rate,a.rounding)}var pe=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function U(t,a){let n={style:"currency",currency:a.currency};return pe.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(T(a.lang),n).format(t)}function W(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var V=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,k=(t,a)=>{let n=V(a);return n==null?a:t(n)},C=(t="")=>String(t).replace(/\D/g,"");function _(t,a,n=""){switch(t){case"phone":return`tel:${C(a.phone)}`;case"zalo":return`https://zalo.me/${C(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${C(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var G=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,de=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function K(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let l={};for(let[i,o]of a.searchParams){if(!/^entry\.\d+$/.test(i))continue;let r=o.trim().replace(/^\{|\}$/g,"").toLowerCase();de.includes(r)&&(l[r]=i)}return Object.keys(l).length?l.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:l}:{error:"no-phone"}:{error:"no-fields"}}var H={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var he={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var l;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(l=he[t])!=null?l:""}</svg>`};function Z(t){var n,l;return(l=(n=new Intl.NumberFormat(T(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:n.value)!=null?l:t.currency}var Y=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var J={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ue=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,me=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ue.test(n.hostname)?n.href:""}catch{return""}},X=(t,a,n,l="btn btn--line")=>{var r;let i=me(t);if(!i)return"";let o=typeof a.reviews=="object"&&((r=a.reviews)==null?void 0:r.google)||J[n]||J.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${l}" href="${e(i)}" target="_blank" rel="noopener">${f("star",16)} ${e(o)}</a></p>`},A={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},Q={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ee=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function te(t,a){var o,r,s;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((o=t==null?void 0:t.date)!=null?o:"").trim());if(!n)return"";let l=new Date(Date.UTC(+n[1],+n[2]-1,+((r=n[3])!=null?r:1)));if(Number.isNaN(l.getTime()))return"";let i=new Intl.DateTimeFormat((s=Q[a])!=null?s:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(l);return`<time class="rv-date" datetime="${e(t.date)}">${e(i)}</time>`}function ge(t,a){var r,s;let n=t.filter(p=>p.rating>=1&&p.rating<=5);if(n.length<2)return"";let l=n.reduce((p,c)=>p+Number(c.rating),0)/n.length,i=(r=A[a])!=null?r:A.en,o=new Intl.NumberFormat((s=Q[a])!=null?s:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(l);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${o}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(t.length)))}</span></p>`}function ae(t,a,n,l){var r;if(!t.length)return"";let i=(r=A[a])!=null?r:A.en,o=s=>`<button type="button" class="rv-btn" data-rv-${s} aria-label="${e(s==="prev"?i.prev:i.next)}">${f("arrow",18,s==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ge(t,a)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(l).join("")}</div>
      <div class="rv-nav" hidden>${o("prev")}${o("next")}</div>
    </div>${fe}`}var fe=`<style>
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
upd()}})()<\/script>`;var ne=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function oe({site:t,markets:a,url:n,abs:l}){var r;let i=(r=a.find(s=>s.default))!=null?r:a[0],o=a.map(s=>({id:s.id,lang:s.lang,country:s.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${l(`${i.id}/`)}">
${a.map(s=>`<link rel="alternate" hreflang="${e(s.lang)}-${e(s.country)}" href="${l(`${s.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(o)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(s=>`<a href="${n(`${s.id}/`)}">${e(s.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var ve="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap",re=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean),be={apple:"music",spotify:"music",youtube:"monitor",rss:"wifi",other:"link"};function We({price:t=0,episodes:a=1,packages:n=[],fee:l=0}){let i=Math.max(1,Math.floor(Number(a)||1)),o=[...n].filter(c=>Number(c.episodes)>0&&i>=Number(c.episodes)).sort((c,g)=>g.episodes-c.episodes)[0],r=t*i,s=o?Math.round(r*Number(o.off||0))/100:0,p=Math.round((r-s+l)*100)/100;return{gross:r,off:s,pct:o?Number(o.off):0,fee:l,total:p,perEp:Math.round(p/i*100)/100}}function _e({minutes:t=0,speed:a=1,perDay:n=30}){let l=Math.round(t/(a||1));return{listen:l,days:n>0?Math.ceil(l/n):0}}function Ke({site:t,catalog:a,i18n:n,template:l,basePath:i="/",siteUrl:o=t.domain}){let r=W(i),s=u=>new URL(r(u),o).href,p=a.markets,c=K(t.bookingForm),g=c&&!c.error?c:null,v=p.map(u=>{var M,w,D,S,N,z,P,d;let m=u.lang,$=(w=(M=n[m])!=null?M:n.en)!=null?w:n.vi,b=h=>O(h,m,"en"),j=h=>h&&h.basePrice!=null?I(h,u):null,B=((D=a.products)!=null?D:[]).map(h=>{var y;return{...h,price:j(((y=h.variants)!=null?y:[])[0])}}).filter(h=>h.price!=null&&b(h.name)),E=((S=t.episodes)!=null?S:[]).filter(h=>h&&b(h.title)).map(h=>({...h,n:Number(h.n)||0,minutes:Number(h.minutes)||0})).sort((h,y)=>y.n-h.n||String(y.date).localeCompare(String(h.date))),x=((N=t.topics)!=null?N:[]).filter(h=>(h==null?void 0:h.id)&&b(h.name)),F=(P=(z=t.bookingChannels)==null?void 0:z[u.id])!=null?P:["email"],R=h=>U(h,u),q=T(m),L={site:t,catalog:a,market:u,markets:p,lang:m,t:$,L:b,url:r,abs:s,spots:B,episodes:E,topics:x,channels:F,money:R,template:l,gform:g,locale:q,fee:(d=j(t.productionFee))!=null?d:0};return{path:`${u.id}/index.html`,html:ye(L)}});return v.push({path:"index.html",html:oe({site:t,markets:p,url:r,abs:s})}),v}function ye(t){var R,q,L,M,w,D,S,N,z,P;let{site:a,market:n,markets:l,lang:i,t:o,L:r,url:s,abs:p,spots:c,episodes:g,fee:v,locale:u}=t,m=`${a.name} \xB7 ${r(a.tagline)}`,$=(R=a.theme)!=null?R:{},b=["primary","ink","bg","surface","soft","accent"].filter(d=>$[d]).map(d=>`--${d}:${$[d]}`).join(";"),j=(q=l.find(d=>d.default))!=null?q:l[0],B=l.map(d=>({id:d.id,lang:d.lang,country:d.country,currency:d.currency,href:s(`${d.id}/`)})),E=(L=a.contact)!=null?L:{},x=(M=a.schedule)!=null?M:{},F={eps:g.map(d=>({n:d.n,m:d.minutes})),sch:{day:Number.isInteger(Number(x.day))?Number(x.day):2,time:x.time||"06:00",tz:x.tz||a.timezone||"America/Chicago"},pk:((w=a.packages)!=null?w:[]).filter(d=>Number(d.episodes)>0).map(d=>({episodes:Number(d.episodes),off:Number(d.off)||0})),fee:v,slots:((D=a.guestSlots)!=null?D:[]).filter(d=>{var h,y;return/^\d{1,2}:\d{2}$/.test((h=d==null?void 0:d.from)!=null?h:"")&&/^\d{1,2}:\d{2}$/.test((y=d==null?void 0:d.to)!=null?y:"")}).map(d=>({day:Number(d.day),from:d.from,to:d.to})),tz:a.timezone||"America/Chicago"};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(m)}</title>
<meta name="description" content="${e(r(a.intro))}">
<link rel="canonical" href="${p(`${n.id}/`)}">
${l.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${p(`${d.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${j.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(m)}">
<meta property="og:description" content="${e(r(a.intro))}">
<meta property="og:url" content="${p(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(p(V(a.heroImage||"photos/h-hero.webp")))}">
<meta name="theme-color" content="${e((S=$.bg)!=null?S:"#100E0C")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${ve}">
<link rel="stylesheet" href="${s("assets/style.css")}">
<style>:root{${b}}</style>
${G(Te(t))}${((N=a.faq)!=null?N:[]).length?G(je(t)):""}
<script src="${s("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(B))}' data-wa="${e(C((z=E.whatsapp)!=null?z:""))}" data-email="${e((P=E.email)!=null?P:"")}" data-copied="${e(o.copied)}" data-lang="${e(i)}" data-locale="${e(u)}" data-currency="${e(n.currency)}">
<script type="application/json" id="pod-data">${JSON.stringify(F).replace(/</g,"\\u003c")}<\/script>
<a class="skip" href="#main">${e(o.skip)}</a>
${Y(o)}
${$e(t)}
<main id="main">
  ${xe(t)}
  ${ke(t)}
  ${Me(t)}
  ${we(t)}
  ${De(t)}
  ${Se(t)}
  ${Ne(t)}
  ${ze(t)}
  ${Pe(t)}
</main>
${Ce(t)}
</body>
</html>
`}function $e({site:t,market:a,markets:n,t:l,url:i}){return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${i(`${a.id}/`)}">
      ${t.logo?`<img src="${e(k(i,t.logo))}" alt="" width="34" height="34">`:`<span class="brand-mark" aria-hidden="true">${f("music",18)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="${e(l.nav.label)}">
      <a href="#episodes">${e(l.nav.episodes)}</a>
      <a href="#about">${e(l.nav.about)}</a>
      <a href="#sponsor">${e(l.nav.sponsor)}</a>
      <a href="#guest">${e(l.nav.guest)}</a>
    </nav>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(l.market.label)}">${f("globe",16)}<span>${e(a.id.toUpperCase())}</span></summary>
      <ul>${n.map(o=>`<li><a href="${i(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===a.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)} ${e(Z(o))}</a></li>`).join("")}</ul>
    </details>`:""}
  </div>
</header>`}var se=(t,a,n="btn btn--line",l=9)=>{var i;return((i=t.platforms)!=null?i:[]).filter(o=>{var r;return/^https?:\/\//.test((r=o==null?void 0:o.url)!=null?r:"")&&a(o.name)}).slice(0,l).map(o=>{var r;return`<a class="${n}" href="${e(o.url)}" target="_blank" rel="noopener">${f((r=be[o.id])!=null?r:"link",16)} ${e(a(o.name))}</a>`}).join("")};function xe({site:t,t:a,L:n,url:l,episodes:i}){return`<section class="hero" aria-labelledby="h-title">
  <img class="hero-bg" src="${e(k(l,t.heroImage||"photos/h-hero.webp"))}" alt="" width="1920" height="1080" fetchpriority="high">
  <div class="wrap hero-in">
    ${n(t.heroKicker)?`<p class="kicker">${e(n(t.heroKicker))}</p>`:""}
    <h1 id="h-title">${e(n(t.tagline))}</h1>
    ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
    <p class="actions">${se(t,n,"btn btn--gold")}</p>
  </div>
  <div class="strip"><div class="wrap strip-in">
    <p><small>${e(a.hero.next)}</small><b data-next>${e(a.hero.weekly)}</b><span class="muted" data-next-when></span></p>
    <p><small>${e(a.hero.count)}</small><b>${Math.max(i.length,...i.map(o=>o.n))}</b><span class="muted">${e(a.hero.episodes)}</span></p>
  </div></div>
</section>`}function ke({t,L:a,url:n,episodes:l,site:i}){var s;let o=l[0];if(!o)return"";let r=re(a(o.chapters));return`<section class="sec" id="latest" aria-labelledby="lt-title">
  <div class="wrap latest">
    <figure class="latest-img"><img src="${e(k(n,o.image||"photos/p-mic-gold.webp"))}" alt="" width="1200" height="800" loading="lazy" sizes="${H.wide}"></figure>
    <div>
      <p class="eyebrow">${e(t.latest.kicker)} \xB7 ${e(t.ep.num.replace("{n}",o.n))}</p>
      <h2 id="lt-title" class="h2">${e(a(o.title))}</h2>
      <p class="meta">${o.guest?`${f("users",16)} ${e(o.guest)} \xB7 `:""}${f("clock",16)} ${e(t.ep.min.replace("{m}",o.minutes))}${o.date?` \xB7 <time datetime="${e(o.date)}" data-date="${e(o.date)}">${e(o.date)}</time>`:""}</p>
      ${a(o.summary)?`<p class="big">${e(a(o.summary))}</p>`:""}
      ${r.length?`<ol class="chapters" aria-label="${e(t.latest.chapters)}">${r.map(p=>{let c=/^(\d{1,2}:\d{2}(?::\d{2})?)\s+(.*)$/.exec(p);return`<li>${c?`<time>${e(c[1])}</time><span>${e(c[2])}</span>`:`<span>${e(p)}</span>`}</li>`}).join("")}</ol>`:""}
      <p class="actions">${/^https?:\/\//.test((s=o.url)!=null?s:"")?`<a class="btn btn--gold" href="${e(o.url)}" target="_blank" rel="noopener">${f("music",16)} ${e(t.ep.listen)}</a>`:""}${se(i,a,"btn btn--line",2)}</p>
    </div>
  </div>
</section>`}function Me({t,L:a,url:n,episodes:l,topics:i}){if(!l.length)return"";let o=s=>{var p,c;return(c=a((p=i.find(g=>g.id===s))==null?void 0:p.name))!=null?c:""},r=s=>String(s!=null?s:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return`<section class="sec" id="episodes" aria-labelledby="ep-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.list.kicker)}</p><h2 id="ep-title" class="h2">${e(t.list.title)}</h2></div>
    <div class="tools">
      ${i.length?`<div class="chips" role="group" aria-label="${e(t.list.topic)}"><button type="button" class="chip" data-topic="all" aria-pressed="true">${e(t.list.all)}</button>${i.map(s=>`<button type="button" class="chip" data-topic="${e(s.id)}" aria-pressed="false">${e(a(s.name))}</button>`).join("")}</div>`:""}
      <label class="search">${f("search",16)}<input type="search" data-q placeholder="${e(t.list.search)}" aria-label="${e(t.list.search)}"></label>
      <label class="sort"><span class="sr">${e(t.list.sort)}</span><select data-sort aria-label="${e(t.list.sort)}"><option value="new">${e(t.list.newest)}</option><option value="old">${e(t.list.oldest)}</option></select></label>
    </div>
    <ol class="eps" data-eps>${l.map((s,p)=>{var c,g,v,u;return`<li class="ep" data-n="${s.n}" data-topics="${e(((c=s.topics)!=null?c:[]).join(" "))}" data-text="${e(r(`${a(s.title)} ${(g=s.guest)!=null?g:""}`))}"${p>=6?" data-more":""}>
      <span class="ep-n">${e(String(s.n).padStart(2,"0"))}</span>
      ${s.image?`<img class="ep-img" src="${e(k(n,s.image))}" alt="" width="240" height="160" loading="lazy">`:'<span class="ep-img" aria-hidden="true"></span>'}
      <div class="ep-b">
        <h3>${/^https?:\/\//.test((v=s.url)!=null?v:"")?`<a href="${e(s.url)}" target="_blank" rel="noopener">${e(a(s.title))}</a>`:e(a(s.title))}</h3>
        <p class="meta">${s.guest?`${e(s.guest)} \xB7 `:""}${e(t.ep.min.replace("{m}",s.minutes))}${s.date?` \xB7 <time datetime="${e(s.date)}" data-date="${e(s.date)}">${e(s.date)}</time>`:""}</p>
        ${a(s.summary)?`<p class="ep-s">${e(a(s.summary))}</p>`:""}
        ${((u=s.topics)!=null?u:[]).length?`<p class="tags">${s.topics.map(m=>`<em>${e(o(m))}</em>`).join("")}</p>`:""}
      </div>
    </li>`}).join("")}</ol>
    <p class="empty muted" data-empty hidden>${e(t.list.none)}</p>
    ${l.length>6?`<p class="more"><button type="button" class="btn btn--line" data-more-btn>${e(t.list.more)}</button></p>`:""}
  </div>
</section>`}function we({t,episodes:a}){if(a.length<2)return"";let n=t.catch,l=[...a].sort((i,o)=>i.n-o.n);return`<section class="sec sec--panel" id="catch-up" aria-labelledby="cu-title">
  <div class="wrap cu">
    <div>
      <p class="eyebrow">${e(n.kicker)}</p>
      <h2 id="cu-title" class="h2">${e(n.title)}</h2>
      <p class="muted big">${e(n.text)}</p>
    </div>
    <form class="card cu-form" data-cu onsubmit="return false" data-l='${e(JSON.stringify({h:n.h,days:n.days,done:n.done}))}'>
      <label class="field"><span>${e(n.from)}</span><select data-cu-from>${l.map((i,o)=>`<option value="${i.n}"${o?"":" selected"}>${e(t.ep.num.replace("{n}",i.n))}</option>`).join("")}</select></label>
      <fieldset class="field"><legend>${e(n.speed)}</legend><div class="seg">${[1,1.25,1.5,2].map((i,o)=>`<label><input type="radio" name="speed" value="${i}"${o?"":" checked"}><span>${i}\xD7</span></label>`).join("")}</div></fieldset>
      <label class="field"><span>${e(n.perDay)} <output data-cu-pd-out>30</output></span><input type="range" min="10" max="120" step="5" value="30" data-cu-pd></label>
      <dl class="cu-out">
        <div><dt>${e(n.total)}</dt><dd data-cu-total>\u2014</dd></div>
        <div><dt>${e(n.daysL)}</dt><dd data-cu-days>\u2014</dd></div>
        <div><dt>${e(n.finish)}</dt><dd data-cu-finish>\u2014</dd></div>
      </dl>
      <p class="muted small">${e(n.note)}</p>
    </form>
  </div>
</section>`}function De({site:t,t:a,L:n,url:l}){var r,s,p;let i=(r=t.host)!=null?r:{},o=((s=t.stats)!=null?s:[]).filter(c=>(c==null?void 0:c.value)&&n(c.label));return!i.name&&!o.length?"":`<section class="sec" id="about" aria-labelledby="ab-title">
  <div class="wrap about">
    ${i.image?`<figure class="about-img"><img src="${e(k(l,i.image))}" alt="" width="1000" height="750" loading="lazy" sizes="${H.wide}"></figure>`:""}
    <div>
      <p class="eyebrow">${e(a.about.kicker)}</p>
      <h2 id="ab-title" class="h2">${e((p=i.name)!=null?p:"")}</h2>
      ${n(i.role)?`<p class="role">${e(n(i.role))}</p>`:""}
      ${re(n(i.bio)).map(c=>`<p>${e(c)}</p>`).join("")}
      ${o.length?`<dl class="stats">${o.map(c=>`<div><dt>${e(n(c.label))}</dt><dd>${e(c.value)}</dd></div>`).join("")}</dl>`:""}
      ${n(t.statsNote)?`<p class="muted small">${e(n(t.statsNote))}</p>`:""}
    </div>
  </div>
</section>`}function Se({site:t,t:a,L:n,spots:l,money:i,fee:o}){var p;if(!l.length)return"";let r=a.sponsor,s=((p=t.packages)!=null?p:[]).filter(c=>Number(c.episodes)>0);return`<section class="sec sec--panel" id="sponsor" aria-labelledby="sp-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(r.kicker)}</p><h2 id="sp-title" class="h2">${e(r.title)}</h2><p class="muted big">${e(r.text)}</p></div>
    <form class="sp" data-sp onsubmit="return false" data-l='${e(JSON.stringify({off:r.off,air:r.air,ep:a.ep.num}))}'>
      <fieldset class="spots"><legend class="sr">${e(r.spot)}</legend>${l.map((c,g)=>`<label class="spot">
        <input type="radio" name="spot" value="${e(n(c.name))}" data-price="${c.price}"${g?"":" checked"}>
        <span class="spot-b">
          <span class="spot-top"><b>${e(n(c.name))}</b>${n(c.badge)?`<em class="badge">${e(n(c.badge))}</em>`:""}</span>
          ${c.seconds?`<small>${e(r.sec.replace("{s}",c.seconds))}</small>`:""}
          ${n(c.description)?`<span class="muted">${e(n(c.description))}</span>`:""}
          <strong>${e(i(c.price))} <small>${e(r.perEp)}</small></strong>
        </span>
      </label>`).join("")}</fieldset>
      <div class="card sp-side">
        <label class="field"><span>${e(r.count)}</span>
          <span class="step"><button type="button" data-d="-1" aria-label="\u2212">${f("minus",16)}</button><input type="number" min="1" max="52" value="4" inputmode="numeric" data-sp-n aria-label="${e(r.count)}"><button type="button" data-d="1" aria-label="+">${f("plus",16)}</button></span>
        </label>
        ${s.length?`<p class="tiers">${s.map(c=>`<span data-tier="${Number(c.episodes)}">${e(r.tier.replace("{n}",c.episodes).replace("{pct}",c.off))}</span>`).join("")}</p>`:""}
        <label class="field"><span>${e(r.start)}</span><input type="date" data-sp-start></label>
        <dl class="sum">
          <div><dt>${e(r.gross)}</dt><dd data-sp-gross>\u2014</dd></div>
          <div data-sp-off-row hidden><dt data-sp-off-l></dt><dd data-sp-off></dd></div>
          ${o?`<div><dt>${e(r.fee)}</dt><dd>${e(i(o))}</dd></div>`:""}
          <div class="sum-total"><dt>${e(r.total)}</dt><dd data-sp-total>\u2014</dd></div>
          <div><dt>${e(r.each)}</dt><dd data-sp-each>\u2014</dd></div>
        </dl>
        <details class="air" open><summary>${e(r.schedule)}</summary><ol data-sp-air></ol></details>
        <a class="btn btn--gold btn--full" href="#guest" data-sp-go>${e(r.ask)}</a>
        <p class="muted small">${e(n(t.sponsorNote)||r.note)}</p>
      </div>
    </form>
  </div>
</section>`}function Ne({site:t,t:a,L:n,channels:l,gform:i}){var v;let o=(v=t.contact)!=null?v:{},r=a.form,s=a.guest,p=i?` data-gform="${e(i.action)}" data-gmap='${e(JSON.stringify(i.fields))}'`:"",c=a.orderText.replace(/\{\w+\}/g,"\u2026"),g=u=>l.map((m,$)=>{var b;return`<button type="submit" class="btn btn--full ${u!=null?u:$?"btn--line":"btn--gold"}" data-channel="${e(m)}" data-href="${e(_(m,o,c))}">${f(m,18)} ${e(m==="phone"?r.callBtn:r.send.replace("{channel}",(b=a.via[m])!=null?b:m))}</button>`}).join("");return`<section class="sec" id="guest" aria-labelledby="gu-title">
  <div class="wrap guest">
    <div>
      <p class="eyebrow">${e(s.kicker)}</p>
      <h2 id="gu-title" class="h2">${e(s.title)}</h2>
      <p class="muted big">${e(s.text)}</p>
      ${n(t.guestNote)?`<p>${e(n(t.guestNote))}</p>`:""}
      <div class="slots" data-slots-box hidden><p class="small"><b>${e(s.slots)}</b> <span class="muted" data-slots-tz></span></p><ul data-slots></ul></div>
    </div>
    <form class="card form" data-req novalidate${p} data-text="${e(a.orderText)}" data-l='${e(JSON.stringify({sponsorSum:s.sponsorSum}))}'>
      <div class="order-fields">
        <fieldset class="field"><legend>${e(s.why)}</legend><div class="seg seg--wrap">${["guest","sponsor","listener"].map((u,m)=>`<label><input type="radio" name="why" value="${e(s[u])}" data-why="${u}"${m?"":" checked"}><span>${e(s[u])}</span></label>`).join("")}</div></fieldset>
        <p class="chosen" data-sp-chosen hidden></p>
        <div class="row2">
          <label class="field"><span>${e(r.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label class="field"><span>${e(r.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
        </div>
        <label class="field" data-for="guest sponsor"><span>${e(s.company)}</span><input name="company" maxlength="120" autocomplete="organization"></label>
        <label class="field" data-for="guest"><span>${e(s.slot)}</span><select name="slot" data-slot-select><option value="">${e(s.anySlot)}</option></select></label>
        <label class="field"><span>${e(r.note)}</span><textarea name="note" rows="4" maxlength="800" placeholder="${e(s.noteHint)}"></textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="form-err" data-err hidden>${e(r.required)}</p>
        <button class="btn btn--gold btn--full" type="submit" data-submit>${f("email",18)} ${e(r.submit)}</button>
        <p class="muted small">${e(r.privacy)}</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <p class="done-title">${f(i?"check":"arrow",22)} ${e(i?r.done:r.stepTitle)}</p>
        <p>${e(i?r.doneText:r.stepText)}</p>
        <div class="buy">${g(i?"btn--line":void 0)}</div>
        ${i?"":`<button type="button" class="link" data-edit>${e(r.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function ze({site:t,t:a,L:n,lang:l}){let i=X(t,a,l,"btn btn--line"),o=ee(t);return t.showReviews===!1||!o.length&&!i?"":`<section class="sec" aria-labelledby="rv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.reviews.kicker)}</p><h2 id="rv-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${ae(o,l,"reviews",r=>`<figure class="review">
      <p class="stars" aria-label="${e(r.rating)}/5">${Array.from({length:5},(s,p)=>`<span class="${p<r.rating?"on":""}">${f("star",14)}</span>`).join("")}</p>
      <blockquote>${e(n(r.text))}</blockquote>
      <figcaption>${e(r.name)}${n(r.bought)?`<small>${e(n(r.bought))}</small>`:""}${te(r,l)}</figcaption>
    </figure>`)}${i?`<p class="gr">${i}</p>`:""}
  </div>
</section>`}function Pe({site:t,t:a,L:n}){var i;let l=((i=t.faq)!=null?i:[]).filter(o=>n(o==null?void 0:o.q));return l.length?`<section class="sec" aria-labelledby="fq-title"><div class="wrap faq">
  <h2 id="fq-title" class="h2">${e(a.faq.title)}</h2>
  <div>${l.map((o,r)=>`<details${r===0?" open":""}><summary>${e(n(o.q))}</summary><p>${e(n(o.a))}</p></details>`).join("")}</div>
</div></section>`:""}function Ce({site:t,t:a,L:n,market:l}){var r,s;let i=(r=t.contact)!=null?r:{},o=Object.entries((s=t.social)!=null?s:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot-in">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p></div>
    <div><p class="small">${i.email?`<a href="mailto:${e(i.email)}">${e(i.email)}</a>`:""}</p>
    ${o.length?`<p class="social">${o.map(([p,c])=>`<a href="${e(c)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}</div>
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ne(t,a,l.lang)}</div>
</footer>`}function Te({site:t,market:a,L:n,abs:l,episodes:i}){var r,s,p;let o=(r=t.host)!=null?r:{};return{"@context":"https://schema.org","@type":"PodcastSeries",name:t.name,url:l(`${a.id}/`),description:n(t.intro),image:l(V(t.heroImage||"photos/h-hero.webp")),...o.name?{author:{"@type":"Person",name:o.name}}:{},webFeed:(p=((s=t.platforms)!=null?s:[]).find(c=>{var g;return c.id==="rss"&&/^https?:\/\//.test((g=c.url)!=null?g:"")}))==null?void 0:p.url,episode:i.slice(0,10).map(c=>({"@type":"PodcastEpisode",episodeNumber:c.n,name:n(c.title),datePublished:c.date,timeRequired:`PT${c.minutes}M`,...c.url?{url:c.url}:{}}))}}var je=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{_e as catchUp,Ke as renderSite,We as sponsorQuote};
