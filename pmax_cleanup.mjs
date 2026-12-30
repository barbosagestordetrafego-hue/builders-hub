const V='v21';const cid=(process.env.GOOGLE_ADS_CUSTOMER_ID||'').replace(/-/g,'');
async function token(){const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:process.env.GOOGLE_ADS_OAUTH_CLIENT_ID,client_secret:process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET,refresh_token:process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN,grant_type:'refresh_token'})});return (await r.json()).access_token;}
async function mutate(at, service, operations, validateOnly){
  const h={Authorization:`Bearer ${at}`,'developer-token':process.env.GOOGLE_ADS_DEVELOPER_TOKEN,'Content-Type':'application/json'};
  const url=`https://googleads.googleapis.com/${V}/customers/${cid}/${service}:mutate`;
  const r=await fetch(url,{method:'POST',headers:h,body:JSON.stringify({operations, validateOnly: !!validateOnly})});
  const j=await r.json();
  return {status:r.status, body:j};
}
const at=await token();

// 1) Remover os 2 asset groups fora do produto (Timesheet / Timesheet-Concorrentes)
const removeGroups = [
  { remove: 'customers/2192656068/assetGroups/6666910044' }, // Timesheet
  { remove: 'customers/2192656068/assetGroups/6671402835' }, // Timehsheet - Concorrentes
];

// 2) Remover os 5 headlines genéricos/fora do ICP
const removeAssets = [
  { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036349~HEADLINE' }, // Software de Gestão Imobiliária (CRM Construção)
  { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036355~HEADLINE' }, // MultidadosTI: CRM Imobiliário (CRM Construção)
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~89645026006~HEADLINE' },  // Atendimento ao Cliente (Grupo de recursos 1)
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~323469871611~HEADLINE' }, // Suporte ao Cliente (Grupo de recursos 1)
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~357009100601~HEADLINE' }, // Finanças e Seguros (Grupo de recursos 1)
];

console.error('--- VALIDATE ONLY: remover asset groups ---');
let res = await mutate(at, 'assetGroups', removeGroups, true);
console.error(res.status, JSON.stringify(res.body).slice(0, 1500));

console.error('--- VALIDATE ONLY: remover headlines ---');
res = await mutate(at, 'assetGroupAssets', removeAssets, true);
console.error(res.status, JSON.stringify(res.body).slice(0, 1500));

console.error('--- EXECUTANDO DE VERDADE: asset groups ---');
res = await mutate(at, 'assetGroups', removeGroups, false);
console.error(res.status, JSON.stringify(res.body, null, 1));

console.error('--- EXECUTANDO DE VERDADE: headlines ---');
res = await mutate(at, 'assetGroupAssets', removeAssets, false);
console.error(res.status, JSON.stringify(res.body, null, 1));
