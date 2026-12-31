var je={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>je[a]);function X(t,a,n="vi"){var o,r,i;return t==null?"":typeof t!="object"?String(t):(i=(r=(o=t[a])!=null?o:t[n])!=null?r:Object.values(t)[0])!=null?i:""}var qe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},J=t=>{var a;return(a=qe[t])!=null?a:"en-US"};function Re(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function ve(t,a){var o,r;if(a.default)return t.basePrice;let n=(r=(o=t.prices)==null?void 0:o[a.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:Re(t.basePrice*a.rate,a.rounding)}var Ee=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function be(t,a){let n={style:"currency",currency:a.currency};return Ee.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(J(a.lang),n).format(t)}function ye(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var Z=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,E=(t,a)=>{let n=Z(a);return n==null?a:t(n)},z=(t="")=>String(t).replace(/\D/g,"");function ee(t,a,n=""){switch(t){case"phone":return`tel:${z(a.phone)}`;case"zalo":return`https://zalo.me/${z(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${z(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var te=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,Ve=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function $e(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,i]of a.searchParams){if(!/^entry\.\d+$/.test(r))continue;let s=i.trim().replace(/^\{|\}$/g,"").toLowerCase();Ve.includes(s)&&(o[s]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var Ae={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,a=20,n="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=Ae[t])!=null?o:""}</svg>`},Y=[1,2,3,4,5,6,0],Oe=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function ae(t,a){let n=t.map(r=>Y.indexOf(r)).sort((r,i)=>r-i);return n.every((r,i)=>i===0||r===n[i-1]+1)&&n.length>2?`${a[Y[n[0]]]} \u2013 ${a[Y[n.at(-1)]]}`:n.map(r=>a[Y[r]]).join(", ")}var xe=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>Oe[n]),opens:a.open,closes:a.close}));function Me(t){var n,o;return(o=(n=new Intl.NumberFormat(J(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:t.currency}var we=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',De=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,ne=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},ke={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Be=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Fe=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&Be.test(n.hostname)?n.href:""}catch{return""}},Se=(t,a,n,o="btn btn--line")=>{var s;let r=Fe(t);if(!r)return"";let i=typeof a.reviews=="object"&&((s=a.reviews)==null?void 0:s.google)||ke[n]||ke.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${v("star",16)} ${e(i)}</a></p>`},Q={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ze={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},Ne=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function Pe(t,a){var i,s,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=t==null?void 0:t.date)!=null?i:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((l=ze[a])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function Ge(t,a){var s,l;let n=t.filter(c=>c.rating>=1&&c.rating<=5);if(n.length<2)return"";let o=n.reduce((c,d)=>c+Number(d.rating),0)/n.length,r=(s=Q[a])!=null?s:Q.en,i=new Intl.NumberFormat((l=ze[a])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function Te(t,a,n,o){var s;if(!t.length)return"";let r=(s=Q[a])!=null?s:Q.en,i=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?r.prev:r.next)}">${v("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ge(t,a)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${He}`}var He=`<style>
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
upd()}})()<\/script>`;var Ce=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function Le({site:t,markets:a,url:n,abs:o}){var s;let r=(s=a.find(l=>l.default))!=null?s:a[0],i=a.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${a.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${o(`${l.id}/`)}">`).join(`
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
<body><p>${a.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ie="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap",Ue=[["home","house"],["menu","cup"],["cakes","gift"],["order","bag"]],V=t=>Math.round(t*100)/100,We=t=>{let a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t!=null?t:"");return a?Date.UTC(+a[1],+a[2]-1,+a[3])/864e5:null},_e=t=>new Date(t*864e5).toISOString().slice(0,10);function yt(t=[],a){return t.filter(n=>n&&n.status!=="out"&&(!Array.isArray(n.days)||!n.days.length||n.days.map(Number).includes(Number(a))))}function $t({size:t=0,vessel:a=0,toppings:n=[]}){return V((Number(t)||0)+(Number(a)||0)+n.reduce((o,r)=>o+(Number(r)||0),0))}function kt(t=[],{mode:a="pickup",delivery:n=0,freeOver:o=0,taxPct:r=0}={}){let i=V(t.reduce((d,p)=>d+(Number(p.price)||0)*(Number(p.qty)||0),0)),s=t.reduce((d,p)=>d+(Number(p.qty)||0),0),l=a==="delivery"&&i>0&&!(o&&i>=o)?V(n):0,c=V((i+l)*(Number(r)||0)/100);return{items:s,sub:i,fee:l,tax:c,total:V(i+l+c)}}function xt(t,a=2,n=[],o=[]){let r=We(t);if(r==null)return"";for(let i=r+Number(a||0);i<r+Number(a||0)+60;i++){let s=new Date(i*864e5).getUTCDay(),l=_e(i);if(!n.map(Number).includes(s)&&!o.includes(l))return l}return""}function Mt({size:t=0,message:a=0,withMessage:n=!1,depositPct:o=0}){let r=V((Number(t)||0)+(n&&Number(a)||0));return{total:r,deposit:V(r*(Number(o)||0)/100)}}function wt({site:t,catalog:a,i18n:n,template:o,basePath:r="/",siteUrl:i=t.domain}){let s=ye(r),l=m=>new URL(s(m),i).href,c=a.markets,d=$e(t.bookingForm),p=d&&!d.error?d:null,b=c.map(m=>{var q,S,F,G,H,I,U,W,_,h,R,K,oe,re,se,ie,le,ce,de,pe,he,ue,me,ge;let g=m.lang,x=(S=(q=n[g])!=null?q:n.en)!=null?S:n.vi,y=(G=(F=t.branches)==null?void 0:F[m.id])!=null?G:{},k={...t,contact:{...(H=t.contact)!=null?H:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery","line"].filter(u=>y[u]).map(u=>[u,y[u]]))},hours:(I=y.hours)!=null?I:t.hours,heroKicker:(U=y.kicker)!=null?U:t.heroKicker,timezone:(W=y.timezone)!=null?W:t.timezone,closed:(_=y.closed)!=null?_:t.closed,closedDays:(h=y.closedDays)!=null?h:t.closedDays,flavors:(R=y.flavors)!=null?R:t.flavors},N=u=>X(u,g,"en"),w=J(g),M=u=>{var fe;return u&&Number(u.basePrice)&&(fe=ve(u,m))!=null?fe:0},O=u=>Number.isInteger(u)?new Intl.NumberFormat(w,{style:"currency",currency:m.currency,maximumFractionDigits:0}).format(u):be(u,m),B=((K=k.flavors)!=null?K:[]).filter(u=>(u==null?void 0:u.id)&&N(u.name)),P=((oe=k.sizes)!=null?oe:[]).filter(u=>u==null?void 0:u.id).map(u=>({...u,price:M(u)})),T=((re=k.vessels)!=null?re:[]).filter(u=>u==null?void 0:u.id).map(u=>({...u,price:M(u)})),C=((se=k.toppings)!=null?se:[]).filter(u=>u==null?void 0:u.id).map(u=>({...u,price:M(u)})),A=((ie=a.products)!=null?ie:[]).filter(u=>u==null?void 0:u.id).map(u=>({...u,price:M(u)})),L=((ce=(le=k.cakes)==null?void 0:le.sizes)!=null?ce:[]).filter(u=>u==null?void 0:u.id).map(u=>({...u,price:M(u)})),j=(pe=(de=k.bookingChannels)==null?void 0:de[m.id])!=null?pe:["phone"],D=(he=k.order)!=null?he:{},f=Number((ge=(me=(ue=D.taxPct)==null?void 0:ue[m.id])!=null?me:D.taxPct)!=null?ge:0)||0,$={site:k,catalog:a,market:m,markets:c,lang:g,t:x,L:N,url:s,abs:l,locale:w,conv:M,money:O,flavors:B,sizes:P,vessels:T,toppings:C,tubs:A,cakeSizes:L,channels:j,template:o,gform:p,taxPct:f};return{path:`${m.id}/index.html`,html:Ke($)}});return b.push({path:"index.html",html:Le({site:t,markets:c,url:s,abs:l})}),b}function Ke(t){var L,j,D,f,$,q,S,F,G,H,I,U,W,_;let{site:a,market:n,markets:o,lang:r,t:i,L:s,url:l,abs:c,conv:d,flavors:p,sizes:b,vessels:m,toppings:g,tubs:x,cakeSizes:y,taxPct:k}=t,N=`${a.name} \xB7 ${s(a.tagline)}`,w=(L=a.theme)!=null?L:{},M=["primary","ink","bg","surface","soft","accent"].filter(h=>w[h]).map(h=>`--${h}:${w[h]}`).join(";"),O=(j=o.find(h=>h.default))!=null?j:o[0],B=o.map(h=>({id:h.id,lang:h.lang,country:h.country,currency:h.currency,href:l(`${h.id}/`)})),P=(D=a.contact)!=null?D:{},T=Ue.map(([h,R])=>`<a href="#${h}" data-tab="${h}">${v(R,22)}<span>${e(i.tabs[h])}</span>${h==="order"?'<b class="tab-n" data-cart-n hidden>0</b>':""}</a>`).join(""),C=(f=a.order)!=null?f:{},A={flavors:p.map(h=>{var R,K;return{id:h.id,n:s(h.name),k:h.kind==="sorbetto"?"sorbetto":"gelato",tags:(R=h.tags)!=null?R:[],days:(K=h.days)!=null?K:[],out:h.status==="out"}}),sizes:b.map(h=>({id:h.id,n:s(h.name),s:Number(h.scoops)||1,p:h.price})),vessels:m.map(h=>({id:h.id,n:s(h.name),p:h.price})),toppings:g.map(h=>({id:h.id,n:s(h.name),p:h.price})),tubs:x.map(h=>({id:h.id,n:s(h.name),s:Number(h.scoops)||1,p:h.price})),cakes:y.map(h=>({id:h.id,n:s(h.name),sv:Number(h.serves)||0,p:h.price})),msg:d(($=a.cakes)==null?void 0:$.message),lead:Number((S=(q=a.cakes)==null?void 0:q.lead)!=null?S:2),dep:Number((F=a.cakes)==null?void 0:F.depositPct)||0,closedDays:(G=a.closedDays)!=null?G:[],closed:(H=a.closed)!=null?H:[],tz:a.timezone||"America/New_York",del:d(C.delivery),free:d(C.freeOver),tax:k};return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(N)}</title>
<meta name="description" content="${e(s(a.intro))}">
<link rel="canonical" href="${c(`${n.id}/`)}">
${o.map(h=>`<link rel="alternate" hreflang="${e(h.lang)}-${e(h.country)}" href="${c(`${h.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${O.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(N)}">
<meta property="og:description" content="${e(s(a.intro))}">
<meta property="og:url" content="${c(`${n.id}/`)}">
<meta property="og:site_name" content="${e(a.name)}">
<meta property="og:image" content="${e(c(Z(a.heroImage||"photos/hero.webp")))}">
<meta name="theme-color" content="${e((I=w.primary)!=null?I:"#2F5D50")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ie}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${M}}</style>
${te(rt(t))}${((U=a.faq)!=null?U:[]).length?te(st(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(B))}' data-wa="${e(z((W=P.whatsapp)!=null?W:""))}" data-email="${e((_=P.email)!=null?_:"")}" data-copied="${e(i.copied)}" data-currency="${e(n.currency)}" data-locale="${e(t.locale)}" data-d='${e(JSON.stringify(A))}'>
<a class="skip" href="#main">${e(i.skip)}</a>
${De(i)}
<div class="shell">
  ${Je(t)}
  <div class="app">
    ${Ze(t)}
    <nav class="tabs tabs--top" aria-label="${e(i.tabs.label)}">${T}</nav>
    <main id="main">
      ${Xe(t)}
      ${tt(t)}
      ${at(t)}
      ${nt(t)}
    </main>
    ${ot(t)}
  </div>
</div>
<nav class="tabs tabs--bottom" aria-label="${e(i.tabs.label)}">${T}</nav>
</body>
</html>
`}function Je({site:t,t:a,L:n,url:o}){var i;let r=(i=t.contact)!=null?i:{};return`<aside class="side" aria-hidden="true">
  <img src="${e(E(o,t.sideImage||"photos/hero.webp"))}" alt="" width="1200" height="900">
  <div class="side-card">
    <p class="side-name">${e(t.name)}</p>
    <p>${e(n(t.tagline))}</p>
    ${r.phone?`<a class="side-call" href="tel:${z(r.phone)}" tabindex="-1">${v("phone",22)} <span><small>${e(a.side.ask)}</small><b>${e(r.phone)}</b></span></a>`:""}
  </div>
</aside>`}function Ze({site:t,market:a,markets:n,t:o,url:r}){var s;let i=(s=t.contact)!=null?s:{};return`<header class="appbar">
  <a class="brand" href="${r(`${a.id}/`)}">
    ${t.logo?`<img src="${e(E(r,t.logo))}" alt="" width="36" height="36">`:`<span class="brand-mark" aria-hidden="true">${v("cup",20)}</span>`}
    <span>${e(t.name)}</span>
  </a>
  ${n.length>1?`<details class="market">
    <summary aria-label="${e(o.market.label)}">${v("globe",16)}<span>${e(a.id.toUpperCase())}</span></summary>
    <ul>${n.map(l=>`<li><a href="${r(`${l.id}/`)}" hreflang="${e(l.lang)}"${l.id===a.id?' aria-current="true"':""}>${e(l.country)} \xB7 ${e(l.currency)} ${e(Me(l))}</a></li>`).join("")}</ul>
  </details>`:""}
  ${i.phone?`<a class="callfab" href="tel:${z(i.phone)}" aria-label="${e(o.side.ask)} ${e(i.phone)}">${v("phone",20)}</a>`:""}
</header>`}var Ye=(t,a,n,o,r)=>`<div class="step" data-step><button type="button" data-d="-1" aria-label="\u2212 ${e(a)}">${v("minus",16)}</button><input type="number" min="${o}" max="${r}" step="1" value="${n}" inputmode="numeric" data-qty="${e(t)}" aria-label="${e(a)}"><button type="button" data-d="1" aria-label="+ ${e(a)}">${v("plus",16)}</button></div>`,Qe=(t,a)=>(a!=null?a:[]).map(n=>t.tags[n]).filter(Boolean);function Xe(t){let{site:a,t:n,L:o,url:r,sizes:i,money:s,flavors:l}=t,c=i.length?Math.min(...i.map(p=>p.price).filter(Boolean)):0,d=n.today;return`<section class="view" id="home" data-view="home" aria-labelledby="hm-title">
  <div class="card hero">
    <img src="${e(E(r,a.heroImage||"photos/hero.webp"))}" alt="" width="1200" height="900" fetchpriority="high">
    <div class="hero-copy">
      ${o(a.heroKicker)?`<p class="kicker">${e(o(a.heroKicker))}</p>`:""}
      <h1 id="hm-title">${e(o(a.tagline))}</h1>
      ${o(a.intro)?`<p>${e(o(a.intro))}</p>`:""}
      <p class="actions"><a class="btn btn--accent" href="#menu">${v("cup",18)} ${e(n.hero.order)}${c?` \xB7 ${e(n.hero.from.replace("{price}",s(c)))}`:""}</a><a class="btn btn--glass" href="#cakes">${v("gift",18)} ${e(n.hero.cakes)}</a></p>
    </div>
  </div>
  <div class="card nowopen">${ne(a,n)}</div>
  ${l.length?`<div class="block" id="case" data-case data-l='${e(JSON.stringify({count:d.count,none:d.none}))}'>
    <div class="block-head"><h2 class="h2">${v("snow",22)} ${e(d.title)}</h2><span class="muted" data-case-date></span></div>
    <p class="muted" data-case-count></p>
    <div class="chips" role="group" aria-label="${e(d.filter)}">
      <button type="button" class="chip" data-cf="all" aria-pressed="true">${e(d.all)}</button>
      <button type="button" class="chip" data-cf="vegan" aria-pressed="false">${v("leaf",14)} ${e(n.tags.vegan)}</button>
      <button type="button" class="chip" data-cf="nutfree" aria-pressed="false">${e(n.tags.nutfree)}</button>
      <button type="button" class="chip" data-cf="sorbetto" aria-pressed="false">${v("drop",14)} ${e(n.kind.sorbetto)}</button>
    </div>
    <ul class="flavors">${l.map(p=>{var b,m,g;return`<li class="flavor" data-flavor="${e(p.id)}" data-kind="${p.kind==="sorbetto"?"sorbetto":"gelato"}" data-tags="${e(((b=p.tags)!=null?b:[]).join(" "))}" data-days="${e(((m=p.days)!=null?m:[]).join(" "))}"${p.status==="out"?" data-out":""}>
      ${p.image?`<img src="${e(E(r,p.image))}" alt="" width="320" height="240" loading="lazy">`:`<span class="fl-dot" aria-hidden="true">${v(p.kind==="sorbetto"?"drop":"snow",20)}</span>`}
      <div><h3>${e(o(p.name))}</h3>${o(p.text)?`<p>${e(o(p.text))}</p>`:""}<p class="fl-tags"><span class="pill">${e(n.kind[p.kind==="sorbetto"?"sorbetto":"gelato"])}</span>${Qe(n,p.tags).map(x=>`<span class="pill pill--soft">${e(x)}</span>`).join("")}${((g=p.days)!=null?g:[]).length?`<span class="pill pill--day">${e(d.only.replace("{days}",ae(p.days,n.days)))}</span>`:""}</p></div>
    </li>`}).join("")}</ul>
    <p class="hint" data-case-none hidden>${e(d.none)}</p>
  </div>`:""}
  ${et(t)}
</section>`}function et({site:t,t:a,L:n,lang:o}){let r=Se(t,a,o,"btn btn--line"),i=Ne(t);return t.showReviews===!1||!i.length&&!r?"":`<div class="block" aria-labelledby="rev-title">
  <div class="block-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
  ${Te(i,o,"reviews",s=>`<figure class="review">
    <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(l,c)=>`<span class="${c<s.rating?"on":""}">${v("star",14)}</span>`).join("")}</p>
    <blockquote>${e(n(s.text))}</blockquote>
    <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${Pe(s,o)}</figcaption>
  </figure>`)}${r}
</div>`}function tt(t){let{t:a,L:n,url:o,sizes:r,vessels:i,toppings:s,tubs:l,money:c}=t;if(!r.length)return"";let d=a.menu;return`<section class="view" id="menu" data-view="menu" aria-labelledby="mn-title">
  <div class="view-head"><h2 id="mn-title" class="h1">${e(d.title)}</h2><p class="muted">${e(d.text)}</p></div>
  <form class="card est" data-build novalidate data-l='${e(JSON.stringify({pick:d.pick,left:d.left,full:d.full,added:d.added}))}'>
    <fieldset class="field"><legend>${e(d.size)}</legend><div class="opts">${r.map((p,b)=>`<label class="opt"><input type="radio" name="size" value="${e(p.id)}"${b===1||r.length===1?" checked":""}><span><b>${e(n(p.name))}</b><small>${e(d.scoops.replace("{n}",p.scoops))} \xB7 ${e(c(p.price))}</small></span></label>`).join("")}</div></fieldset>
    ${i.length?`<fieldset class="field"><legend>${e(d.vessel)}</legend><div class="opts">${i.map((p,b)=>`<label class="opt"><input type="radio" name="vessel" value="${e(p.id)}"${b===0?" checked":""}><span><b>${e(n(p.name))}</b>${p.price?`<small>+ ${e(c(p.price))}</small>`:""}</span></label>`).join("")}</div></fieldset>`:""}
    <fieldset class="field"><legend>${e(d.flavors)} <small data-b-left></small></legend><div class="fchips" data-b-flavors></div></fieldset>
    ${s.length?`<fieldset class="field"><legend>${e(d.toppings)}</legend>${s.map(p=>`<label class="check"><input type="checkbox" name="top" value="${e(p.id)}"> <span>${e(n(p.name))}<small>+ ${e(c(p.price))}</small></span></label>`).join("")}</fieldset>`:""}
    <div class="row2 buyrow"><label class="field"><span>${e(d.qty)}</span>${Ye("cup",d.qty,1,1,12)}</label><p class="b-price"><small>${e(d.each)}</small><b data-b-price>\u2014</b></p></div>
    <p class="form-err" data-b-err hidden>${e(d.needFlavor)}</p>
    <button class="btn btn--primary btn--lg btn--full" type="submit">${v("bag",18)} ${e(d.add)}</button>
    <p class="hint" data-b-msg role="status"></p>
  </form>
  ${l.length?`<div class="block">
    <div class="block-head"><h2 class="h2">${v("box",22)} ${e(d.tubs)}</h2></div>
    <p class="muted">${e(d.tubsText)}</p>
    <ul class="tubs">${l.map(p=>{var b,m;return`<li class="card tub" data-tub="${e(p.id)}">
      ${p.image?`<img src="${e(E(o,p.image))}" alt="" width="480" height="360" loading="lazy">`:""}
      <div class="tub-b">
        <h3>${e(n(p.name))}</h3>
        ${n(p.description)?`<p class="muted">${e(n(p.description))}</p>`:""}
        <p class="prog-price"><b>${e(c(p.price))}</b> \xB7 ${e(d.upTo.replace("{n}",(b=p.scoops)!=null?b:1))}</p>
        <div class="fchips" data-tub-flavors data-max="${e((m=p.scoops)!=null?m:1)}"></div>
        <button type="button" class="btn btn--line btn--full" data-tub-add>${v("bag",16)} ${e(d.add)}</button>
        <p class="hint" data-tub-msg role="status"></p>
      </div>
    </li>`}).join("")}</ul>
  </div>`:""}
</section>`}function at(t){var b,m;let{site:a,t:n,L:o,url:r,cakeSizes:i,money:s,conv:l}=t;if(!i.length)return"";let c=n.cakes,d=(b=a.cakes)!=null?b:{},p=l(d.message);return`<section class="view" id="cakes" data-view="cakes" aria-labelledby="ck-title">
  <div class="view-head"><h2 id="ck-title" class="h1">${e(c.title)}</h2><p class="muted">${e(c.text.replace("{n}",(m=d.lead)!=null?m:2))}</p></div>
  ${d.image?`<div class="card cake-pic"><img src="${e(E(r,d.image))}" alt="" width="1200" height="900" loading="lazy"></div>`:""}
  <form class="card est" data-cake novalidate data-l='${e(JSON.stringify({deposit:c.depositLine,added:c.added,early:c.early,closed:c.closedDay}))}'>
    <fieldset class="field"><legend>${e(c.size)}</legend><div class="opts opts--col">${i.map((g,x)=>{var y;return`<label class="opt"><input type="radio" name="cake" value="${e(g.id)}"${x===0?" checked":""}><span><b>${e(o(g.name))} <em>${e(s(g.price))}</em></b><small>${e(c.serves.replace("{n}",(y=g.serves)!=null?y:""))}</small></span></label>`}).join("")}</div></fieldset>
    <div class="row2">
      <label class="field"><span>${e(c.flavor1)}</span><select name="f1" data-ck-f1></select></label>
      <label class="field"><span>${e(c.flavor2)}</span><select name="f2" data-ck-f2></select></label>
    </div>
    <label class="check"><input type="checkbox" data-ck-msg> <span>${e(c.message)}${p?`<small>+ ${e(s(p))}</small>`:""}</span></label>
    <label class="field" data-ck-text-row hidden><span>${e(c.messageText)}</span><input name="msgtext" maxlength="40" data-ck-text placeholder="${e(c.messageHint)}"></label>
    <label class="field"><span>${e(c.date)}</span><input type="date" name="pickup" data-ck-date required></label>
    <p class="form-err" data-ck-err hidden></p>
    <dl class="sum">
      <div class="sum-total"><dt>${e(c.total)}</dt><dd data-ck-total>\u2014</dd></div>
      <div><dt data-ck-dep-l></dt><dd data-ck-dep>\u2014</dd></div>
    </dl>
    <button class="btn btn--primary btn--lg btn--full" type="submit">${v("bag",18)} ${e(c.add)}</button>
    <p class="hint" data-ck-msgout role="status"></p>
  </form>
</section>`}function nt(t){var T,C,A,L,j,D;let{site:a,market:n,t:o,L:r,channels:i,gform:s,money:l,conv:c,taxPct:d,locale:p}=t,b=(T=a.contact)!=null?T:{},m=o.order,g=o.form,x=(C=a.order)!=null?C:{},y=c(x.delivery),k=c(x.freeOver),N=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",w=o.orderText.replace(/\{\w+\}/g,"\u2026"),M=f=>i.map(($,q)=>{var S;return`<button type="submit" class="btn btn--lg btn--full ${f!=null?f:q?"btn--line":"btn--primary"}" data-channel="${e($)}" data-href="${e(ee($,b,w))}">${v($,18)} ${e($==="phone"?g.callBtn:g.send.replace("{channel}",(S=o.via[$])!=null?S:$))}</button>`}).join(""),O=encodeURIComponent((A=b.mapQuery)!=null?A:r(b.address)),B=f=>f.length===7?o.visit.everyDay:ae(f,o.days),P=((L=a.faq)!=null?L:[]).filter(f=>r(f==null?void 0:f.q));return`<section class="view" id="order" data-view="order" aria-labelledby="or-title">
  <div class="view-head"><h2 id="or-title" class="h1">${e(m.title)}</h2><p class="muted">${e(m.text)}</p></div>
  <form class="form card" data-req novalidate${N} data-text="${e(o.orderText)}" data-market="${e(`${n.id.toUpperCase()} \xB7 ${n.currency}`)}" data-l='${e(JSON.stringify({pickup:m.pickup,delivery:m.delivery,cake:m.cakeLine,remove:m.remove}))}'>
    <div class="order-fields">
      <ul class="cart-l" data-cart></ul>
      <p class="hint" data-cart-empty>${e(m.empty)} <a class="link" href="#menu">${e(m.browse)} \u2192</a></p>
      ${y||x.delivery?`<fieldset class="field"><legend>${e(m.how)}</legend><div class="opts">
        <label class="opt"><input type="radio" name="mode" value="pickup" checked><span><b>${e(m.pickup)}</b><small>${e(m.pickupText)}</small></span></label>
        <label class="opt"><input type="radio" name="mode" value="delivery"><span><b>${e(m.delivery)}</b><small>${e(l(y))}${k?` \xB7 ${e(m.freeOver.replace("{price}",l(k)))}`:""}</small></span></label>
      </div></fieldset>`:'<input type="hidden" name="mode" value="pickup">'}
      <label class="field"><span>${e(m.when)}</span><input type="date" name="date" data-o-date></label>
      <label class="field" data-addr-row hidden><span>${e(m.address)}</span><input name="address" autocomplete="street-address" maxlength="160"></label>
      <dl class="sum">
        <div><dt>${e(m.sub)}</dt><dd data-o-sub>\u2014</dd></div>
        <div data-o-fee-row hidden><dt>${e(m.fee)}</dt><dd data-o-fee></dd></div>
        ${d?`<div><dt>${e(m.tax.replace("{pct}",d.toLocaleString(p)))}</dt><dd data-o-tax>\u2014</dd></div>`:""}
        <div class="sum-total"><dt>${e(m.total)}</dt><dd data-o-total>\u2014</dd></div>
      </dl>
      <p class="form-err" data-o-err hidden>${e(m.needItems)}</p>
      <div class="row2">
        <label class="field"><span>${e(g.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
        <label class="field"><span>${e(g.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20"></label>
      </div>
      <label class="field"><span>${e(g.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
      <label class="field"><span>${e(g.note)}</span><textarea name="note" rows="3" maxlength="500" placeholder="${e(g.noteHint)}"></textarea></label>
      <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form-err" data-err hidden>${e(g.required)}</p>
      <button class="btn btn--primary btn--lg btn--full" type="submit" data-submit>${v("bag",18)} ${e(m.submit)}</button>
      <p class="hint">${e(r((j=a.priceNote)==null?void 0:j[n.id])||g.privacy)}</p>
    </div>
    <div class="done" data-done hidden tabindex="-1">
      <p class="done-title">${v(s?"check":"arrow",22)} ${e(s?g.done:g.stepTitle)}</p>
      <p>${e(s?g.doneText:g.stepText)}</p>
      <div class="buy">${M(s?"btn--line":void 0)}</div>
      ${s?"":`<button type="button" class="link back" data-edit>${e(g.edit)}</button>`}
    </div>
    <p class="form-msg" role="status" hidden></p>
  </form>
  <div class="card visit">
    <h3 class="h3">${v("clock",20)} ${e(o.visit.title)}</h3>
    ${ne(a,o)}
    ${r(b.address)?`<p class="addr">${v("pin",18)} <span>${e(r(b.address))}</span></p>`:""}
    ${((D=a.hours)!=null?D:[]).length?`<table class="hours"><tbody>${a.hours.map(f=>`<tr><th scope="row">${e(B(f.days))}</th><td>${e(f.open)} \u2013 ${e(f.close)}</td></tr>`).join("")}</tbody></table>`:""}
    <div class="map"><iframe title="${e(o.visit.title)}" src="https://www.google.com/maps?q=${O}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    <div class="actions">${i.map(f=>{var $;return`<a class="btn btn--line" href="${e(ee(f,b))}" ${we(f)}>${v(f,18)} ${e(($=o.via[f])!=null?$:f)}</a>`}).join("")}</div>
  </div>
  ${P.length?`<div class="block faq"><h2 class="h2">${e(o.faq.title)}</h2>${P.map((f,$)=>`<details${$===0?" open":""}><summary>${e(r(f.q))}</summary><p>${e(r(f.a))}</p></details>`).join("")}</div>`:""}
</section>`}function ot({site:t,t:a,L:n,market:o}){var s,l;let r=(s=t.contact)!=null?s:{},i=Object.entries((l=t.social)!=null?l:{}).filter(([,c])=>c);return`<footer class="footer">
  <p class="foot-name">${e(t.name)}</p>
  ${n(t.disclaimer)?`<p class="disclaimer">${e(n(t.disclaimer))}</p>`:""}
  <p>${r.phone?`${e(a.footer.hotline)}: <a href="tel:${z(r.phone)}">${e(r.phone)}</a>`:""}${r.email?` \xB7 <a href="mailto:${e(r.email)}">${e(r.email)}</a>`:""}</p>
  ${i.length?`<p class="social">${i.map(([c,d])=>`<a href="${e(d)}" target="_blank" rel="noopener">${e(c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a>`).join(" \xB7 ")}</p>`:""}
  <div class="foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${Ce(t,a,o.lang)}</div>
</footer>`}function rt({site:t,market:a,L:n,abs:o,sizes:r,tubs:i}){var l,c;let s=(l=t.contact)!=null?l:{};return{"@context":"https://schema.org","@type":"IceCreamShop",name:t.name,url:o(`${a.id}/`),description:n(t.intro),image:o(Z(t.heroImage||"photos/hero.webp")),telephone:s.phone,email:s.email,servesCuisine:"Gelato",address:{"@type":"PostalAddress",streetAddress:n(s.address)},openingHoursSpecification:xe((c=t.hours)!=null?c:[]),makesOffer:[...r,...i].map(d=>({"@type":"Offer",name:n(d.name),price:d.price,priceCurrency:a.currency}))}}var st=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{Mt as cakeQuote,kt as cartTotal,$t as cupPrice,xt as earliestPickup,yt as flavorsOn,wt as renderSite};
