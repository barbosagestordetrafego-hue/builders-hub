const V='v21';const cid=(process.env.GOOGLE_ADS_CUSTOMER_ID||'').replace(/-/g,'');
async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});return (await r.json()).access_token;}
async function q(at,query){const h={Authorization:`Bearer ${at}`,'developer-token':process.env.GOOGLE_ADS_DEVELOPER_TOKEN,'Content-Type':'application/json'};const r=await fetch(`https://googleads.googleapis.com/${V}/customers/${cid}/googleAds:search`,{method:'POST',headers:h,body:JSON.stringify({query})});return (await r.json()).results||[];}
const at=await token();
const rows = await q(at, `SELECT conversion_action.id, conversion_action.name, conversion_action.category, conversion_action.status, conversion_action.primary_for_goal FROM conversion_action WHERE conversion_action.id IN (6867855497, 7030669848)`);
console.log(JSON.stringify(rows,null,1));
