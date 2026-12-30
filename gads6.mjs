const V='v21';const cid=(process.env.GOOGLE_ADS_CUSTOMER_ID||'').replace(/-/g,'');
async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});return (await r.json()).access_token;}
async function q(at,query){const h={Authorization:`Bearer ${at}`,'developer-token':process.env.GOOGLE_ADS_DEVELOPER_TOKEN,'Content-Type':'application/json'};const rows=[];let pt;do{const r=await fetch(`https://googleads.googleapis.com/${V}/customers/${cid}/googleAds:search`,{method:'POST',headers:h,body:JSON.stringify({query,...(pt?{pageToken:pt}:{})})});if(!r.ok)throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0,500)}`);const j=await r.json();rows.push(...(j.results||[]));pt=j.nextPageToken;}while(pt);return rows;}
const at=await token();const out={};
const qs={
 signal_detail: `SELECT campaign.name, asset_group.name, asset_group_signal.asset_group, asset_group_signal.audience, asset_group_signal.search_theme FROM asset_group_signal`,
 asset_group_full: `SELECT campaign.name, asset_group.name, asset_group.status, asset_group.resource_name FROM asset_group`,
 assets_headlines: `SELECT campaign.name, asset_group.name, asset_group_asset.field_type, asset_group_asset.performance_label, ad_group_ad_asset_view.performance_label FROM asset_group_asset WHERE asset_group_asset.field_type = 'HEADLINE'`,
};
for(const [k,query] of Object.entries(qs)){try{out[k]=await q(at,query);console.error(`ok ${k}: ${out[k].length}`);}catch(e){out[k]={erro:e.message};console.error(`ERRO ${k}: ${e.message.slice(0,400)}`);}}
console.log(JSON.stringify(out));
