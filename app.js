/* ===========================
   LOKAL — AI Models (Mock Data)
   No API required — works offline
=========================== */

// ─── OPTION BUTTONS ──────────────────────────────────────
document.querySelectorAll('.btn-group').forEach(group => {
  group.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
});

// ─── HELPER ──────────────────────────────────────────────
function getSelected(groupId) {
  const group = document.getElementById(groupId);
  if (!group) return null;
  const sel = group.querySelector('.option-btn.selected');
  return sel ? sel.dataset.value : null;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── SEGMENTATION DATA ───────────────────────────────────
const CLUSTERS = {
  trendsetter: {
    badge: 'CLUSTER A',
    name: 'THE TRENDSETTER',
    desc: 'Young, digitally-native buyers who live for drops, collabs, and hype culture. They shop frequently online, are highly influenced by social media, and have strong brand loyalty when engaged correctly.',
    size: '28% of base',
    ltv: '$1,240/yr',
    churn: 'Low (12%)',
    strategy: [
      'Launch exclusive limited-edition drops with countdown timers',
      'Invest in influencer & micro-influencer partnerships on TikTok/Instagram',
      'Create a loyalty program with early-access rewards',
      'Use push notifications for restock alerts and flash sales',
    ],
    channels: ['Instagram', 'TikTok', 'Email Drops', 'App Notifications', 'Discord'],
  },
  luxury: {
    badge: 'CLUSTER B',
    name: 'THE LUXURY SEEKER',
    desc: 'High-spending customers who prioritize quality, heritage, and exclusivity over price. They prefer in-store experiences, appreciate premium packaging, and are driven by brand prestige rather than trends.',
    size: '15% of base',
    ltv: '$4,800/yr',
    churn: 'Very Low (6%)',
    strategy: [
      'Offer personal styling consultations and VIP in-store events',
      'Highlight craftsmanship, materials, and brand heritage in campaigns',
      'Send curated physical lookbooks and exclusive invitations',
      'Create a members-only loyalty tier with white-glove service',
    ],
    channels: ['Direct Mail', 'Email (Personalized)', 'In-Store Events', 'Vogue Ads', 'LinkedIn'],
  },
  conscious: {
    badge: 'CLUSTER C',
    name: 'THE CONSCIOUS BUYER',
    desc: 'Values-driven shoppers who research brands before buying. Sustainability, ethical sourcing, and transparency are non-negotiable for them. They respond to authenticity and long-form storytelling.',
    size: '22% of base',
    ltv: '$980/yr',
    churn: 'Medium (18%)',
    strategy: [
      'Publish transparent sustainability reports and material sourcing maps',
      'Feature "behind the brand" storytelling content on all channels',
      'Offer a take-back / recycling program with purchase incentives',
      'Partner with certified sustainable organizations for co-marketing',
    ],
    channels: ['Email Newsletter', 'YouTube', 'Podcast Ads', 'Pinterest', 'Green Press'],
  },
  casual: {
    badge: 'CLUSTER D',
    name: 'THE CASUAL BROWSER',
    desc: 'The largest segment — moderate spenders who buy seasonally and respond to good deals. They need clear value propositions, easy navigation, and timely promotional nudges to convert.',
    size: '35% of base',
    ltv: '$620/yr',
    churn: 'High (34%)',
    strategy: [
      'Send seasonal sale reminders with clear discount codes',
      'Use retargeting ads for cart abandonment recovery',
      'Simplify the purchase journey with one-click checkout',
      'Offer bundle deals and "complete the look" upsells',
    ],
    channels: ['Google Ads', 'Facebook Ads', 'Email Campaigns', 'SMS', 'YouTube Pre-roll'],
  },
};

function assignCluster(age, style, budget, freq, channel) {
  // Simple rule-based cluster assignment (simulates ML output)
  if (style === 'luxury' || budget === '600+') return CLUSTERS.luxury;
  if (style === 'sustainable') return CLUSTERS.conscious;
  if ((age === '18-24' || age === '25-34') && (freq === 'weekly' || freq === 'daily')) return CLUSTERS.trendsetter;
  if (style === 'streetwear' && freq !== 'rarely') return CLUSTERS.trendsetter;
  return CLUSTERS.casual;
}

// ─── RUN SEGMENTATION ────────────────────────────────────
async function runSegmentation() {
  const age     = getSelected('ageGroup');
  const style   = getSelected('styleGroup');
  const budget  = getSelected('budgetGroup');
  const freq    = getSelected('freqGroup');
  const channel = getSelected('channelGroup');

  if (!age || !style || !budget || !freq || !channel) {
    alert('Please select all options before running the model.');
    return;
  }

  const btn = document.getElementById('segmentBtn');
  btn.innerHTML = '<span class="spinner"></span> ANALYZING...';
  btn.disabled = true;
  btn.classList.add('loading');

  await sleep(1800); // Simulate processing time

  const cluster = assignCluster(age, style, budget, freq, channel);

  // Populate result
  document.getElementById('segClusterBadge').textContent = cluster.badge;
  document.getElementById('segClusterName').textContent  = cluster.name;
  document.getElementById('segClusterDesc').textContent  = cluster.desc;
  document.getElementById('segSize').textContent         = cluster.size;
  document.getElementById('segLTV').textContent          = cluster.ltv;
  document.getElementById('segChurn').textContent        = cluster.churn;

  const stratList = document.getElementById('segStrategy');
  stratList.innerHTML = cluster.strategy.map(s => `<li>${s}</li>`).join('');

  const chansEl = document.getElementById('segChannels');
  chansEl.innerHTML = cluster.channels.map(c => `<span class="tag">${c}</span>`).join('');

  // Show result, hide form
  document.querySelector('.model-form').style.display = 'none';
  const result = document.getElementById('segmentResult');
  result.style.display = 'block';

  btn.innerHTML = 'RUN SEGMENTATION →';
  btn.disabled  = false;
  btn.classList.remove('loading');
}

function resetSegmentation() {
  document.querySelector('.model-form').style.display = 'block';
  document.getElementById('segmentResult').style.display = 'none';
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
}

// ─── RECOMMENDATION DATA ─────────────────────────────────
const PRODUCTS = {
  streetwear: {
    neutrals: [
      { icon: '🧥', name: 'Oversized Utility Jacket', detail: 'Heavy cotton, dropped shoulder', price: '$149', match: '98% match' },
      { icon: '👟', name: 'Low-Top Canvas Sneaker', detail: 'Vulcanized rubber sole', price: '$89', match: '95% match' },
      { icon: '👕', name: 'Graphic Oversized Tee', detail: 'Premium ringspun cotton', price: '$45', match: '91% match' },
      { icon: '🧢', name: '6-Panel Camp Cap', detail: 'Unstructured, logo embroidery', price: '$38', match: '88% match' },
    ],
    bold: [
      { icon: '🧥', name: 'Color-Block Track Jacket', detail: 'Water-resistant shell', price: '$165', match: '97% match' },
      { icon: '👟', name: 'High-Top Retro Runner', detail: 'Chunky EVA sole, multicolor', price: '$120', match: '94% match' },
      { icon: '🩱', name: 'Logo-Print Crop Hoodie', detail: 'Heavyweight French terry', price: '$75', match: '90% match' },
      { icon: '🧤', name: 'Puffer Fingerless Gloves', detail: 'Recycled fill', price: '$32', match: '85% match' },
    ],
  },
  luxury: {
    neutrals: [
      { icon: '🧥', name: 'Cashmere Overcoat', detail: 'Double-faced, Italian wool blend', price: '$780', match: '99% match' },
      { icon: '👠', name: 'Pointed Ankle Boot', detail: 'Full-grain calfskin, leather sole', price: '$450', match: '96% match' },
      { icon: '👜', name: 'Structured Mini Bag', detail: 'Pebble grain, gold hardware', price: '$620', match: '93% match' },
      { icon: '🧣', name: 'Silk-Cashmere Scarf', detail: 'Hand-hemmed, 180cm', price: '$295', match: '89% match' },
    ],
    earth: [
      { icon: '🧥', name: 'Suede Trench Coat', detail: 'Tan, belted, made in Italy', price: '$920', match: '98% match' },
      { icon: '👞', name: 'Burnished Derby Shoe', detail: 'Tan calf, oak bark sole', price: '$485', match: '95% match' },
      { icon: '👜', name: 'Cognac Tote Bag', detail: 'Full-grain vegetable-tanned', price: '$540', match: '91% match' },
      { icon: '🧤', name: 'Cashmere Gloves', detail: 'Camel, unlined, seamless', price: '$180', match: '87% match' },
    ],
  },
  minimalist: {
    neutrals: [
      { icon: '👕', name: 'Pima Cotton Tee', detail: 'Slim fit, 200gsm', price: '$58', match: '97% match' },
      { icon: '👖', name: 'Slim Tapered Trouser', detail: 'Ponte fabric, clean lines', price: '$115', match: '94% match' },
      { icon: '🧥', name: 'Clean-Cut Blazer', detail: 'Unlined, relaxed fit', price: '$220', match: '92% match' },
      { icon: '👟', name: 'Low-Profile White Sneaker', detail: 'Leather upper, gum sole', price: '$145', match: '90% match' },
    ],
    pastels: [
      { icon: '👕', name: 'Relaxed Linen Shirt', detail: 'Stone wash, boxy cut', price: '$78', match: '96% match' },
      { icon: '👖', name: 'Wide-Leg Chino', detail: 'Cotton-linen, dusty pink', price: '$98', match: '93% match' },
      { icon: '🧥', name: 'Knit Cardigan', detail: 'Lamb wool, sage green', price: '$148', match: '90% match' },
      { icon: '👟', name: 'Canvas Low-Top', detail: 'Ecru, minimalist label', price: '$68', match: '87% match' },
    ],
  },
  default: {
    neutrals: [
      { icon: '🧥', name: 'Classic Denim Jacket', detail: 'Medium wash, relaxed fit', price: '$99', match: '94% match' },
      { icon: '👟', name: 'Chunky Leather Sneaker', detail: 'Platform sole, wide fit', price: '$132', match: '91% match' },
      { icon: '👕', name: 'Premium Logo Hoodie', detail: 'Heavy fleece, brushed interior', price: '$85', match: '88% match' },
      { icon: '🧢', name: 'Structured Baseball Cap', detail: 'Wool blend, embroidered', price: '$45', match: '84% match' },
    ],
  },
};

function getProducts(style, color) {
  const styleData = PRODUCTS[style] || PRODUCTS.default;
  return styleData[color] || styleData['neutrals'] || PRODUCTS.default.neutrals;
}

function buildReasoning(style, color, occasion, gender) {
  return `Based on your ${style} style preference and ${color} color palette, we've curated pieces that align with your ${occasion} needs. Our collaborative filtering engine matched you against ${Math.floor(Math.random()*800+200).toLocaleString()} similar profiles, while our content-based model scored each item against your style DNA. All picks fall within your budget range and are currently in stock.`;
}

function buildStyleDNA(style, color, occasion) {
  const tags = [style, color, occasion, 'curated', 'personalized'];
  if (style === 'streetwear') tags.push('hype', 'urban', 'drop-ready');
  if (style === 'luxury') tags.push('heritage', 'premium', 'exclusive');
  if (style === 'minimalist') tags.push('clean', 'essential', 'timeless');
  if (color === 'bold') tags.push('statement', 'expressive');
  if (occasion === 'evening') tags.push('elevated', 'polished');
  return [...new Set(tags)];
}

// ─── RUN RECOMMENDATIONS ─────────────────────────────────
async function runRecommendations() {
  const gender      = getSelected('genderGroup');
  const style       = getSelected('primaryStyleGroup');
  const color       = getSelected('colorGroup');
  const occasion    = getSelected('occasionGroup');
  const itemBudget  = getSelected('itemBudgetGroup');

  if (!gender || !style || !color || !occasion || !itemBudget) {
    alert('Please select all options before getting recommendations.');
    return;
  }

  const btn = document.getElementById('recBtn');
  btn.innerHTML = '<span class="spinner"></span> FINDING MATCHES...';
  btn.disabled = true;
  btn.classList.add('loading');

  await sleep(2000);

  const products = getProducts(style, color.replace('neutrals','neutrals').replace('earth','earth').replace('bold','bold').replace('pastels','pastels'));
  const reasoning = buildReasoning(style, color, occasion, gender);
  const dna = buildStyleDNA(style, color, occasion);

  document.getElementById('recMatchDesc').textContent =
    `Showing ${products.length} personalized picks for your ${style} × ${color} profile.`;

  const cardsEl = document.getElementById('recCards');
  cardsEl.innerHTML = products.map(p => `
    <div class="rec-card">
      <div class="rec-card-icon">${p.icon}</div>
      <div class="rec-card-info">
        <div class="rec-card-name">${p.name}</div>
        <div class="rec-card-detail">${p.detail}</div>
      </div>
      <div class="rec-card-match">${p.match}</div>
      <div class="rec-card-price">${p.price}</div>
    </div>
  `).join('');

  document.getElementById('recReasoning').textContent = reasoning;

  const tagsEl = document.getElementById('recTags');
  tagsEl.innerHTML = dna.map(t => `<span class="tag">${t.toUpperCase()}</span>`).join('');

  document.querySelector('.model-form').style.display = 'none';
  const result = document.getElementById('recResult');
  result.style.display = 'block';

  btn.innerHTML = 'GET RECOMMENDATIONS →';
  btn.disabled = false;
  btn.classList.remove('loading');
}

function resetRecommendations() {
  document.querySelector('.model-form').style.display = 'block';
  document.getElementById('recResult').style.display = 'none';
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
}
