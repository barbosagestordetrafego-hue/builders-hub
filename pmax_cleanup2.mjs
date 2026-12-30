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

// 1) Grupo de recursos 1: remover os 3 headlines genéricos (sobra 14, longe do mínimo)
const removeGenericos = [
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~89645026006~HEADLINE' },  // Atendimento ao Cliente
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~323469871611~HEADLINE' }, // Suporte ao Cliente
  { remove: 'customers/2192656068/assetGroupAssets/6709347645~357009100601~HEADLINE' }, // Finanças e Seguros
];

console.error('--- Grupo de recursos 1: remover 3 headlines genéricos ---');
let res = await mutate(at, 'assetGroupAssets', removeGenericos, false);
console.error(res.status, JSON.stringify(res.body, null, 1));

// 2) CRM Construção: remover os 2 headlines "imobiliário" E adicionar 2 novos focados em incorporadora/construtora
//    (add+remove juntos pra nunca cair abaixo do mínimo de headlines válidos)
const swapCrmConstrucao = [
  { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036349~HEADLINE' }, // Software de Gestão Imobiliária
  { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036355~HEADLINE' }, // MultidadosTI: CRM Imobiliário
  {
    create: {
      assetGroup: 'customers/2192656068/assetGroups/6660201825',
      fieldType: 'HEADLINE',
      asset: 'new_headline_1',
    },
  },
  {
    create: {
      assetGroup: 'customers/2192656068/assetGroups/6660201825',
      fieldType: 'HEADLINE',
      asset: 'new_headline_2',
    },
  },
];

console.error('--- CRM Construção: precisa criar os 2 assets de texto novos primeiro ---');
// Assets de texto precisam existir antes (AssetService), depois linkar via AssetGroupAssetService.
// Vamos criar os 2 text assets primeiro.
const createAssets = [
  { create: { textAsset: { text: 'CRM para Incorporadoras' } } },
  { create: { textAsset: { text: 'Atenda Construtoras B2B' } } },
];
const resAssets = await mutate(at, 'assets', createAssets, false);
console.error(resAssets.status, JSON.stringify(resAssets.body, null, 1));

if (resAssets.status === 200) {
  const newAssetNames = resAssets.body.results.map(r => r.resourceName);
  const swap = [
    { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036349~HEADLINE' },
    { remove: 'customers/2192656068/assetGroupAssets/6660201825~323341036355~HEADLINE' },
    { create: { assetGroup: 'customers/2192656068/assetGroups/6660201825', fieldType: 'HEADLINE', asset: newAssetNames[0] } },
    { create: { assetGroup: 'customers/2192656068/assetGroups/6660201825', fieldType: 'HEADLINE', asset: newAssetNames[1] } },
  ];
  console.error('--- CRM Construção: swap final (remove 2 ruins + add 2 novos) ---');
  const resSwap = await mutate(at, 'assetGroupAssets', swap, false);
  console.error(resSwap.status, JSON.stringify(resSwap.body, null, 1));
}
