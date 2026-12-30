async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});const j=await r.json();console.error('token scope check:',JSON.stringify(j).slice(0,200));return j.access_token;}
const at=await token();
const prop=process.env.GA4_PROPERTY_ID;
const r=await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${prop}:runReport`,{method:'POST',headers:{Authorization:`Bearer ${at}`,'Content-Type':'application/json'},body:JSON.stringify({dateRanges:[{startDate:'2026-01-01',endDate:'2026-07-28'}],dimensions:[{name:'sessionDefaultChannelGroup'}],metrics:[{name:'sessions'},{name:'conversions'}]})});
console.log('status',r.status);
console.log(await r.text());
