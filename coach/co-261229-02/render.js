var de={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>de[a]);function j(t,a,n="vi"){var o,r,i;return t==null?"":typeof t!="object"?String(t):(i=(r=(o=t[a])!=null?o:t[n])!=null?r:Object.values(t)[0])!=null?i:""}var he={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},q=t=>{var a;return(a=he[t])!=null?a:"en-US"};function ue(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function L(t,a){var o,r;if(a.default)return t.basePrice;let n=(r=(o=t.prices)==null?void 0:o[a.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ue(t.basePrice*a.rate,a.rounding)}var me=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function Y(t,a){let n={style:"currency",currency:a.currency};return me.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(q(a.lang),n).format(t)}function Q(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var T=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,S=(t,a)=>{let n=T(a);return n==null?a:t(n)},w=(t="")=>String(t).replace(/\D/g,"");function R(t,a,n=""){switch(t){case"phone":return`tel:${w(a.phone)}`;case"zalo":return`https://zalo.me/${w(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${w(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var E=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,ge=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function X(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,i]of a.searchParams){if(!/^entry\.\d+$/.test(r))continue;let s=i.trim().replace(/^\{|\}$/g,"").toLowerCase();ge.includes(s)&&(o[s]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var fe={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},f=(t,a=20,n="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=fe[t])!=null?o:""}</svg>`};function te(t){var n,o;return(o=(n=new Intl.NumberFormat(q(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:t.currency}var ae=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ne=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var ee={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ve=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,be=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ve.test(n.hostname)?n.href:""}catch{return""}},oe=(t,a,n,o="btn btn--line")=>{var s;let r=be(t);if(!r)return"";let i=typeof a.reviews=="object"&&((s=a.reviews)==null?void 0:s.google)||ee[n]||ee.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${f("star",16)} ${e(i)}</a></p>`},C={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},ie=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function se(t,a){var i,s,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((i=t==null?void 0:t.date)!=null?i:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((s=n[3])!=null?s:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=re[a])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function ye(t,a){var s,c;let n=t.filter(l=>l.rating>=1&&l.rating<=5);if(n.length<2)return"";let o=n.reduce((l,p)=>l+Number(p.rating),0)/n.length,r=(s=C[a])!=null?s:C.en,i=new Intl.NumberFormat((c=re[a])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${f("star",18)}</span><strong>${i}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function le(t,a,n,o){var s;if(!t.length)return"";let r=(s=C[a])!=null?s:C.en,i=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?r.prev:r.next)}">${f("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${ye(t,a)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(o).join("")}</div>
      <div class="rv-nav" hidden>${i("prev")}${i("next")}</div>
    </div>${$e}`}var $e=`<style>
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
upd()}})()<\/script>`;var ce=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function pe({site:t,markets:a,url:n,abs:o}){var s;let r=(s=a.find(c=>c.default))!=null?s:a[0],i=a.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${a.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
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
<body><p>${a.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var xe="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Be+Vietnam+Pro:wght@400;600&display=swap",D=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean);function ke(t,a){let n=Math.round(Number(t==null?void 0:t.price)||0),o=Math.max(0,Math.round(Number(a.attendees)||0)),r=t!=null&&t.seats?Math.round(o*(Number(a.materials)||0)):0,i=t!=null&&t.virtual?0:Math.round(Number(a.zoneFee)||0),s=Math.round(n*(Number(a.nonprofit)||0)/100),c=n+r+i-s;return{base:n,materials:r,travel:i,discount:s,total:c,deposit:Math.round(c*(Number(a.deposit)||0)/100),over:!!(t!=null&&t.max&&o>t.max)}}function Ze(t,a,n){var s,c,l;let o=p=>Date.UTC(+p.slice(0,4),+p.slice(5,7)-1,+p.slice(8,10))/864e5,r=o(t),i=o(a);if(r<i)return"past";if(r-i<(Number(n.lead)||0))return"soon";if(((s=n.booked)!=null?s:[]).includes(t))return"booked";if(((c=n.held)!=null?c:[]).includes(t))return"held";for(let p=1;p<=(Number(n.travelDays)||0);p++){let y=new Date((r-p)*864e5).toISOString().slice(0,10);if(((l=n.booked)!=null?l:[]).includes(y))return"travel"}return"open"}function Ye({site:t,catalog:a,i18n:n,template:o,basePath:r="/",siteUrl:i=t.domain}){let s=Q(r),c=u=>new URL(s(u),i).href,l=a.markets,p=X(t.orderForm),y=p&&!p.error?p:null,k=l.map(u=>{var V,B,A,O,F,G,H,I,U,W,_,K,J;let b=u.lang,v=(B=(V=n[b])!=null?V:n.en)!=null?B:n.vi,h=(O=(A=t.branches)==null?void 0:A[u.id])!=null?O:{},x={...t,contact:{...(F=t.contact)!=null?F:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(d=>h[d]).map(d=>[d,h[d]]))},timezone:(G=h.timezone)!=null?G:t.timezone,heroKicker:(H=h.kicker)!=null?H:t.heroKicker,fees:{...(I=t.fees)!=null?I:{},...(U=h.fees)!=null?U:{}}},$=d=>j(d,b,"en"),g=d=>Y(d,u),M=d=>{var Z;return d&&Number(d.basePrice)>0&&(Z=L(d,u))!=null?Z:0},z=((W=a.products)!=null?W:[]).map(d=>({...d,price:L(d,u)})).filter(d=>d.price!=null&&$(d.name)),N=((_=x.fees.zones)!=null?_:[]).filter(d=>$(d.name)).map(d=>({id:d.id,n:$(d.name),fee:M(d.fee),travelDays:Number(d.travelDays)||0})),P=(J=(K=x.orderChannels)==null?void 0:K[u.id])!=null?J:["email"],m={site:x,catalog:a,market:u,markets:l,lang:b,t:v,L:$,url:s,abs:c,money:g,formats:z,zones:N,materials:M(x.fees.materials),channels:P,gform:y,template:o};return{path:`${u.id}/index.html`,html:Me(m)}});return k.push({path:"index.html",html:pe({site:t,markets:l,url:s,abs:c})}),k}function Me(t){var h,x,$,g,M,z,N,P;let{site:a,market:n,markets:o,lang:r,t:i,L:s,url:c,abs:l}=t,p=`${a.name} \xB7 ${s(a.role)}`,y=(h=a.theme)!=null?h:{},k=["primary","ink","bg","surface","soft","accent"].filter(m=>y[m]).map(m=>`--${m}:${y[m]}`).join(";"),u=(x=o.find(m=>m.default))!=null?x:o[0],b=o.map(m=>({id:m.id,lang:m.lang,country:m.country,currency:m.currency,href:c(`${m.id}/`)})),v=($=a.contact)!=null?$:{};return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(p)}</title>
<meta name="description" content="${e(s(a.intro))}">
<link rel="canonical" href="${l(`${n.id}/`)}">
${o.map(m=>`<link rel="alternate" hreflang="${e(m.lang)}-${e(m.country)}" href="${l(`${m.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${u.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(p)}">
<meta property="og:description" content="${e(s(a.intro))}">
<meta property="og:url" content="${l(`${n.id}/`)}">
${a.heroImage?`<meta property="og:image" content="${e(l(T(a.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((g=y.primary)!=null?g:"#17153B")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${xe}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${k}}</style>
${E(Ee(t))}${((M=a.faq)!=null?M:[]).length?E(Ve(t)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(b))}' data-copied="${e(i.copied)}" data-wa="${e(w((z=v.whatsapp)!=null?z:""))}" data-email="${e((N=v.email)!=null?N:"")}" data-currency="${e(n.currency)}" data-lang="${e(r)}" data-tz="${e((P=a.timezone)!=null?P:"America/Chicago")}">
<a class="skip" href="#main">${e(i.skip)}</a>
${ne(i)}
<div class="split">
${we(t)}
<main id="main" class="main">
${[De,Se,ze,Ne,Pe,Te,Ce,je,qe,Le].map(m=>m(t)).join(`
`)}
${Re(t)}
</main>
</div>
<nav class="dock" aria-label="${e(i.nav.contact)}">
  <a href="#dates">${f("calendar",20)}<span>${e(i.nav.dates)}</span></a>
  <a class="primary" href="#book">${f("email",20)}<span>${e(i.nav.book)}</span></a>
</nav>
</body>
</html>
`}function we({site:t,market:a,markets:n,t:o,L:r,url:i}){let s=[["#talks",o.nav.talks],["#formats",o.nav.formats],["#fee",o.nav.fee],["#dates",o.nav.dates],["#about",o.nav.about],["#book",o.nav.contact]];return`<aside class="side"${t.heroImage?` style="--hero:url('${e(S(i,t.heroImage))}')"`:""}>
  <div class="side-top">
    <a class="brand" href="${i(`${a.id}/`)}">${t.logo?`<img src="${e(S(i,t.logo))}" alt="" width="36" height="36">`:'<span class="mark" aria-hidden="true"></span>'}<span>${e(t.name)}</span></a>
    ${n.length>1?`<details class="market">
      <summary aria-label="${e(o.market.label)}">${f("globe",15)}<span>${e(a.id.toUpperCase())} \xB7 ${e(te(a))}</span></summary>
      <ul>${n.map(c=>`<li><a href="${i(`${c.id}/`)}" hreflang="${e(c.lang)}"${c.id===a.id?' aria-current="true"':""}>${e(c.country)} \xB7 ${e(c.currency)}</a></li>`).join("")}</ul>
    </details>`:""}
  </div>
  <div class="side-mid">
    ${r(t.heroKicker)?`<p class="eyebrow">${e(r(t.heroKicker))}</p>`:""}
    <p class="side-name">${e(t.name)}</p>
    <p class="side-role">${e(r(t.role))}</p>
  </div>
  <nav class="side-nav" aria-label="Menu">${s.map(([c,l],p)=>`<a href="${c}"><span>${String(p+1).padStart(2,"0")}</span>${e(l)}</a>`).join("")}</nav>
  <div class="side-cta"><a class="btn btn--accent" href="#book">${f("email",18)} ${e(o.nav.book)}</a><a class="btn btn--ghost" href="#dates">${f("calendar",18)} ${e(o.hero.dates)}</a></div>
</aside>`}function De({site:t,t:a,L:n}){var r;let o=((r=t.stats)!=null?r:[]).filter(i=>n(i==null?void 0:i.value)).slice(0,4);return`<section class="section intro">
  <h1 class="h1">${e(n(t.tagline))}</h1>
  ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
  <div class="actions"><a class="btn btn--ink" href="#fee">${f("layers",18)} ${e(a.hero.fee)}</a><a class="btn btn--line" href="#talks">${e(a.hero.talks)} \u2192</a></div>
  ${o.length?`<dl class="stats">${o.map(i=>`<div><dd>${e(n(i.value))}</dd><dt>${e(n(i.label))}</dt></div>`).join("")}</dl>`:""}
</section>`}function Se({site:t,t:a,L:n}){var i;let o=((i=t.talks)!=null?i:[]).filter(s=>n(s==null?void 0:s.title));if(!o.length)return"";let r=a.talks;return`<section class="section" id="talks" aria-labelledby="tk-title">
  <p class="eyebrow">${e(r.kicker)}</p><h2 id="tk-title" class="h2">${e(r.title)}</h2><p class="lead">${e(r.text)}</p>
  <ol class="talks">${o.map((s,c)=>`<li>
    <span class="num">${String(c+1).padStart(2,"0")}</span>
    <div><h3 class="h3">${e(n(s.title))}</h3><p>${e(n(s.text))}</p>
    ${D(n(s.outcomes)).length?`<p class="small out-h">${e(r.outcomes)}</p><ul class="outs">${D(n(s.outcomes)).map(l=>`<li>${f("check",16)} ${e(l)}</li>`).join("")}</ul>`:""}</div>
  </li>`).join("")}</ol>
</section>`}function ze({t,L:a,url:n,money:o,formats:r}){if(!r.length)return"";let i=t.formats;return`<section class="section section--soft" id="formats" aria-labelledby="fm-title">
  <p class="eyebrow">${e(i.kicker)}</p><h2 id="fm-title" class="h2">${e(i.title)}</h2><p class="lead">${e(i.text)}</p>
  <div class="fmts">${r.map(s=>{var c;return`<article class="fmt">
    ${s.image?`<img src="${e(S(n,s.image))}" alt="" width="600" height="400" loading="lazy">`:`<div class="fmt-ph" aria-hidden="true">${f(s.virtual?"globe":"star",28)}</div>`}
    <div class="fmt-b">
      <h3 class="h3">${e(a(s.name))}${a(s.badge)?` <span class="tag">${e(a(s.badge))}</span>`:""}</h3>
      <p class="small muted">${e((c=a(s.duration))!=null?c:"")}${s.virtual?` \xB7 ${e(i.virtual)}`:""}${s.max?` \xB7 ${e(i.upTo.replace("{n}",s.max))}`:""}</p>
      ${D(a(s.includes)).length?`<ul class="inc">${D(a(s.includes)).map(l=>`<li>${e(l)}</li>`).join("")}</ul>`:""}
      <p class="price"><small>${e(i.fromP)}</small> ${e(o(s.price))}</p>
      <a class="link" href="#fee" data-pick-format="${e(s.id)}">${e(i.pick)} \u2192</a>
    </div>
  </article>`}).join("")}</div>
</section>`}function Ne(t){var h,x,$;let{site:a,t:n,L:o,money:r,formats:i,zones:s,materials:c}=t;if(!i.length)return"";let l=n.fee,p=(h=a.fees)!=null?h:{},y=i[0],k=(x=s[0])!=null?x:{fee:0},u=150,b=ke(y,{zoneFee:k.fee,attendees:u,materials:c,nonprofit:0,deposit:p.deposit}),v={formats:i.map(g=>({id:g.id,price:g.price,seats:!!g.seats,virtual:!!g.virtual,max:Number(g.max)||0})),zones:s,materials:c,nonprofit:Number(p.nonprofit)||0,deposit:Number(p.deposit)||0};return`<section class="section" id="fee" aria-labelledby="fe-title">
  <p class="eyebrow">${e(l.kicker)}</p><h2 id="fe-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p>
  <form class="calc" data-fee data-d='${e(JSON.stringify(v))}' data-l='${e(JSON.stringify({over:l.over}))}' novalidate onsubmit="return false">
    <div class="calc-in">
      <fieldset><legend>${e(l.format)}</legend><div class="opts">${i.map((g,M)=>`<label class="opt"><input type="radio" name="format" value="${e(g.id)}"${M===0?" checked":""}><span><b>${e(o(g.name))}</b><small>${e(r(g.price))}</small></span></label>`).join("")}</div></fieldset>
      <label class="fld"><span>${e(l.audience)}</span><input type="number" name="attendees" min="1" max="5000" step="1" value="${u}" inputmode="numeric"><small class="muted">${e(l.audienceHint.replace("{price}",r(c)))}</small></label>
      ${s.length?`<label class="fld" data-zone-wrap><span>${e(l.zone)}</span><select name="zone">${s.map(g=>`<option value="${e(g.id)}">${e(g.n)}${g.fee?` \xB7 ${e(r(g.fee))}`:""}</option>`).join("")}</select></label>`:""}
      ${p.nonprofit?`<label class="check"><input type="checkbox" name="nonprofit"><span>${e(l.nonprofit.replace("{n}",p.nonprofit))}</span></label>`:""}
    </div>
    <div class="bill" aria-live="polite">
      <dl>
        <div><dt>${e(l.base)}</dt><dd data-q-base>${e(r(b.base))}</dd></div>
        <div><dt>${e(l.materials)}</dt><dd data-q-mat>${e(r(b.materials))}</dd></div>
        <div><dt>${e(l.travel)}</dt><dd data-q-travel>${e(r(b.travel))}</dd></div>
        <div><dt>${e(l.discount)}</dt><dd data-q-disc>${e(b.discount?`\u2212${r(b.discount)}`:r(0))}</dd></div>
        <div class="big"><dt>${e(l.total)}</dt><dd data-q-total>${e(r(b.total))}</dd></div>
        <div><dt>${e(l.deposit.replace("{n}",($=p.deposit)!=null?$:0))}</dt><dd data-q-dep>${e(r(b.deposit))}</dd></div>
      </dl>
      <p class="warn" data-q-over hidden></p>
      <p class="small">${e(o(p.note)||l.note)}</p>
      <a class="btn btn--accent btn--full" href="#dates" data-use-fee>${e(l.use)}</a>
    </div>
  </form>
</section>`}function Pe({site:t,t:a,zones:n}){var c,l,p,y,k;let o=a.cal,r=(c=t.fees)!=null?c:{},i={booked:(l=t.booked)!=null?l:[],held:(p=t.held)!=null?p:[],lead:Number(r.lead)||0,zones:n.map(u=>({id:u.id,travelDays:u.travelDays}))},s={open:o.open,booked:o.booked,held:o.held,soon:o.soon.replace("{n}",(y=r.lead)!=null?y:0),travel:o.travel,past:o.past,pick:o.pick};return`<section class="section section--ink" id="dates" aria-labelledby="ca-title">
  <p class="eyebrow">${e(o.kicker)}</p><h2 id="ca-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text.replace("{n}",(k=r.lead)!=null?k:0))}</p>
  <div class="cal" data-cal data-d='${e(JSON.stringify(i))}' data-l='${e(JSON.stringify(s))}'>
    <div class="cal-bar"><button type="button" class="nav-btn" data-cal-prev aria-label="${e(o.prev)}">\u2190</button><b data-cal-title></b><button type="button" class="nav-btn" data-cal-next aria-label="${e(o.next)}">\u2192</button></div>
    <div class="cal-grid" data-cal-grid role="grid"></div>
    <ul class="legend"><li><i class="sw sw--open"></i>${e(o.legendOpen)}</li><li><i class="sw sw--held"></i>${e(o.legendHeld)}</li><li><i class="sw sw--booked"></i>${e(o.legendBooked)}</li></ul>
    <p class="cal-msg" data-cal-msg aria-live="polite">${e(o.pick)}</p>
    <a class="btn btn--accent" href="#book" data-use-date hidden>${e(o.use)}</a>
    <noscript><p>${e(o.noJs)}</p></noscript>
  </div>
</section>`}function Te({site:t,t:a,L:n}){let o=D(n(t.audiences));return o.length?`<section class="section section--tight" aria-labelledby="au-title">
  <h2 id="au-title" class="h3">${e(a.aud.title)}</h2>
  <ul class="aud">${o.map(r=>`<li>${e(r)}</li>`).join("")}</ul>
</section>`:""}function Ce({site:t,t:a,L:n,url:o}){let r=D(n(t.bio));return r.length?`<section class="section" id="about" aria-labelledby="ab-title">
  <p class="eyebrow">${e(a.about.kicker)}</p><h2 id="ab-title" class="h2">${e(a.about.title)}</h2>
  <div class="bio">${t.venueImage?`<img src="${e(S(o,t.venueImage))}" alt="" width="800" height="600" loading="lazy">`:""}<div>${r.map(i=>`<p>${e(i)}</p>`).join("")}</div></div>
</section>`:""}function je({site:t,t:a,L:n,lang:o}){let r=oe(t,a,o,"btn btn--line"),i=ie(t);return t.showReviews===!1||!i.length&&!r?"":`<section class="section section--soft" aria-labelledby="rev-title">
  <h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2>
  ${le(i,o,"reviews",s=>`<figure class="review">
    <p class="stars" aria-label="${e(s.rating)}/5">${Array.from({length:5},(c,l)=>`<span class="${l<s.rating?"on":""}">${f("star",15)}</span>`).join("")}</p>
    <blockquote>${e(n(s.text))}</blockquote>
    <figcaption>${e(s.name)}${n(s.bought)?`<small>${e(n(s.bought))}</small>`:""}${se(s,o)}</figcaption>
  </figure>`)}${r}
</section>`}function qe({site:t,t:a,L:n}){var r;let o=((r=t.faq)!=null?r:[]).filter(i=>n(i==null?void 0:i.q));return o.length?`<section class="section" aria-labelledby="faq-title">
  <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
  <div class="faq">${o.map((i,s)=>`<details${s===0?" open":""}><summary>${e(n(i.q))}</summary><p>${e(n(i.a))}</p></details>`).join("")}</div>
</section>`:""}function Le(t){var b;let{site:a,t:n,L:o,channels:r,gform:i,market:s,formats:c}=t,l=n.book,p=(b=a.contact)!=null?b:{},y=n.orderText.replace(/\{\w+\}/g,"\u2026"),k=i?` data-gform="${e(i.action)}" data-gmap='${e(JSON.stringify(i.fields))}'`:"",u=v=>r.map((h,x)=>{var $;return`<button type="submit" class="btn ${v!=null?v:x?"btn--line":"btn--ink"}" data-channel="${e(h)}" data-href="${e(R(h,p,y))}">${f(h,18)} ${e(h==="phone"?l.call:l.send.replace("{channel}",($=n.via[h])!=null?$:h))}</button>`}).join("");return`<section class="section" id="book" aria-labelledby="br-title">
  <div class="book">
    <form class="book-form" data-book${k} data-text="${e(n.orderText)}" data-market="${e(`${s.id.toUpperCase()} \xB7 ${s.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="eyebrow">${e(l.kicker)}</p>
        <h2 id="br-title" class="h2">${e(l.title)}</h2>
        <p class="lead">${e(l.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(l.plan)}</span><b data-cfg-text></b></p>
        <div class="fields">
          <label><span>${e(l.format)}</span><select name="format" data-format>${c.map(v=>`<option value="${e(v.id)}">${e(o(v.name))}</option>`).join("")}</select></label>
          <label><span>${e(l.date)}</span><input name="date" type="date" data-date></label>
          <label class="wide"><span>${e(l.org)}</span><input name="org" maxlength="120" placeholder="${e(l.orgHint)}"></label>
          <label><span>${e(l.venue)}</span><input name="venue" maxlength="120" placeholder="${e(l.venueHint)}"></label>
          <label><span>${e(l.audience)}</span><input name="audience" type="number" min="1" max="20000" inputmode="numeric" data-aud></label>
          <label><span>${e(l.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(l.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
          <label class="wide"><span>${e(l.phone)}</span><input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>
          <label class="wide"><span>${e(l.note)}</span><textarea name="note" rows="3" maxlength="1200" placeholder="${e(l.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(l.required)}</p>
        <button type="submit" class="btn btn--ink btn--full" data-order-submit>${f("email",18)} ${e(l.submit)}</button>
        <noscript><p>${r.map(v=>{var h;return`<a href="${e(R(v,p,y))}" ${ae(v)}>${e((h=n.via[v])!=null?h:v)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${i?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${f(i?"check":"arrow",22)} ${e(i?l.done:l.stepTitle)}</p>
        <p>${e(i?l.doneText:l.stepText)}</p>
        <div class="buy">${u(i?"btn--line":void 0)}</div>
        ${i?"":`<button type="button" class="link back" data-edit>${e(l.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="office">
      <h3 class="h3">${e(n.office.title)}</h3>
      <p class="muted">${e(o(a.reply)||n.office.reply)}</p>
      ${p.email?`<p>${f("email",18)} <a href="mailto:${e(p.email)}">${e(p.email)}</a></p>`:""}
      ${p.phone?`<p>${f("phone",18)} <a href="tel:${w(p.phone)}">${e(p.phone)}</a></p>`:""}
      ${o(p.address)?`<p>${f("pin",18)} ${e(o(p.address))}</p>`:""}
    </aside>
  </div>
</section>`}function Re({site:t,t:a,L:n,market:o}){var s,c;let r=(s=t.contact)!=null?s:{},i=Object.entries((c=t.social)!=null?c:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.role))}</p></div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${r.phone?`<li><a href="tel:${w(r.phone)}">${e(r.phone)}</a></li>`:""}</ul></div>
    ${i.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${i.map(([l,p])=>`<li><a href="${e(p)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l==="linkedin"?"LinkedIn":l[0].toUpperCase()+l.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ce(t,a,o.lang)}</div>
</footer>`}function Ee({site:t,market:a,L:n,abs:o,formats:r}){var s;let i=(s=t.contact)!=null?s:{};return{"@context":"https://schema.org","@type":"ProfessionalService",name:t.name,url:o(`${a.id}/`),...t.heroImage?{image:o(T(t.heroImage))}:{},description:n(t.intro),email:i.email,telephone:i.phone,makesOffer:r.map(c=>({"@type":"Offer",name:n(c.name),price:c.price,priceCurrency:a.currency}))}}var Ve=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{Ze as dateStatus,ke as feeQuote,Ye as renderSite};
