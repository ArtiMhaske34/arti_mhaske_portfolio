(() => {
const $ = s => document.querySelector(s);
const note = $('#note');
if (note) {
  note.addEventListener('submit', e => {
    e.preventDefault();
    for (const input of [$('#sender'), $('#message')]) {
      if (!input.value.trim()) {
        input.setCustomValidity('Please enter a few words.');
        input.reportValidity();
        input.oninput = () => input.setCustomValidity('');
        return;
      }
    }
    const text = ['Hi Arti, I’m ' + $('#sender').value.trim() + '.', $('#topic').value, '', $('#message').value.trim()].join('\n');
    window.open('https://wa.me/919021011930?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  });
}
const id = new URLSearchParams(location.search).get('project');
const hero = $('.detail-hero');
if(hero){
 hero.insertAdjacentHTML('afterend','<div id="workflow"></div><div id="results" class="scoreboard" hidden></div>');
 $('.detail-actions').insertAdjacentHTML('beforeend','<a class="button button-secondary" href="#workflow">Interactive workflow ↓</a>');
}
const board = $('#results');
const projectInfo = window.projectData?.[id];
const panels = [];
let headline = 'What changed after testing?';
let source = '';
let tag = 'OFFLINE EVALUATION';
function paired(label, title, before, after, total, description) {
  panels.push({label,title,description,rows:[['Original',before],['Revised',after]].map(([key,v])=>[key, v/total, v+' / '+total+' · '+Number((100*v/total).toFixed(1))+'%'])});
}
if (id === 'lumi') {
  source = 'Lumi/blob/main/docs/evaluation.md';
  paired('Correct routes','Primary intent matched',29,50,50,'The revised rules handled 21 more prompts correctly on the same 50 hand-written cases. These examples were developed alongside the rules.');
  paired('Routing errors','Incorrect primary intent',21,0,50,'The original router missed 21 prompts. The revised rules missed none in this set. Ambiguous wording can still fail on unseen requests.');
} else if (id === 'evidenceguard') {
  source = 'EvidenceGuard/blob/main/docs/V5.md';
  tag = 'EVIDENCEGUARD V5 · SYNTHETIC TESTS';
  headline = 'What did V5 catch?';
  const chart = (label,title,description,entries) => panels.push({label,title,description,
    rows: entries.map(([key,value,total]) => [key,total ? value/total : value,total ? value+' / '+total : value.toFixed(3)])});
  const results = projectInfo.sections[0].comparison.rows;
  const compare = (label, title, detail, column, total) => chart(label, title, detail,
    results.map(row => [row[0], parseInt(row[column], 10), total]));
  compare('Detection','Unsupported drafts flagged','Across 30 frozen synthetic drafts, the hybrid caught 17 of 20 unsupported changes and allowed none through. It also held six valid drafts for review.',1,20);
  compare('Exact verdicts','Exact classifications','NLI alone matched the most labels but accepted one unsupported claim. Gemini added two detections to the hybrid without improving its exact count.',5,30);
  compare('False blocks','Valid drafts held back','Lower is better. The hybrid held six supported rewrites, including valid paraphrases and equivalent unit conversions. Only deterministic support can enable export.',4,10);
  chart('Eligibility','Eligible NDCG@5','Higher scores mean more eligible, relevant profiles near the top. On 20 previously inspected jobs, most of the gain came from moving known conflicts last. The grading rules check many of the same conditions.',[
    ['Evidence baseline',.277],['With conflict review',.880],['With context and conflict review',.909],['Logistic model with review',.891]]);
  chart('Retrieval','Technical NDCG@5','Raw embeddings often favored profiles that repeated a job description. TF-IDF performed better than either embedding query. Evidence rules made the biggest difference.',[
    ['TF-IDF',.300],['MiniLM · skills',.150],['MiniLM · context',.099],['Context and evidence with review',.953]]);
  chart('Stress test','Unsupported template variants flagged','On a separate set of 72 previously inspected variants, V4 and offline V5 flagged all 48 unsupported drafts. Both deferred six of 24 valid variants.',[
    ['Rules v3',24,48],['Rules v4',48,48],['V5 offline',48,48]]);
  chart('OCR','Exact facts recovered','Three sample résumés were rendered in four layouts each. In a separate JPEG and PNG test, V5 recovered 16 of 16 lines, up from 15. That gain was one corrected punctuation mark.',[
    ['Text extraction',27,36],['RapidOCR',28,36],['Tesseract',32,36]]);
} else if (projectInfo && ['customer-churn','face-liveness','oil-spill'].includes(id)){
  tag = 'REPORTED RESULTS';
  const section = projectInfo.sections.find(s=>s.comparison || s.metrics);
  const table = section.comparison;
  if (id === 'customer-churn'){
    headline = 'Which model leads?';
    table.columns.slice(1).forEach((title,i)=>{
      panels.push({label:title.replace(' (Yes)',''),title,description:[
        'Logistic regression had slightly higher accuracy. Compare recall to see how many customers who left were identified.',
        'XGBoost had slightly higher precision among customers predicted to leave.',
        'Logistic regression identified a larger share of customers who left. The prior baseline identified none.',
        'F1 balances precision and recall. Logistic regression scored slightly higher at the evaluated threshold.',
        'The two trained models tied on ROC-AUC, even though their precision and recall differed.'
      ][i]+' Results use a stratified 20% test split.',rows:table.rows.map(r=>[r[0],Number(r[i+1]),r[i+1]])});
    });
  } else if(id === 'face-liveness'){
    headline = 'How did the models compare?';
    table.rows.slice(0,4).forEach(([label,...vals])=>{
      const diff = (parseFloat(vals[0])-parseFloat(vals[1])).toFixed(1);
      panels.push({label,title:label,description:'ArcFace led the FaceNet baseline by '+diff+' percentage points on this measure. These project-reported comparisons depend on the evaluation data and protocol.',rows:vals.map((v,i)=>[table.columns[i+1],parseFloat(v)/100,v])});
    });
  } else {
    headline = 'How closely did the masks overlap?';
    const scores=section.metrics.slice(0,2);
    const explanations=['Dice counts shared pixels twice and divides by the total size of both masks.','Intersection over union divides shared pixels by all pixels in either mask.'];
    scores.forEach(({label,value},i)=>panels.push({label,title:label,description:explanations[i]+' The evaluation subset came from the training data, so this score cannot establish performance on new scenes.',rows:[['Reported overlap',Number(value),value]]}));
  }
}
if(board && panels.length){
  board.hidden=false;
  $('.detail-actions').insertAdjacentHTML('beforeend','<a class="button button-secondary" href="#results">Explore results ↓</a>');
  board.innerHTML='<div><p class="eyebrow">'+tag+'</p><h2>'+headline+'</h2><p class="chart-note"></p>'+(source?'<a class="source" href="https://github.com/ArtiMhaske34/'+source+'">Read the evaluation ↗</a>':'')+'</div><div class="plot"><div class="switches"></div><div class="graph" aria-live="polite"></div></div>';
  function draw(index){
    const panel=panels[index];
    board.querySelector('.chart-note').textContent=panel.description;
    board.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index));
    board.querySelector('.graph').innerHTML='<h3>'+panel.title+'</h3>'+panel.rows.map(([key,v,text])=>'<div class="barlabel"><span>'+key+'</span><b>'+text+'</b></div><div class="rail"><div style="width:'+v*100+'%"></div></div>').join('');
  }
  panels.forEach(({label},i)=>{
    const button=document.createElement('button');
    button.textContent=label;
    button.onclick=()=>draw(i);
    board.querySelector('.switches').append(button);
  });
  draw(0);
}

const flows={
 lumi:['A question can span study and career planning. A first-match rule dropped the second topic.','I match multiple topics, run their specialists together and preserve useful findings if another branch fails.','Request|A signed-in learner asks how to study for a career change. Gemini requires explicit opt-in.','Route|Word and phrase rules identify study and future planning in the same request.','Specialists|LangGraph dispatches both branches. The study agent can retrieve account-scoped passages.','Synthesis|Gemini combines successful findings. Optional memory runs afterward.'],
 evidenceguard:['“Attended quarterly board meetings” became “Chaired quarterly board meetings.” The local model accepted the rewrite, even though the source never established leadership.','I kept the evidence beside the draft and required deterministic support before export. In this case the hybrid asked for clarification. It prevented approval but still missed an explicit warning.','Extract|Read the résumé locally and preserve line and page references. Scanned lines need human confirmation.','Verify|Check quantities, dates and factual changes. A quantized MiniLM model compares the source with the sentence and its individual clauses.','Escalate|With consent, route selected uncertain claims to Gemini 3.5 Flash-Lite. Check the returned citations and claim coverage before using the reply.','Review|A candidate can select another source, revise the claim or restore the original wording. Editing invalidates prior approval.'],
 medirag:['A question can ask for a record lookup and a calculation in one sentence.','I route retrieval and calculation separately so the source passage and the computed result can be inspected.','Documents|Extract text from PDF, DOCX and FHIR JSON with source metadata.','Index|Ollama embeds chunks and FAISS stores vectors for similarity search.','Route|LangGraph uses rules to select retrieval, calculation or both.','Answer|Local generation uses retrieved passages. Available sources accompany the answer.'],
 'oil-spill':['A mask alone gives little context about which satellite scenes warrant inspection.','I paired segmentation with scene metrics and overlays so an analyst can review the underlying image.','SAR scene|Load satellite imagery for analysis.','Segmentation|A lightweight U-Net style network estimates potential spill regions.','Overlay|Compare the mask and heatmap against the scene.','Review|Scene metrics help prioritize human review.'],
 'face-liveness':['An identity match alone cannot show whether the person is present.','I combined face matching with movement checks across frames and kept the two outcomes visible.','Capture|OpenCV reads a sequence of webcam frames.','Embedding|InsightFace aligns the face and ArcFace produces an embedding.','Comparison|Compare representations with cosine similarity.','Result|Return the match alongside blink and movement cues.'],
 'customer-churn':['A risk score gives little guidance about why a customer was flagged.','I combined customer-level explanations with segment analysis so retention decisions can be reviewed.','Data|Inspect IBM Telco records and data quality.','Segments|Explore tenure and service patterns using SQLite.','Prediction|XGBoost estimates churn risk from customer attributes.','Explanation|Review local factors before proposing a retention action.'],
 'air-traffic':['Totals hide differences between airlines and seasons.','I added month and airline filters so comparisons can use the same slice of data.','Flights|Load the 1994 timing dataset.','Transform|Prepare fields in Power Query.','Measures|Calculate operational metrics with DAX.','Report|Filter Power BI visuals by month and airline.'],
 'business-dashboard':['Revenue alone can hide missed targets or uneven performance across customer segments.','I put income, targets and operating profit in a single year-filtered Excel view.','Income|Bring together the income sources.','Period|Select a year from 2020 through 2024.','Compare|Examine monthly totals and targets.','Segments|Review B2B and B2C performance.'],
 'fishy-splash':['Predictable fish movement made repeated attempts too similar.','I varied movement and spawning across the three levels and added feedback for catches.','Level|Select the level and its rules.','Spawn|Introduce fish with varied movement.','Catch|Respond to player input and catch events.','Feedback|Show reactions and the level outcome.'],
 'monstermerge-rush':['A growing group has to stay readable as the runner speeds up.','I tied growth to milestones and used visible group changes to communicate gains and losses.','Run|Move through the scrolling world.','Grow|Track growth toward the next group milestone.','Obstacles|Handle collisions and update the group.','Progress|Increase pace through three visual themes.']
};
if($('#workflow') && flows[id]){
 const [challenge,solution,...steps]=flows[id];
 const box=$('#workflow');
 box.innerHTML='<div class="obstacles"><div><p class="eyebrow">CHALLENGE</p><p>'+challenge+'</p></div><div><p class="eyebrow">HOW I SOLVED IT</p><p>'+solution+'</p></div></div><p class="eyebrow">INTERACTIVE WORKFLOW</p><h2>Follow the process.</h2><div class="steps"></div><div class="explain" aria-live="polite"></div>';
 const choices=box.querySelector('.steps');
 steps.forEach((item,i)=>{
   const [name,detail]=item.split('|');
   const btn=document.createElement('button');
   btn.innerHTML='<small>0'+(i+1)+'</small>'+name;
   btn.onclick=()=>{choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));box.querySelector('.explain').textContent=detail;};
   choices.append(btn);
 });
 choices.firstChild.click();
}
if(['#workflow','#results'].includes(location.hash)) requestAnimationFrame(()=>$(location.hash)?.scrollIntoView());
const shots=[...document.querySelectorAll('.detail-gallery img')];
if(shots.length){
 $('.detail-gallery').insertAdjacentHTML('beforebegin','<p class="gallery-hint">Select an image to enlarge it. Use the arrows to browse.</p>');
 const modal=document.createElement('dialog');
 modal.className='viewer';
 modal.setAttribute('aria-label','Project gallery');
 modal.innerHTML='<div class="viewer-top"><b></b><button aria-label="Close gallery">Close ×</button></div><img alt=""><div class="viewer-bottom"><button aria-label="Previous image">←</button><p></p><button aria-label="Next image">→</button></div>';
 document.body.append(modal);
 let pos=0;
 function show(i){
   pos=(i+shots.length)%shots.length;
   const img=shots[pos],full=modal.querySelector('img');
   full.src=img.src;full.alt=img.alt;
   modal.querySelector('b').textContent=(pos+1)+' / '+shots.length;
   modal.querySelector('p').textContent=img.closest('figure').querySelector('figcaption')?.textContent||img.alt;
 }
 shots.forEach((img,i)=>{
   const b=document.createElement('button');b.className='zoom';
   b.setAttribute('aria-label','Enlarge '+img.alt);
   img.replaceWith(b);b.append(img);
   b.onclick=()=>{show(i);modal.showModal();};
 });
 const [close,prev,next]=modal.querySelectorAll('button');
 close.onclick=()=>modal.close();prev.onclick=()=>show(pos-1);next.onclick=()=>show(pos+1);
 modal.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click();};
 modal.onclick=e=>{if(e.target===modal)modal.close();};
}
})();
document.querySelectorAll('a[href="#gaming"]').forEach(link=>link.addEventListener('click',()=>{
  if (document.getElementById('gaming')?.hidden) document.querySelector('.filter[data-filter="gaming"]')?.click();
}));
