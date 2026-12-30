const V='v21';const cid=(process.env.GOOGLE_ADS_CUSTOMER_ID||'').replace(/-/g,'');
async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});return (await r.json()).access_token;}
async function mutate(at, operations, validateOnly){
  const h={Authorization:`Bearer ${at}`,'developer-token':process.env.GOOGLE_ADS_DEVELOPER_TOKEN,'Content-Type':'application/json'};
  const url=`https://googleads.googleapis.com/${V}/customers/${cid}/conversionActions:mutate`;
  const r=await fetch(url,{method:'POST',headers:h,body:JSON.stringify({operations, validateOnly: !!validateOnly})});
  const j=await r.json();
  return {status:r.status, body:j};
}
const at=await token();

// 1) Promover generate_lead a meta principal + corrigir categoria + garantir contagem
const opGenerateLead = {
  update: {
    resourceName: 'customers/2192656068/conversionActions/6867855497',
    primaryForGoal: true,
    includeInConversionsMetric: true,
    category: 'SUBMIT_LEAD_FORM',
    status: 'ENABLED',
  },
  updateMask: 'primaryForGoal,includeInConversionsMetric,category,status',
};

// 2) Despromover whatsapp_conversion (deixa de ser meta principal, continua contando como secundária)
const opWhatsapp = {
  update: {
    resourceName: 'customers/2192656068/conversionActions/7030669848',
    primaryForGoal: false,
  },
  updateMask: 'primaryForGoal',
};

console.error('--- VALIDATE ONLY: generate_lead ---');
let res = await mutate(at, [opGenerateLead], true);
console.error(res.status, JSON.stringify(res.body).slice(0,1500));

console.error('--- VALIDATE ONLY: whatsapp_conversion ---');
res = await mutate(at, [opWhatsapp], true);
console.error(res.status, JSON.stringify(res.body).slice(0,1500));

console.error('--- VALIDATE ONLY (retry sem include_in_conversions_metric): generate_lead ---');
const opGenerateLead2 = {
  update: {
    resourceName: 'customers/2192656068/conversionActions/6867855497',
    primaryForGoal: true,
    category: 'SUBMIT_LEAD_FORM',
    status: 'ENABLED',
  },
  updateMask: 'primaryForGoal,category,status',
};
let res2 = await mutate(at, [opGenerateLead2], true);
console.error(res2.status, JSON.stringify(res2.body).slice(0,1500));
