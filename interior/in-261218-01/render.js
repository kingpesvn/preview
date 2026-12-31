var ge={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>ge[a]);function R(t,a,n="vi"){var r,l,s;return t==null?"":typeof t!="object"?String(t):(s=(l=(r=t[a])!=null?r:t[n])!=null?l:Object.values(t)[0])!=null?s:""}var fe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},P=t=>{var a;return(a=fe[t])!=null?a:"en-US"};function E(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function J(t,a){var r,l;if(a.default)return t.basePrice;let n=(l=(r=t.prices)==null?void 0:r[a.id])!=null?l:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:E(t.basePrice*a.rate,a.rounding)}var ve=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Z(t,a){let n={style:"currency",currency:a.currency};return ve.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(P(a.lang),n).format(t)}function Y(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var C=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,N=(t,a)=>{let n=C(a);return n==null?a:t(n)},D=(t="")=>String(t).replace(/\D/g,"");function A(t,a,n=""){switch(t){case"phone":return`tel:${D(a.phone)}`;case"zalo":return`https://zalo.me/${D(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${D(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var V=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,be=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Q(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[l,s]of a.searchParams){if(!/^entry\.\d+$/.test(l))continue;let o=s.trim().replace(/^\{|\}$/g,"").toLowerCase();be.includes(o)&&(r[o]=l)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var ye={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=ye[t])!=null?r:""}</svg>`},T=[1,2,3,4,5,6,0],$e=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ee(t,a){let n=t.map(l=>T.indexOf(l)).sort((l,s)=>l-s);return n.every((l,s)=>s===0||l===n[s-1]+1)&&n.length>2?`${a[T[n[0]]]} \u2013 ${a[T[n.at(-1)]]}`:n.map(l=>a[T[l]]).join(", ")}var te=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>$e[n]),opens:a.open,closes:a.close}));function ae(t){var n,r;return(r=(n=new Intl.NumberFormat(P(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(l=>l.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var ne=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',re=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var X={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ke=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,xe=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ke.test(n.hostname)?n.href:""}catch{return""}},oe=(t,a,n,r="btn btn--line")=>{var o;let l=xe(t);if(!l)return"";let s=typeof a.reviews=="object"&&((o=a.reviews)==null?void 0:o.google)||X[n]||X.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(l)}" target="_blank" rel="noopener">${f("star",16)} ${e(s)}</a></p>`},L={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},se={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ie=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function le(t,a){var s,o,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((o=n[3])!=null?o:1)));if(Number.isNaN(r.getTime()))return"";let l=new Intl.DateTimeFormat((c=se[a])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(l)}</time>`}function Me(t,a){var o,c;let n=t.filter(i=>i.rating>=1&&i.rating<=5);if(n.length<2)return"";let r=n.reduce((i,u)=>i+Number(u.rating),0)/n.length,l=(o=L[a])!=null?o:L.en,s=new Intl.NumberFormat((c=se[a])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(l.count.replace("{n}",String(t.length)))}</span></p>`}function ce(t,a,n,r){var o;if(!t.length)return"";let l=(o=L[a])!=null?o:L.en,s=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?l.prev:l.next)}">${f("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Me(t,a)}<div class="rv" data-rv data-rv-more="${e(l.more)}" data-rv-less="${e(l.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${we}`}var we=`<style>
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
upd()}})()<\/script>`;var pe=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function de({site:t,markets:a,url:n,abs:r}){var o;let l=(o=a.find(c=>c.default))!=null?o:a[0],s=a.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(l.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${l.id}/`)}">
${a.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${r(`${c.id}/`)}">`).join(`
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
<body><p>${a.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Se="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Public+Sans:wght@400;500;600;700;800&display=swap",B=10.764,ue=["plan","design","permit","build","handover"],q=(t,a)=>{var n,r;return(Array.isArray(t.serviceAreas)?t.serviceAreas:(r=(n=t.serviceAreas)==null?void 0:n[a.id])!=null?r:[]).map(String).filter(Boolean)},De=(t,a)=>!Array.isArray(t==null?void 0:t.only)||!t.only.length||t.only.includes(a.id),F=(t,a,n)=>t&&typeof t=="object"&&!Array.isArray(t)&&a.id in t?n(t[a.id]):"",O=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean);function at({size:t=0,low:a=0,high:n=0,mult:r=1,designPct:l=0,permitPct:s=0,permit:o=!0,contPct:c=10}){let i=v=>Math.round(v),u=[i(t*a*r),i(t*n*r)],d=u.map(v=>i(v*l/100)),m=u.map(v=>o?i(v*s/100):0),p=u.map((v,$)=>i((v+d[$])*c/100)),b=u.map((v,$)=>v+d[$]+m[$]+p[$]);return{build:u,design:d,permits:m,cont:p,total:b,mid:i((b[0]+b[1])/2)}}function nt({weeks:t={},size:a=0,def:n=0,per100:r=0,permitFactor:l=1,permit:s=!0,inspect:o=1,punch:c=1}){let i=n&&a>n?Math.ceil((a-n)/100*r):0,u=Math.max(2,(Number(t.build)||0)+i),d=Math.max(1,Math.round(u*.45)),m=[["design",Math.max(1,Number(t.design)||0)],["permit",s?Math.max(1,Math.ceil((Number(t.permit)||0)*l)):0],["rough",d],["inspect",o],["finish",Math.max(1,u-d)],["punch",c]],p=0;return{phases:m.filter(([,v])=>v>0).map(([v,$])=>{let x={id:v,start:p,len:$};return p+=$,x}),total:p}}function he(t,a){var r;if(a.default)return t;let n=t*(a.area==="m2"?B:1)*((r=a.rate)!=null?r:1);return n>=20?E(n,"1"):Math.round(n*100)/100}var Ne=(t,a)=>{var r,l,s;let n=(r=t==null?void 0:t.prices)==null?void 0:r[a.id];return{low:(l=n==null?void 0:n.low)!=null?l:he(Number(t==null?void 0:t.low)||0,a),high:(s=n==null?void 0:n.high)!=null?s:he(Number(t==null?void 0:t.high)||0,a)}};function rt({site:t,catalog:a,i18n:n,template:r,basePath:l="/",siteUrl:s=t.domain}){let o=Y(l),c=p=>new URL(o(p),s).href,i=a.markets,u=Q(t.bookingForm),d=u&&!u.error?u:null,m=i.map(p=>{var y,H,G,I,U,W,_,K;let b=p.lang,v=(H=(y=n[b])!=null?y:n.en)!=null?H:n.vi,$=M=>R(M,b,"en"),x=P(b),h=p.area==="m2",w=M=>Number.isInteger(M)?new Intl.NumberFormat(x,{style:"currency",currency:p.currency,maximumFractionDigits:0}).format(M):Z(M,p),S=((G=a.products)!=null?G:[]).filter(M=>De(M,p)).map(M=>({...M,from:M.startPrice?J(M.startPrice,p):null})),g=(U=(I=t.bookingChannels)==null?void 0:I[p.id])!=null?U:["phone"],z={contact:{...(W=t.contact)!=null?W:{},...(K=(_=t.branches)==null?void 0:_[p.id])!=null?K:{}},site:t,catalog:a,market:p,markets:i,lang:b,t:v,L:$,url:o,abs:c,money:w,m2:h,services:S,channels:g,template:r,gform:d,locale:x};return{path:`${p.id}/index.html`,html:ze(z)}});return m.push({path:"index.html",html:de({site:t,markets:i,url:o,abs:c})}),m}function ze(t){var h,w,S,g,k,z;let{site:a,market:n,markets:r,lang:l,t:s,L:o,url:c,abs:i,locale:u,contact:d}=t,m=`${a.name} \xB7 ${o(a.tagline)}`,p=(h=a.theme)!=null?h:{},b=["primary","ink","bg","surface","soft","accent"].filter(y=>p[y]).map(y=>`--${y}:${p[y]}`).join(";"),v=(w=r.find(y=>y.default))!=null?w:r[0],$=r.map(y=>({id:y.id,lang:y.lang,country:y.country,currency:y.currency,href:c(`${y.id}/`)})),x=d;return`<!doctype html>
<html lang="${e(l)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(m)}</title>
<meta name="description" content="${e(o(a.intro))}">
<link rel="canonical" href="${i(`${n.id}/`)}">
${r.map(y=>`<link rel="alternate" hreflang="${e(y.lang)}-${e(y.country)}" href="${i(`${y.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${i(`${v.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(m)}">
<meta property="og:description" content="${e(o(a.intro))}">
<meta property="og:url" content="${i(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(i(C(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((S=p.primary)!=null?S:"#26332E")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Se}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${b}}</style>
${V(He(t))}${((g=a.faq)!=null?g:[]).length?V(Ge(t)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify($))}' data-wa="${e(D((k=x.whatsapp)!=null?k:""))}" data-email="${e((z=x.email)!=null?z:"")}" data-copied="${e(s.copied)}" data-currency="${e(n.currency)}" data-lang="${e(l)}" data-locale="${e(u)}">
<a class="skip" href="#main">${e(s.skip)}</a>
${re(s)}
${Pe(t)}
${je(t)}
<main id="main">
  ${Ce(t)}
  ${Te(t)}
  ${Le(t)}
  ${qe(t)}
  ${Re(t)}
  ${Ee(t)}
  ${Ae(t)}
  ${Ve(t)}
  ${Be(t)}
  ${Oe(t)}
</main>
${Fe(t)}
</body>
</html>
`}function Pe({contact:t,site:a,market:n,markets:r,t:l,url:s}){let o=t;return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${s(`${n.id}/`)}">
      ${a.logo?`<img src="${e(N(s,a.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${f("hammer",22)}</span>`}
      <span>${e(a.name)}</span>
    </a>
    <div class="top-act">
      ${r.length>1?`<details class="market">
        <summary aria-label="${e(l.market.label)}">${f("globe",16)}<span>${e(n.id.toUpperCase())}</span></summary>
        <ul>${r.map(c=>`<li><a href="${s(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===n.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)} ${e(ae(c))}</a></li>`).join("")}</ul>
      </details>`:""}
      ${o.phone?`<a class="top-call" href="tel:${D(o.phone)}">${f("phone",18)}<span>${e(o.phone)}</span></a>`:""}
      <a class="btn btn--accent top-cta" href="#book">${e(l.nav.cta)}</a>
    </div>
  </div>
</header>`}function je({t}){return`<nav class="rail" aria-label="${e(t.nav.chapters)}" data-rail>
  <span class="rail-bar" aria-hidden="true"><i data-rail-fill></i></span>
  <ol>${ue.map((a,n)=>`<li><a href="#${a}" data-rail-to="${a}"><b>${String(n+1).padStart(2,"0")}</b><span>${e(t.ch[a].short)}</span></a></li>`).join("")}</ol>
</nav>`}function Ce({contact:t,site:a,t:n,L:r,url:l}){var c;let s=((c=a.stats)!=null?c:[]).filter(i=>r(i==null?void 0:i.value)&&r(i==null?void 0:i.label)),o=r(t.kicker)||r(a.heroKicker);return`<section class="hero" aria-labelledby="hero-title">
  <img class="hero-img" src="${e(N(l,a.heroImage||"photos/hero.webp"))}" alt="" width="1920" height="1080" fetchpriority="high">
  <div class="wrap hero-in">
    ${o?`<p class="kicker">${e(o)}</p>`:""}
    <h1 id="hero-title">${e(r(a.tagline))}</h1>
    ${r(a.intro)?`<p class="hero-lead">${e(r(a.intro))}</p>`:""}
    <p class="actions"><a class="btn btn--accent btn--lg" href="#plan">${f("ruler",18)} ${e(n.hero.plan)}</a><a class="btn btn--ghost btn--lg" href="#permit">${f("calendar",18)} ${e(n.hero.timeline)}</a></p>
    <ol class="hero-steps" aria-label="${e(n.nav.chapters)}">${ue.map((i,u)=>`<li><a href="#${i}"><b>${String(u+1).padStart(2,"0")}</b> ${e(n.ch[i].short)}</a></li>`).join("")}</ol>
  </div>
  ${s.length?`<div class="stats"><ul class="wrap stats-in">${s.map(i=>`<li><b>${e(r(i.value))}</b><span>${e(r(i.label))}</span></li>`).join("")}</ul></div>`:""}
</section>`}function Te({t,L:a,url:n,services:r,money:l}){return r.length?`<section class="sec" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(t.services.kicker)}</p><h2 id="sv-title" class="h2">${e(t.services.title)}</h2></div>
    <ul class="svc-grid">${r.map(s=>`<li class="svc">
      ${s.image?`<img src="${e(N(n,s.image))}" alt="" width="800" height="560" loading="lazy">`:""}
      <div class="svc-body">
        <h3 class="h3">${e(a(s.name))}</h3>
        ${a(s.description)?`<p class="muted">${e(a(s.description))}</p>`:""}
        ${s.from!=null?`<p class="svc-from">${e(s.from===0?t.services.free:t.services.from.replace("{price}",l(s.from)))}</p>`:""}
        <a class="link svc-go" href="#plan" data-pick="${e(s.id)}">${e(t.services.plan)} \u2192</a>
      </div>
    </li>`).join("")}</ul>
  </div>
</section>`:""}function j({site:t,t:a,url:n},r,l){var c;let s=(c=t.chapterImages)==null?void 0:c[r],o=a.ch[r];return`<header class="ch-head${s?" has-img":""}">
    ${s?`<img class="ch-img" src="${e(N(n,s))}" alt="" width="1920" height="800" loading="lazy">`:""}
    <div class="wrap ch-title"><span class="ch-n">${String(l).padStart(2,"0")}</span><div><p class="eyebrow">${e(o.kicker)}</p><h2 class="h2" id="${r}-title">${e(o.title)}</h2>${o.text?`<p class="lead">${e(o.text)}</p>`:""}</div></div>
  </header>`}function me(t){var p,b,v,$,x;let{site:a,market:n,L:r,services:l,m2:s}=t,o=(p=a.planner)!=null?p:{},c=h=>s?Math.round(h/B):h,i=l.filter(h=>h.rate&&h.size).map(h=>{var w,S,g;return{id:h.id,n:r(h.name),...Ne(h.rate,n),def:c(Number(h.size.def)||100),min:c(Number(h.size.min)||20),max:c(Number(h.size.max)||3e3),weeks:{design:Number((w=h.weeks)==null?void 0:w.design)||2,permit:Number((S=h.weeks)==null?void 0:S.permit)||0,build:Number((g=h.weeks)==null?void 0:g.build)||4},per100:(Number(h.per100)||0)*(s?B:1),permit:h.permit!==!1}}),u=((b=o.levels)!=null?b:[]).filter(h=>r(h==null?void 0:h.name)).map(h=>({id:h.id,n:r(h.name),text:r(h.text),mult:Number(h.mult)||1})),d=((v=a.payments)!=null?v:[]).filter(h=>r(h==null?void 0:h.name)&&Number(h.pct)>0).map(h=>({n:r(h.name),pct:Number(h.pct)})),m=(($=a.selections)!=null?$:[]).filter(h=>r(h==null?void 0:h.name)).map(h=>({n:r(h.name),text:r(h.text),weeks:Number(h.weeks)||0,need:h.need==="rough"?"rough":"finish"}));return{projects:i,levels:u,pays:d,sels:m,m2:s,designPct:Number(o.designPct)||0,permitPct:Number(o.permitPct)||0,cont:Number(o.contingency)||10,contMin:Number(o.contMin)||5,contMax:Number(o.contMax)||25,inspect:Number(o.inspect)||1,punch:Number(o.punch)||1,permitFactor:Number((x=o.permitFactor)==null?void 0:x[n.id])||1}}function Le(t){let{site:a,market:n,t:r,L:l,money:s,m2:o}=t,c=me(t);if(!c.projects.length||!c.levels.length)return"";let i=r.plan,u=o?r.units.m2:r.units.ft2,d=c.projects[0],m={weeks:i.weeksV,perSqft:i.perSqft,unit:u,noPermit:i.noPermit};return`<section class="ch" id="plan" aria-labelledby="plan-title" data-ch>
  ${j(t,"plan",1)}
  <div class="wrap">
    <div class="est" data-plan data-cfg='${e(JSON.stringify(c))}' data-l='${e(JSON.stringify(m))}'>
      <form class="est-form card" data-plan-form onsubmit="return false">
        <fieldset class="field"><legend>${e(i.project)}</legend>
          <div class="pjs">${c.projects.map((p,b)=>`<label class="pj"><input type="radio" name="project" value="${e(p.id)}"${b?"":" checked"}><span><b>${e(p.n)}</b><em>${e(i.perSqft.replace("{low}",s(p.low)).replace("{high}",s(p.high)).replace("{unit}",u))}</em></span></label>`).join("")}</div>
        </fieldset>
        <label class="field f-size"><span>${e(i.size)} (<span>${e(u)}</span>)</span>
          <span class="size-row"><input type="range" name="sizeR" min="${d.min}" max="${d.max}" step="${o?1:10}" value="${d.def}" aria-hidden="true" tabindex="-1"><input type="number" name="size" min="${d.min}" max="${d.max}" step="${o?1:10}" value="${d.def}" inputmode="numeric"></span>
        </label>
        <fieldset class="field"><legend>${e(i.level)}</legend>
          <div class="lvls">${c.levels.map((p,b)=>`<label class="lv"><input type="radio" name="level" value="${b}"${b===1||c.levels.length===1?" checked":""}><span><b>${e(p.n)}</b>${p.text?`<small>${e(p.text)}</small>`:""}</span></label>`).join("")}</div>
        </fieldset>
        <label class="field"><span>${e(i.cont)} <b class="cont-v" data-cont-v>${c.cont}%</b></span>
          <input type="range" name="cont" min="${c.contMin}" max="${c.contMax}" step="1" value="${c.cont}">
          <small class="hint">${e(i.contHint)}</small>
        </label>
      </form>
      <div class="est-out card" aria-live="polite">
        <p class="eyebrow">${e(i.result)}</p>
        <p class="est-price" data-p-total>\u2014</p>
        <dl class="est-dl">
          <div><dt>${e(i.build)}</dt><dd data-p-build>\u2014</dd></div>
          ${c.designPct?`<div><dt>${e(i.design.replace("{n}",c.designPct))}</dt><dd data-p-design>\u2014</dd></div>`:""}
          ${c.permitPct?`<div><dt>${e(i.permits)}</dt><dd data-p-permits>\u2014</dd></div>`:""}
          <div><dt>${e(i.contLine)}</dt><dd data-p-cont>\u2014</dd></div>
          <div><dt>${e(i.time)}</dt><dd data-p-weeks>\u2014</dd></div>
        </dl>
        ${c.pays.length?`<div class="pays"><p class="h4">${e(i.pay)}</p><ol class="pay-list" data-pays>${c.pays.map(p=>`<li><span>${e(p.n)} <small>${p.pct}%</small></span><b data-pay>\u2014</b></li>`).join("")}</ol><p class="hint">${e(i.payHint)}</p></div>`:""}
        <p class="hint">${e(F(a.priceNote,n,l)||i.note)}</p>
        <a class="btn btn--accent btn--lg btn--full" href="#book" data-to-book>${f("calendar",18)} ${e(i.book)}</a>
      </div>
    </div>
  </div>
</section>`}function qe(t){var c;let{site:a,t:n,L:r}=t,l=((c=a.selections)!=null?c:[]).filter(i=>r(i==null?void 0:i.name)),s=O(r(a.designSteps));if(!l.length&&!s.length)return"";let o=n.sel;return`<section class="ch ch--soft" id="design" aria-labelledby="design-title" data-ch>
  ${j(t,"design",2)}
  <div class="wrap">
    ${s.length?`<ol class="dsteps">${s.map((i,u)=>`<li><span class="n">${u+1}</span><span>${e(i)}</span></li>`).join("")}</ol>`:""}
    ${l.length?`<div class="sel-head"><h3 class="h3">${f("layers",22)} ${e(o.title)}</h3><p class="hint" data-sel-start></p></div>
    <ul class="sels" data-sels data-by="${e(o.orderBy)}" data-now="${e(o.now)}" data-start="${e(o.startLine)}">${l.map(i=>`<li class="sl" data-need="${i.need==="rough"?"rough":"finish"}" data-weeks="${Number(i.weeks)||0}">
      <div><b>${e(r(i.name))}</b>${r(i.text)?`<small>${e(r(i.text))}</small>`:""}</div>
      <p class="sl-lead">${f("clock",15)} ${e(o.lead.replace("{n}",Number(i.weeks)||0))}</p>
      <p class="sl-by" data-by>\u2014</p>
    </li>`).join("")}</ul>
    <p class="hint">${e(o.note)}</p>`:""}
  </div>
</section>`}function Re(t){let{site:a,market:n,t:r,L:l}=t;if(!me(t).projects.length)return"";let o=r.tl,c=["design","permit","rough","inspect","finish","punch"];return`<section class="ch" id="permit" aria-labelledby="permit-title" data-ch>
  ${j(t,"permit",3)}
  <div class="wrap">
    <div class="tl card" data-tl data-l='${e(JSON.stringify({weekOf:o.weekOf,total:o.total,moveIn:o.moveIn,w:o.w}))}'>
      <div class="tl-top">
        <label class="field"><span>${e(o.start)}</span><input type="date" name="start" data-start></label>
        <p class="tl-sum"><b data-tl-total>\u2014</b><span data-tl-end></span></p>
      </div>
      <ol class="gantt" data-gantt>${c.map(i=>`<li data-ph="${i}"><span class="g-n">${e(o[i])}</span><span class="g-track"><i class="g-bar g-${i}"></i></span><span class="g-d" data-ph-d>\u2014</span></li>`).join("")}</ol>
      <p class="hint" data-no-permit hidden>${e(r.plan.noPermit)}</p>
      <p class="lic tl-note">${f("doc",18)} <span>${e(F(a.permitNote,n,l)||o.note)}</span></p>
    </div>
  </div>
</section>`}function Ee(t){var u;let{site:a,t:n,L:r,url:l}=t,s=((u=a.days)!=null?u:[]).filter(d=>r(d==null?void 0:d.title)),o=O(r(a.liveWe)),c=O(r(a.liveYou));if(!s.length&&!o.length&&!c.length)return"";let i=n.build;return`<section class="ch ch--soft" id="build" aria-labelledby="build-title" data-ch>
  ${j(t,"build",4)}
  <div class="wrap">
    ${s.length?`<ol class="story">${s.map((d,m)=>`<li class="st${m%2?" st--r":""}">
      ${d.image?`<img src="${e(N(l,d.image))}" alt="${e(r(d.title))}" width="900" height="640" loading="lazy">`:""}
      <div class="st-t">${r(d.day)?`<p class="st-day">${e(r(d.day))}</p>`:""}<h3>${e(r(d.title))}</h3><p class="muted">${e(r(d.text))}</p></div>
    </li>`).join("")}</ol>`:""}
    ${o.length||c.length?`<div class="prep">
      ${o.length?`<div class="card"><h3 class="h3">${f("hammer",22)} ${e(i.we)}</h3><ul class="ticks">${o.map(d=>`<li>${f("check",16)} ${e(d)}</li>`).join("")}</ul></div>`:""}
      ${c.length?`<div class="card"><h3 class="h3">${f("house",22)} ${e(i.you)}</h3><ul class="ticks">${c.map(d=>`<li>${f("check",16)} ${e(d)}</li>`).join("")}</ul></div>`:""}
    </div>`:""}
  </div>
</section>`}function Ae(t){var m;let{site:a,market:n,t:r,L:l,lang:s}=t,o=F(a.licenses,n,l),c=((m=a.warranty)!=null?m:[]).filter(p=>l(p==null?void 0:p.title)),i=oe(a,r,s,"btn btn--line"),u=ie(a),d=a.showReviews!==!1&&(u.length||i);return!o&&!c.length&&!d?"":`<section class="ch" id="handover" aria-labelledby="handover-title" data-ch>
  ${j(t,"handover",5)}
  <div class="wrap">
    ${c.length||o?`<div class="trust">
      ${c.length?`<ul class="war">${c.map(p=>`<li><b>${e(l(p.value))}</b><span><strong>${e(l(p.title))}</strong>${l(p.text)?`<small>${e(l(p.text))}</small>`:""}</span></li>`).join("")}</ul>`:""}
      ${o?`<p class="lic">${f("shield",18)} ${e(o)}</p>`:""}
    </div>`:""}
    ${d?`<h3 class="h3 mt" id="reviews">${e(r.reviews.title)}</h3>
    ${ce(u,s,"reviews",p=>`<figure class="review">
      <p class="stars" aria-label="${e(p.rating)}/5">${Array.from({length:5},(b,v)=>`<span class="${v<p.rating?"on":""}">${f("star",16)}</span>`).join("")}</p>
      <blockquote>${e(l(p.text))}</blockquote>
      <figcaption>${e(p.name)}${l(p.bought)?`<small>${e(l(p.bought))}</small>`:""}${le(p,s)}</figcaption>
    </figure>`)}${i}`:""}
  </div>
</section>`}function Ve({site:t,t:a,L:n,url:r}){var s;let l=((s=t.projects)!=null?s:[]).filter(o=>(o==null?void 0:o.image)&&n(o.title));return l.length?`<section class="sec sec--dark" id="projects" aria-labelledby="pj-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.projects.kicker)}</p><h2 id="pj-title" class="h2">${e(a.projects.title)}</h2></div>
    <ul class="proj">${l.map((o,c)=>`<li class="${c===0?"proj-big":""}"><figure>
      <img src="${e(N(r,o.image))}" alt="${e(n(o.title))}" width="900" height="640" loading="lazy">
      <figcaption><b>${e(n(o.title))}</b>${n(o.place)?`<span>${e(n(o.place))}</span>`:""}</figcaption>
    </figure></li>`).join("")}</ul>
  </div>
</section>`:""}function Be({site:t,t:a,L:n}){var l;let r=((l=t.faq)!=null?l:[]).filter(s=>n(s==null?void 0:s.q));return r.length?`<section class="sec sec--soft" id="faq" aria-labelledby="fq-title">
  <div class="wrap faq-wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.faq.kicker)}</p><h2 id="fq-title" class="h2">${e(a.faq.title)}</h2></div>
    <div class="faq">${r.map((s,o)=>`<details${o===0?" open":""}><summary>${e(n(s.q))}</summary><p>${e(n(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Oe(t){var h,w,S;let{site:a,market:n,t:r,L:l,channels:s,gform:o,contact:c,services:i}=t,u=c,d=r.form,m=r.book,p=o?` data-gform="${e(o.action)}" data-gmap='${e(JSON.stringify(o.fields))}'`:"",b=r.orderText.replace(/\{\w+\}/g,"\u2026"),v=g=>s.map((k,z)=>{var y;return`<button type="submit" class="btn btn--lg btn--full ${g!=null?g:z?"btn--line":"btn--accent"}" data-channel="${e(k)}" data-href="${e(A(k,u,b))}">${f(k,18)} ${e(k==="phone"?d.callBtn:d.send.replace("{channel}",(y=r.via[k])!=null?y:k))}</button>`}).join(""),$=encodeURIComponent((h=u.mapQuery)!=null?h:l(u.address)),x=g=>g.length===7?r.visit.everyDay:ee(g,r.days);return`<section class="sec" id="book" aria-labelledby="bk-title">
  <div class="wrap inspect">
    <div>
      <div class="sec-head"><p class="eyebrow">${e(m.kicker)}</p><h2 id="bk-title" class="h2">${e(m.title)}</h2><p class="lead">${e(m.text)}</p></div>
      <form class="card form" data-req novalidate${p} data-text="${e(r.orderText)}" data-market="${e(`${n.id.toUpperCase()} \xB7 ${n.currency}`)}"
        data-areas='${e(JSON.stringify(q(a,n)))}' data-closed='${e(JSON.stringify((w=a.closedDays)!=null?w:[]))}'
        data-l='${e(JSON.stringify({inArea:m.inArea,out:m.out,closed:m.closed}))}'>
        <div class="order-fields">
          <p class="chosen" data-chosen hidden></p>
          <div class="row2">
            <label class="field"><span>${e(m.zip)}</span><input name="zip" maxlength="40" autocomplete="postal-code" placeholder="${e(n.id==="us"?"80205":m.zipHint)}" data-zip></label>
            ${i.length?`<label class="field"><span>${e(m.job)}</span><select name="job" data-job>${i.map(g=>`<option value="${e(g.id)}">${e(l(g.name))}</option>`).join("")}</select></label>`:""}
          </div>
          <p class="area-msg" data-area-msg hidden></p>
          <div class="row2">
            <label class="field"><span>${e(m.date)}</span><input name="date" type="date" data-date></label>
            <label class="field"><span>${e(m.budget)}</span><input name="budget" maxlength="80" placeholder="${e(m.budgetHint)}" data-budget></label>
          </div>
          <p class="hint warn" data-date-msg hidden></p>
          <label class="field"><span>${e(m.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
          <div class="row2">
            <label class="field"><span>${e(d.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
            <label class="field"><span>${e(d.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
          </div>
          <label class="field"><span>${e(d.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="field"><span>${e(d.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(d.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="form-err" data-err hidden>${e(d.required)}</p>
          <button class="btn btn--accent btn--lg btn--full" type="submit" data-submit>${f("calendar",18)} ${e(d.submit)}</button>
          <p class="hint">${e(d.privacy)}</p>
        </div>
        <div class="done" data-done hidden tabindex="-1">
          <p class="done-title">${f(o?"check":"arrow",22)} ${e(o?d.done:d.stepTitle)}</p>
          <p>${e(o?d.doneText:d.stepText)}</p>
          <div class="buy">${v(o?"btn--line":void 0)}</div>
          ${o?"":`<button type="button" class="link back" data-edit>${e(d.edit)}</button>`}
        </div>
        <p class="form-msg" role="status" hidden></p>
      </form>
    </div>
    <aside class="card visit">
      <h3 class="h3">${e(r.visit.title)}</h3>
      ${l(u.address)?`<p class="addr">${f("pin",18)} <span>${e(l(u.address))}</span></p>`:""}
      ${q(a,n).length?`<p class="areas">${f("route",18)} <span>${e(r.visit.areas)}: ${e(q(a,n).filter(g=>!/^[\dA-Z]\d/.test(g)).join(", "))}</span></p>`:""}
      ${((S=a.hours)!=null?S:[]).length?`<table class="hours"><tbody>${a.hours.map(g=>`<tr><th scope="row">${e(x(g.days))}</th><td>${e(g.open)} \u2013 ${e(g.close)}</td></tr>`).join("")}</tbody></table>`:""}
      <div class="map"><iframe title="${e(r.visit.title)}" src="https://www.google.com/maps?q=${$}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="actions">${s.map(g=>{var k;return`<a class="btn btn--line" href="${e(A(g,u))}" ${ne(g)}>${f(g,18)} ${e((k=r.via[g])!=null?k:g)}</a>`}).join("")}</div>
    </aside>
  </div>
</section>`}function Fe({contact:t,site:a,t:n,L:r,market:l}){var c;let s=t,o=Object.entries((c=a.social)!=null?c:{}).filter(([,i])=>i);return`<footer class="footer">
  <div class="wrap foot-in">
    <div>
      <p class="foot-name">${e(a.name)}</p>
      ${r(s.address)?`<p>${e(r(s.address))}</p>`:""}
      <p>${s.phone?`${e(n.footer.hotline)}: <a href="tel:${D(s.phone)}">${e(s.phone)}</a>`:""}${s.email?` \xB7 <a href="mailto:${e(s.email)}">${e(s.email)}</a>`:""}</p>
      ${o.length?`<p class="social">${o.map(([i,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">${e(i==="tiktok"?"TikTok":i==="youtube"?"YouTube":i[0].toUpperCase()+i.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
    </div>
    ${r(a.disclaimer)?`<p class="disclaimer">${e(r(a.disclaimer))}</p>`:""}
  </div>
  <div class="wrap foot-bottom${a.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(a.name)}</span>${pe(a,n,l.lang)}</div>
</footer>`}function He({contact:t,site:a,market:n,L:r,abs:l,services:s}){var c;let o=t;return{"@context":"https://schema.org","@type":"GeneralContractor",name:a.name,url:l(`${n.id}/`),description:r(a.intro),image:l(C(a.heroImage||"photos/hero.webp")),telephone:o.phone,email:o.email,address:{"@type":"PostalAddress",streetAddress:r(o.address)},areaServed:q(a,n),openingHoursSpecification:te((c=a.hours)!=null?c:[]),makesOffer:s.map(i=>({"@type":"Offer",name:r(i.name),...i.from!=null?{priceSpecification:{"@type":"PriceSpecification",minPrice:i.from,priceCurrency:n.currency}}:{}}))}}var Ge=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{at as remodelBudget,nt as remodelSchedule,rt as renderSite};
