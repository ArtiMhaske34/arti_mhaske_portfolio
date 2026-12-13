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
const charts = [
 ['Lumi','Correct primary routes',29,50,50,'The revised rules handled 21 more prompts correctly. Both versions used the same 50 hand-written prompts. Unseen queries may behave differently.','Lumi/blob/main/docs/evaluation.md'],
 ['EvidenceGuard','Unsupported claims flagged',9,17,22,'The revised detector caught eight more unsupported claims. These 22 examples are part of a 30-case synthetic regression set.','EvidenceGuard/blob/main/docs/RELIABILITY_EVALUATION.md'],
 ['EvidenceGuard','Missed unsupported claims',13,5,22,'Five unsupported claims still slipped past the detector. A missed flag can lead to a deferred decision, so this measure differs from unsafe approvals. Lower is better here.','EvidenceGuard/blob/main/docs/RELIABILITY_EVALUATION.md']
];
const board = $('#results');
if(board && (!$('#workflow') || ['lumi','evidenceguard'].includes(id))){
  board.hidden=false;
  board.innerHTML='<div><p class="eyebrow">OFFLINE EVALUATION</p><h2>What changed <span>after testing?</span></h2><p class="chart-note"></p><a class="source">Read the evaluation ↗</a></div><div class="plot"><div class="switches"></div><div class="graph" aria-live="polite"></div></div>';
  function draw(index){
    const [projectName,title,a,b,total,desc,link]=charts[index];
    board.querySelector('.chart-note').textContent=desc;
    board.querySelector('.source').href='https://github.com/ArtiMhaske34/'+link;
    board.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index));
    board.querySelector('.graph').innerHTML='<h3>'+projectName+' · '+title+'</h3>'+[a,b].map((v,i)=>'<div class="barlabel"><span>'+(i?'Revised':'Original')+'</span><b>'+v+' / '+total+' · '+Math.round(v/total*1000)/10+'%</b></div><div class="rail"><div style="width:'+v/total*100+'%"></div></div>').join('');
  }
  ['Lumi routing','Claim detection','Missed claims'].forEach((label,i)=>{
    const b=document.createElement('button'); b.textContent=label; b.onclick=()=>draw(i); board.querySelector('.switches').append(b);
  });
  draw(id==='evidenceguard'?1:0);
}
const flows={
 lumi:['A question can span study and career planning. A first-match rule dropped the second topic.','I match multiple topics, run their specialists together and preserve useful findings if another branch fails.','Request|A signed-in learner asks how to study for a career change. Gemini requires explicit opt-in.','Route|Word and phrase rules identify study and future planning in the same request.','Specialists|LangGraph dispatches both branches. The study agent can retrieve account-scoped passages.','Synthesis|Gemini combines successful findings. Optional memory runs afterward.'],
 evidenceguard:['A polished résumé sentence can quietly add a tool, a client or an outcome.','I compare the rewrite with the original evidence and flag additions for review. A human decides what to keep.','Source|The candidate supplies a résumé and job requirements.','Evidence|Source references connect claims to the original text.','Review|Rules flag changes including added tools, unsupported outcomes and reversals.','Decision|The candidate reviews the evidence and can revise or reject the rewrite.'],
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
