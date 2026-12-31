var he={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>he[a]);function G(t,a,n="vi"){var r,o,l;return t==null?"":typeof t!="object"?String(t):(l=(o=(r=t[a])!=null?r:t[n])!=null?o:Object.values(t)[0])!=null?l:""}var ue={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},E=t=>{var a;return(a=ue[t])!=null?a:"en-US"};function me(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function H(t,a){var r,o;if(a.default)return t.basePrice;let n=(o=(r=t.prices)==null?void 0:r[a.id])!=null?o:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:me(t.basePrice*a.rate,a.rounding)}var ge=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function J(t,a){let n={style:"currency",currency:a.currency};return ge.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(E(a.lang),n).format(t)}function Z(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var B=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,A=(t,a)=>{let n=B(a);return n==null?a:t(n)},w=(t="")=>String(t).replace(/\D/g,"");function I(t,a,n=""){switch(t){case"phone":return`tel:${w(a.phone)}`;case"zalo":return`https://zalo.me/${w(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${w(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var U=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,fe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Y(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let r={};for(let[o,l]of a.searchParams){if(!/^entry\.\d+$/.test(o))continue;let s=l.trim().replace(/^\{|\}$/g,"").toLowerCase();fe.includes(s)&&(r[s]=o)}return Object.keys(r).length?r.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:r}:{error:"no-phone"}:{error:"no-fields"}}var ve={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},u=(t,a=20,n="")=>{var r;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(r=ve[t])!=null?r:""}</svg>`},O=[1,2,3,4,5,6,0],be=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function X(t,a){let n=t.map(o=>O.indexOf(o)).sort((o,l)=>o-l);return n.every((o,l)=>l===0||o===n[l-1]+1)&&n.length>2?`${a[O[n[0]]]} \u2013 ${a[O[n.at(-1)]]}`:n.map(o=>a[O[o]]).join(", ")}var ee=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>be[n]),opens:a.open,closes:a.close}));function te(t){var n,r;return(r=(n=new Intl.NumberFormat(E(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(o=>o.type==="currency"))==null?void 0:n.value)!=null?r:t.currency}var ae=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ne=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var Q={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ye=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,$e=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ye.test(n.hostname)?n.href:""}catch{return""}},oe=(t,a,n,r="btn btn--line")=>{var s;let o=$e(t);if(!o)return"";let l=typeof a.reviews=="object"&&((s=a.reviews)==null?void 0:s.google)||Q[n]||Q.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${r}" href="${e(o)}" target="_blank" rel="noopener">${u("star",16)} ${e(l)}</a></p>`},F={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ie=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function se(t,a){var l,s,i;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((l=t==null?void 0:t.date)!=null?l:"").trim());if(!n)return"";let r=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(r.getTime()))return"";let o=new Intl.DateTimeFormat((i=re[a])!=null?i:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(r);return`<time class="rv-date" datetime="${e(t.date)}">${e(o)}</time>`}function xe(t,a){var s,i;let n=t.filter(c=>c.rating>=1&&c.rating<=5);if(n.length<2)return"";let r=n.reduce((c,h)=>c+Number(h.rating),0)/n.length,o=(s=F[a])!=null?s:F.en,l=new Intl.NumberFormat((i=re[a])!=null?i:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(r);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${u("star",18)}</span><strong>${l}</strong><span>\xB7</span><span>${e(o.count.replace("{n}",String(t.length)))}</span></p>`}function le(t,a,n,r){var s;if(!t.length)return"";let o=(s=F[a])!=null?s:F.en,l=i=>`<button type="button" class="rv-btn" data-rv-${i} aria-label="${e(i==="prev"?o.prev:o.next)}">${u("arrow",18,i==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${xe(t,a)}<div class="rv" data-rv data-rv-more="${e(o.more)}" data-rv-less="${e(o.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(r).join("")}</div>
      <div class="rv-nav" hidden>${l("prev")}${l("next")}</div>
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
upd()}})()<\/script>`;var ce=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function pe({site:t,markets:a,url:n,abs:r}){var s;let o=(s=a.find(i=>i.default))!=null?s:a[0],l=a.map(i=>({id:i.id,lang:i.lang,country:i.country}));return`<!doctype html>
<html lang="${e(o.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${r(`${o.id}/`)}">
${a.map(i=>`<link rel="alternate" hreflang="${e(i.lang)}-${e(i.country)}" href="${r(`${i.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(l)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(i=>`<a href="${n(`${i.id}/`)}">${e(i.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Me="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",we=[["home","house"],["price","card"],["help","alert"],["book","calendar"]],De=(t,a)=>{var n;return String((n=a(t))!=null?n:"").split(`
`).map(r=>r.trim()).filter(Boolean)},de=(t,a)=>{var n,r;return(Array.isArray(t.serviceAreas)?t.serviceAreas:(r=(n=t.serviceAreas)==null?void 0:n[a.id])!=null?r:[]).map(String).filter(Boolean)};function Je({jobs:t=0,callout:a=0,credited:n=!0,mult:r=1}){let o=t+(n&&t>0?0:a);return{base:o,total:Math.round(o*r*100)/100,adj:Math.round(o*(r-1)*100)/100,calloutCharged:!(n&&t>0)}}function Ze({site:t,catalog:a,i18n:n,template:r,basePath:o="/",siteUrl:l=t.domain}){let s=Z(o),i=d=>new URL(s(d),l).href,c=a.markets,h=Y(t.bookingForm),b=h&&!h.error?h:null,v=c.map(d=>{var g,j,L,m,$,V,R,W;let x=d.lang,p=(j=(g=n[x])!=null?g:n.en)!=null?j:n.vi,y=f=>G(f,x,"en"),k=E(x),M=((L=t.trades)!=null?L:[]).filter(f=>(f==null?void 0:f.id)&&y(f.name)),D=((m=a.products)!=null?m:[]).map(f=>{var K;let q=((K=f.variants)!=null?K:[])[0],_=q?H(q,d):null;return _==null?null:{...f,price:_}}).filter(Boolean),S=f=>{var q;return f&&Number(f.basePrice)&&(q=H(f,d))!=null?q:0},z=f=>Number.isInteger(f)?new Intl.NumberFormat(k,{style:"currency",currency:d.currency,maximumFractionDigits:0}).format(f):J(f,d),N=(($=t.urgency)!=null?$:[]).filter(f=>(f==null?void 0:f.id)&&y(f.name)).map(f=>({...f,mult:Number(f.mult)>0?Number(f.mult):1})),P={price:S(t.callout),credited:((V=t.callout)==null?void 0:V.credited)!==!1},C=(W=(R=t.bookingChannels)==null?void 0:R[d.id])!=null?W:["phone"],T={site:t,catalog:a,market:d,markets:c,lang:x,t:p,L:y,url:s,abs:i,trades:M,jobs:D,money:z,urgency:N,callout:P,channels:C,template:r,gform:b,locale:k};return{path:`${d.id}/index.html`,html:Se(T)}});return v.push({path:"index.html",html:pe({site:t,markets:c,url:s,abs:i})}),v}function Se(t){var D,S,z,N,P,C,T;let{site:a,market:n,markets:r,lang:o,t:l,L:s,url:i,abs:c,callout:h,locale:b}=t,v=`${a.name} \xB7 ${s(a.tagline)}`,d=(D=a.theme)!=null?D:{},x=["primary","ink","bg","surface","soft","accent"].filter(g=>d[g]).map(g=>`--${g}:${d[g]}`).join(";"),p=(S=r.find(g=>g.default))!=null?S:r[0],y=r.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:i(`${g.id}/`)})),k=(z=a.contact)!=null?z:{},M=we.map(([g,j])=>`<a href="#${g}" data-tab="${g}">${u(j,22)}<span>${e(l.tabs[g])}</span></a>`).join("");return`<!doctype html>
<html lang="${e(o)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(v)}</title>
<meta name="description" content="${e(s(a.intro))}">
<link rel="canonical" href="${c(`${n.id}/`)}">
${r.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${c(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${p.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(v)}">
<meta property="og:description" content="${e(s(a.intro))}">
<meta property="og:url" content="${c(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(c(B(a.heroImage||"photos/h-hero.webp")))}">
<meta name="theme-color" content="${e((N=d.primary)!=null?N:"#0E2A47")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Me}">
<link rel="stylesheet" href="${i("assets/style.css")}">
<style>:root{${x}}</style>
${U(qe(t))}${((P=a.faq)!=null?P:[]).length?U(Ee(t)):""}
<script src="${i("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(y))}' data-wa="${e(w((C=k.whatsapp)!=null?C:""))}" data-email="${e((T=k.email)!=null?T:"")}" data-copied="${e(l.copied)}" data-currency="${e(n.currency)}" data-lang="${e(o)}" data-locale="${e(b)}" data-callout="${h.price}" data-credited="${h.credited?"1":""}">
<a class="skip" href="#main">${e(l.skip)}</a>
${ne(l)}
<div class="shell">
  ${ze(t)}
  <div class="app">
    ${Ne(t)}
    <nav class="tabs tabs--top" aria-label="${e(l.tabs.label)}">${M}</nav>
    <main id="main">
      ${Pe(t)}
      ${Te(t)}
      ${je(t)}
      ${Le(t)}
    </main>
    ${Re(t)}
  </div>
</div>
<nav class="tabs tabs--bottom" aria-label="${e(l.tabs.label)}">${M}</nav>
</body>
</html>
`}function ze({site:t,t:a,L:n,url:r}){var l;let o=(l=t.contact)!=null?l:{};return`<aside class="side" aria-hidden="true">
  <img src="${e(A(r,t.sideImage||"photos/h-side.webp"))}" alt="" width="1200" height="900">
  <div class="side-card">
    <p class="side-name">${e(t.name)}</p>
    <p>${e(n(t.tagline))}</p>
    ${o.phone?`<a class="side-call" href="tel:${w(o.phone)}" tabindex="-1">${u("phone",22)} <span><small>${e(a.side.ask)}</small><b>${e(o.phone)}</b></span></a>`:""}
  </div>
</aside>`}function Ne({site:t,market:a,markets:n,t:r,url:o}){var s;let l=(s=t.contact)!=null?s:{};return`<header class="appbar">
  <a class="brand" href="${o(`${a.id}/`)}">
    ${t.logo?`<img src="${e(A(o,t.logo))}" alt="" width="36" height="36">`:`<span class="brand-mark" aria-hidden="true">${u("wrench",20)}</span>`}
    <span>${e(t.name)}</span>
  </a>
  ${n.length>1?`<details class="market">
    <summary aria-label="${e(r.market.label)}">${u("globe",16)}<span>${e(a.id.toUpperCase())}</span></summary>
    <ul>${n.map(i=>`<li><a href="${o(`${i.id}/`)}" hreflang="${e(i.lang)}"${i.id===a.id?' aria-current="true"':""}>${e(i.country)} \xB7 ${e(i.currency)} ${e(te(i))}</a></li>`).join("")}</ul>
  </details>`:""}
  ${l.phone?`<a class="callfab" href="tel:${w(l.phone)}" aria-label="${e(r.side.ask)} ${e(l.phone)}">${u("phone",20)}</a>`:""}
</header>`}function Pe(t){var h,b,v;let{site:a,t:n,L:r,url:o,trades:l}=t,s=(h=a.contact)!=null?h:{},i=((b=a.trust)!=null?b:[]).filter(d=>r(d==null?void 0:d.text)),c=((v=a.steps)!=null?v:[]).filter(d=>r(d==null?void 0:d.title));return`<section class="view" id="home" data-view="home" aria-labelledby="hm-title">
  <div class="card hero">
    <img src="${e(A(o,a.heroImage||"photos/h-hero.webp"))}" alt="" width="1200" height="900" fetchpriority="high">
    <div class="hero-copy">
      ${r(a.heroKicker)?`<p class="kicker">${e(r(a.heroKicker))}</p>`:""}
      <h1 id="hm-title">${e(r(a.tagline))}</h1>
      ${r(a.intro)?`<p>${e(r(a.intro))}</p>`:""}
      <p class="actions"><a class="btn btn--primary" href="#price">${u("card",18)} ${e(n.hero.price)}</a><a class="btn btn--line" href="#help">${u("alert",18)} ${e(n.hero.help)}</a></p>
    </div>
  </div>
  ${s.phone?`<a class="sos" href="tel:${w(s.phone)}">${u("phone",24)}<span><b>${e(n.sos.title)}</b><small>${e(n.sos.text)}</small></span><em>${e(s.phone)}</em></a>`:""}
  ${i.length?`<ul class="perks">${i.map(d=>`<li>${u(d.icon||"shield",16)} ${e(r(d.text))}</li>`).join("")}</ul>`:""}
  ${l.length?`<div class="block">
    <h2 class="h2">${e(n.trades.title)}</h2>
    <div class="who">${l.map(d=>`<a class="who-card" href="#price" data-go-trade="${e(d.id)}">${u(d.icon||"wrench",24)}<span><b>${e(r(d.name))}</b>${r(d.text)?`<small>${e(r(d.text))}</small>`:""}</span>${u("chevron",18)}</a>`).join("")}</div>
  </div>`:""}
  ${c.length?`<div class="block">
    <h2 class="h2">${e(n.steps.title)}</h2>
    <ol class="flow">${c.map((d,x)=>`<li><span class="flow-n">${x+1}</span><div><p class="flow-t"><b>${e(r(d.title))}</b></p>${r(d.text)?`<p>${e(r(d.text))}</p>`:""}</div></li>`).join("")}</ol>
  </div>`:""}
  ${Ce(t)}
</section>`}function Ce({site:t,t:a,L:n,lang:r}){let o=oe(t,a,r,"btn btn--line"),l=ie(t);return t.showReviews===!1||!l.length&&!o?"":`<div class="block" aria-labelledby="rev-title">
  <div class="block-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
  ${le(l,r,"reviews",s=>`<figure class="review">
    <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(i,c)=>`<span class="${c<s.rating?"on":""}">${u("star",14)}</span>`).join("")}</p>
    <blockquote>${e(n(s.text))}</blockquote>
    <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${se(s,r)}</figcaption>
  </figure>`)}${o}
</div>`}function Te(t){var x;let{site:a,market:n,t:r,L:o,url:l,trades:s,jobs:i,money:c,urgency:h,callout:b}=t;if(!i.length)return"";let v=r.price,d=p=>{var y,k;return(k=o((y=s.find(M=>M.id===p))==null?void 0:y.name))!=null?k:""};return`<section class="view" id="price" data-view="price" aria-labelledby="pr-title">
  <div class="view-head"><h2 id="pr-title" class="h1">${e(v.title)}</h2><p class="muted">${e(v.text)}</p></div>
  ${s.length>1?`<div class="chips" role="group" aria-label="${e(v.trade)}"><button type="button" class="chip" data-trade="all" aria-pressed="true">${e(v.all)}</button>${s.map(p=>`<button type="button" class="chip" data-trade="${e(p.id)}" aria-pressed="false">${u(p.icon||"wrench",16)} ${e(o(p.name))}</button>`).join("")}</div>`:""}
  <ul class="jobs" data-jobs>${i.map(p=>{var y,k;return`<li class="job" data-trade="${e((y=p.trade)!=null?y:"")}" data-id="${e(p.id)}">
    ${p.image?`<img src="${e(A(l,p.image))}" alt="" width="160" height="120" loading="lazy">`:`<span class="job-ic">${u(((k=s.find(M=>M.id===p.trade))==null?void 0:k.icon)||"wrench",26)}</span>`}
    <div class="job-t">
      <p class="job-tag">${e(d(p.trade))}${o(p.badge)?` <span class="badge">${e(o(p.badge))}</span>`:""}</p>
      <b>${e(o(p.name))}</b>
      ${o(p.description)?`<small>${e(o(p.description))}</small>`:""}
      <span class="job-p">${e(c(p.price))}${o(p.unit)?` <small>${e(o(p.unit))}</small>`:""}</span>
    </div>
    <div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212 ${e(o(p.name))}">${u("minus",16)}</button><input type="number" min="0" max="${Number(p.maxQty)||10}" step="1" value="0" inputmode="numeric" data-qty data-price="${p.price}" data-name="${e(o(p.name))}" aria-label="${e(v.qty)} \xB7 ${e(o(p.name))}"><button type="button" data-d="1" aria-label="+ ${e(o(p.name))}">${u("plus",16)}</button></div>
  </li>`}).join("")}</ul>
  <div class="card est" data-est data-l='${e(JSON.stringify({credited:v.credited,noJobs:v.noJobs}))}'>
    ${h.length?`<fieldset class="field"><legend>${e(v.urgency)}</legend><div class="opts opts--col">${h.map((p,y)=>`<label class="opt"><input type="radio" name="urg" value="${e(o(p.name))}" data-mult="${p.mult}" data-id="${e(p.id)}"${y?"":" checked"}><span><b>${e(o(p.name))}${p.mult!==1?` <em>\xD7${p.mult}</em>`:""}</b>${o(p.text)?`<small>${e(o(p.text))}</small>`:""}</span></label>`).join("")}</div></fieldset>`:""}
    <dl class="sum">
      <div><dt>${e(v.jobs)}</dt><dd data-e-jobs>\u2014</dd></div>
      ${b.price?`<div><dt>${e(v.callout)}</dt><dd data-e-call>${e(c(b.price))}</dd></div>`:""}
      <div data-e-adj-row hidden><dt data-e-adj-l>${e(v.adj)}</dt><dd data-e-adj></dd></div>
      <div class="sum-total"><dt>${e(v.total)}</dt><dd data-e-total>\u2014</dd></div>
    </dl>
    <p class="chosen" data-e-list hidden></p>
    <p class="hint">${e(o((x=a.priceNote)==null?void 0:x[n.id])||v.note)}</p>
    <a class="btn btn--primary btn--lg btn--full" href="#book" data-to-book>${u("calendar",18)} ${e(v.book)}</a>
  </div>
</section>`}function je({site:t,t:a,L:n}){var l,s;let r=(l=t.contact)!=null?l:{},o=((s=t.shutoff)!=null?s:[]).filter(i=>n(i==null?void 0:i.title));return!o.length&&!r.phone?"":`<section class="view" id="help" data-view="help" aria-labelledby="hp-title">
  <div class="view-head"><h2 id="hp-title" class="h1">${e(a.help.title)}</h2><p class="muted">${e(a.help.text)}</p></div>
  ${r.phone?`<a class="bigcall" href="tel:${w(r.phone)}">${u("phone",26)}<span><small>${e(a.help.call)}</small><b>${e(r.phone)}</b></span></a>`:""}
  ${o.map((i,c)=>`<details class="card guide"${c?"":" open"}>
    <summary>${u(i.icon||"alert",22)}<b>${e(n(i.title))}</b>${u("chevron",18)}</summary>
    <ol class="g-steps">${De(i.guideSteps,n).map(h=>`<li>${e(h)}</li>`).join("")}</ol>
    ${n(i.warn)?`<p class="g-warn">${u("alert",16)} ${e(n(i.warn))}</p>`:""}
  </details>`).join("")}
  ${n(t.emergencyNote)?`<p class="hint">${e(n(t.emergencyNote))}</p>`:""}
</section>`}function Le(t){var S,z,N,P,C,T,g,j,L;let{site:a,market:n,t:r,L:o,channels:l,gform:s}=t,i=(S=a.contact)!=null?S:{},c=r.form,h=r.book,b=r.pay,v=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",d=r.orderText.replace(/\{\w+\}/g,"\u2026"),x=m=>l.map(($,V)=>{var R;return`<button type="submit" class="btn btn--lg btn--full ${m!=null?m:V?"btn--line":"btn--primary"}" data-channel="${e($)}" data-href="${e(I($,i,d))}">${u($,18)} ${e($==="phone"?c.callBtn:c.send.replace("{channel}",(R=r.via[$])!=null?R:$))}</button>`}).join(""),p=((z=a.windows)!=null?z:[]).filter(m=>o(m==null?void 0:m.name)),y=encodeURIComponent((N=i.mapQuery)!=null?N:o(i.address)),k=m=>m.length===7?r.visit.everyDay:X(m,r.days),M=((P=a.faq)!=null?P:[]).filter(m=>o(m==null?void 0:m.q)),D=/^https:\/\//.test((C=a.payLink)!=null?C:"")?a.payLink:"";return`<section class="view" id="book" data-view="book" aria-labelledby="bk-title">
  <div class="view-head"><h2 id="bk-title" class="h1">${e(h.title)}</h2><p class="muted">${e(h.text)}</p></div>
  <form class="card form" data-req novalidate${v} data-text="${e(r.orderText)}" data-market="${e(`${n.id.toUpperCase()} \xB7 ${n.currency}`)}"
    data-areas='${e(JSON.stringify(de(a,n)))}' data-closed='${e(JSON.stringify((T=a.closedDays)!=null?T:[]))}' data-cutoff="${e((g=a.sameDayCutoff)!=null?g:"")}" data-tz="${e((j=a.timezone)!=null?j:"")}"
    data-l='${e(JSON.stringify({inArea:h.inArea,out:h.out,closed:h.closed,late:h.late}))}'>
    <div class="order-fields">
      <p class="chosen" data-chosen hidden></p>
      <label class="field"><span>${e(h.zip)}</span><input name="zip" maxlength="40" autocomplete="postal-code" placeholder="${e(h.zipHint)}" data-zip></label>
      <p class="area-msg" data-area-msg hidden></p>
      <div class="row2">
        <label class="field"><span>${e(h.date)}</span><input name="date" type="date" data-date></label>
        ${p.length?`<label class="field"><span>${e(h.window)}</span><select name="window">${p.map(m=>`<option>${e(o(m.name))}</option>`).join("")}</select></label>`:""}
      </div>
      <p class="hint warn" data-date-msg hidden></p>
      <label class="field"><span>${e(h.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
      <div class="row2">
        <label class="field"><span>${e(c.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(c.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
      </div>
      <label class="field"><span>${e(c.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
      <label class="field"><span>${e(c.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(c.noteHint)}"></textarea></label>
      <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form-err" data-err hidden>${e(c.required)}</p>
      <button class="btn btn--primary btn--lg btn--full" type="submit" data-submit>${u("calendar",18)} ${e(c.submit)}</button>
      <p class="hint">${e(c.privacy)}</p>
    </div>
    <div class="done" data-done hidden tabindex="-1">
      <p class="done-title">${u(s?"check":"arrow",22)} ${e(s?c.done:c.stepTitle)}</p>
      <p>${e(s?c.doneText:c.stepText)}</p>
      <div class="buy">${x(s?"btn--line":void 0)}</div>
      ${s?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
    </div>
    <p class="form-msg" role="status" hidden></p>
  </form>
  <div class="card pay" id="pay">
    <h3 class="h3">${u("card",20)} ${e(b.title)}</h3>
    <p class="muted">${e(b.text)}</p>
    ${D?`<label class="field"><span>${e(b.invoiceNo)}</span><input data-invoice maxlength="40" placeholder="${e(b.invoiceHint)}" autocomplete="off"></label>
    <a class="btn btn--primary btn--lg btn--full" href="${e(D)}" target="_blank" rel="noopener" data-pay>${u("card",18)} ${e(b.button)}</a>
    <p class="hint small">${u("lock",14)} ${e(b.secure)}</p>`:`<p class="hint">${e(b.noLink)}</p>`}
    ${o(a.payMethods)?`<p class="hint">${e(o(a.payMethods))}</p>`:""}
  </div>
  <div class="card visit">
    <h3 class="h3">${e(r.visit.title)}</h3>
    ${o(i.address)?`<p class="addr">${u("pin",18)} <span>${e(o(i.address))}</span></p>`:""}
    ${((L=a.hours)!=null?L:[]).length?`<table class="hours"><tbody>${a.hours.map(m=>`<tr><th scope="row">${e(k(m.days))}</th><td>${e(m.open)} \u2013 ${e(m.close)}</td></tr>`).join("")}</tbody></table>`:""}
    <div class="map"><iframe title="${e(r.visit.title)}" src="https://www.google.com/maps?q=${y}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    <div class="actions">
      ${l.map(m=>{var $;return`<a class="btn btn--line" href="${e(I(m,i))}" ${ae(m)}>${u(m,18)} ${e(($=r.via[m])!=null?$:m)}</a>`}).join("")}
    </div>
  </div>
  ${M.length?`<div class="block faq"><h2 class="h2">${e(r.faq.title)}</h2>${M.map((m,$)=>`<details${$===0?" open":""}><summary>${e(o(m.q))}</summary><p>${e(o(m.a))}</p></details>`).join("")}</div>`:""}
</section>`}function Re({site:t,t:a,L:n,market:r}){var s,i;let o=(s=t.contact)!=null?s:{},l=Object.entries((i=t.social)!=null?i:{}).filter(([,c])=>c);return`<footer class="footer">
  <p class="foot-name">${e(t.name)}</p>
  ${n(t.license)?`<p>${e(n(t.license))}</p>`:""}
  ${n(t.disclaimer)?`<p class="disclaimer">${e(n(t.disclaimer))}</p>`:""}
  <p>${o.phone?`${e(a.footer.hotline)}: <a href="tel:${w(o.phone)}">${e(o.phone)}</a>`:""}${o.email?` \xB7 <a href="mailto:${e(o.email)}">${e(o.email)}</a>`:""}</p>
  ${l.length?`<p class="social">${l.map(([c,h])=>`<a href="${e(h)}" target="_blank" rel="noopener">${e(c==="tiktok"?"TikTok":c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
  <p class="foot-bottom"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ce(t,a,r.lang)}</p>
</footer>`}function qe({site:t,market:a,L:n,abs:r,jobs:o,trades:l}){var c,h;let s=(c=t.contact)!=null?c:{},i=l.map(b=>b.id);return{"@context":"https://schema.org","@type":i.includes("electrical")&&!i.includes("plumbing")?"Electrician":"Plumber",name:t.name,url:r(`${a.id}/`),description:n(t.intro),image:r(B(t.heroImage||"photos/h-hero.webp")),telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:n(s.address)},areaServed:de(t,a),openingHoursSpecification:ee((h=t.hours)!=null?h:[]),makesOffer:o.map(b=>({"@type":"Offer",name:n(b.name),price:b.price,priceCurrency:a.currency}))}}var Ee=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{Je as estimate,Ze as renderSite};
