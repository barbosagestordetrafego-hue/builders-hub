const V='v21';const cid=(process.env.GOOGLE_ADS_CUSTOMER_ID||'').replace(/-/g,'');
async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});return (await r.json()).access_token;}
async function q(at,query){const h={Authorization:`Bearer ${at}`,'developer-token':process.env.GOOGLE_ADS_DEVELOPER_TOKEN,'Content-Type':'application/json'};const rows=[];let pt;do{const r=await fetch(`https://googleads.googleapis.com/${V}/customers/${cid}/googleAds:search`,{method:'POST',headers:h,body:JSON.stringify({query,...(pt?{pageToken:pt}:{})})});if(!r.ok)throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0,300)}`);const j=await r.json();rows.push(...(j.results||[]));pt=j.nextPageToken;}while(pt);return rows;}
const at=await token();const out={};
const qs={
 is_jul:`SELECT campaign.name, campaign.bidding_strategy_type, campaign.status, metrics.search_impression_share, metrics.search_budget_lost_impression_share, metrics.search_rank_lost_impression_share, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date BETWEEN '2026-07-01' AND '2026-07-28' AND campaign.status = 'ENABLED'`,
 budget:`SELECT campaign.name, campaign_budget.amount_micros, campaign.status FROM campaign WHERE campaign.status = 'ENABLED'`,
 kw_jul:`SELECT campaign.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, ad_group_criterion.status, metrics.cost_micros, metrics.clicks, metrics.conversions, metrics.impressions FROM keyword_view WHERE segments.date BETWEEN '2026-06-01' AND '2026-07-28' AND metrics.impressions > 0`,
};
for(const [k,query] of Object.entries(qs)){try{out[k]=await q(at,query);console.error(`ok ${k}: ${out[k].length}`);}catch(e){out[k]={erro:e.message};console.error(`ERRO ${k}: ${e.message}`);}}
console.log(JSON.stringify(out));
