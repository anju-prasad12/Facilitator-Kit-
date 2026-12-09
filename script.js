(function(){
  'use strict';
  var KEY = 'facilitator-kit-build-the-method-v1';
  var $ = function(s){ return document.querySelector(s); };
  var $$ = function(s){ return [].slice.call(document.querySelectorAll(s)); };
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  var data = {};
  try{ data = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ data = {}; }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){} }

  /* ---------- Run sheet ---------- */
  var BLOCKS = [
    { t:'0:00 to 0:05', n:'Welcome', asset:'No page needed', talk:5, doo:0,
      say:'Today you will build a method for one task you do every week. By the end, someone else should be able to follow it without your help.',
      guide:'Remind everyone: we use only made-up practice data today. No real names, phone numbers or marks.',
      act:'Listen. Think of one task they do every week.', ev:'None', rec:'Late arrivals: hand them the printed reading and start them there.' },
    { t:'0:05 to 0:35', n:'The Method, the Reference Pack and the Checkpoint', asset:'Reading page', talk:8, doo:22,
      say:'A prompt that worked once is not a method. A method works every week, for anyone.',
      guide:'Show Ravi’s seven parts on the reading page. Then show your own task in the same seven parts. Keep it under 8 minutes.',
      act:'Read the page, tap through the seven parts, compare the weak and strong versions, then do the “Try this” box on paper.',
      ev:'“Try this” note: a weekly task with the checkpoint step circled.',
      rec:'No device: printed reading. Low confidence: read in pairs, one reads aloud.' },
    { t:'0:35 to 1:05', n:'Method Build Card', asset:'Method Build Card page', talk:5, doo:25,
      say:'Here is my own card. I filled it before class. Notice the stop band at the bottom: not every task or input should go to AI.',
      guide:'Show the filled example, then switch to the blank card. Walk around and check the “good” lines: can each one be checked?',
      act:'Fill the front of the card: task, input, output, the “good” line, how they do it today, and the five safety ticks.',
      ev:'Front of the card filled, all five safety boxes ticked.',
      rec:'A task fails the safety ticks: help them pick another from the example list. Do not let them continue with it.' },
    { brk:true, t:'1:05 to 1:15', n:'Break', talk:0, doo:0 },
    { t:'1:15 to 2:45', n:'Lab 1: Specify and Time the Old Way', asset:'Lab 1 page', talk:5, doo:85,
      say:'No AI tool in this lab. Work at your normal speed. A true time is more useful than a fast one.',
      guide:'Show the timer and the “I am waiting” button. Then stay quiet and walk around. Check that steps are written before the timer starts.',
      act:'Write the task card, do the task once by hand while timing it, check the output, sort the steps, reflect, and download the record.',
      ev:'Downloaded baseline record with all five evidence items marked done.',
      rec:'Shared device: pairs, one does the task and one times. No device: printed sheet and wall clock. Fast finisher: step times and a second special case.' },
    { brk:true, t:'2:45 to 2:55', n:'Break', talk:0, doo:0 },
    { t:'2:55 to 4:10', n:'Lab 2: Write It and Assemble the Pack', asset:'Lab 2 page', talk:5, doo:70,
      say:'During the buddy test, do not explain anything out loud. If your buddy gets stuck, that shows you what to write down.',
      guide:'Show your own instruction set and reference pack table for 3 minutes. Remind them: every pack item needs a source, version and date.',
      act:'Write the instructions, build the reference pack, place the checkpoint, run the buddy test, fix the method, and save the record.',
      ev:'Downloaded method record with owner, date, version and known limits.',
      rec:'AI tool down: the buddy follows the steps by hand. Missing input: the instructions say write “Missing”. Learner explains aloud: pause the test and restart it.' },
    { t:'4:10 to 4:25', n:'Peer Exchange', asset:'Peer exchange page', talk:1, doo:14,
      say:'Feedback only. The owner decides what to change, and makes the change themselves.',
      guide:'Pair people who did different tasks. Check the four safety boxes are ticked before anyone swaps.',
      act:'Two rounds: review with four checks, give a strength, a risk and a change, then the owner responds.',
      ev:'Downloaded pair record and both versions of each learner’s work.',
      rec:'Odd number: one group of three, A reviews B, B reviews C, C reviews A.' },
    { t:'4:25 to 4:55', n:'Practice Bot', asset:'Practice bot page', talk:2, doo:28,
      say:'If you get one wrong, you get a hint and a new example. Do not ask your neighbour for the answer.',
      guide:'Walk around. If someone is stuck on the same skill twice, point them back to the matching part of the reading.',
      act:'Work through the five skills and any retries.',
      ev:'Finish screen showing all five skills done.',
      rec:'No devices: read two bot examples aloud and let the class vote with 1, 2 or 3 fingers, then discuss the reason.' },
    { t:'4:55 to 5:00', n:'Close', asset:'No page needed', talk:4, doo:1,
      say:'Before the next session, take the Section Check. You need 70 percent, and you can try as many times as you like.',
      guide:'Ask one learner to say what their checkpoint protects against. Mention the Resources page for anyone who wants more.',
      act:'Note when they will do the Section Check.', ev:'All downloads collected.', rec:'Running late: skip the question round, keep the Section Check reminder.' }
  ];

  /* ---------- Q&A ---------- */
  var QA = [
    { c:'Concept', q:'Why do we do the task by hand first? It feels like a waste of time.',
      a:'Because you need a “before” number.', w:'Without it, you cannot show whether the AI method helped.', n:'Time one hand run today. We compare it with AI runs later.' },
    { c:'Concept', q:'My prompt worked well. Why do I need all these steps?',
      a:'One good result can be luck.', w:'A method has to work every week, for anyone, not only for you once.', n:'Ask your buddy to run it from your writing alone.' },
    { c:'Concept', q:'Can I choose any task?',
      a:'Only a task that repeats, has a clear input and output, can be checked, and is allowed.', w:'Without these, you cannot test or trust the method.', n:'Use the five safety ticks on your Method Build Card.' },
    { c:'Concept', q:'Where exactly should the checkpoint go?',
      a:'Just before the step where a mistake would cost the most.', w:'That is the last safe moment to catch it.', n:'For each step, ask: “If this went wrong, who would be affected?”' },
    { c:'Concept', q:'What is a reference pack? Isn’t the AI smart enough already?',
      a:'It is the approved material the AI is allowed to use.', w:'Without it, the tool may guess or use old or wrong information.', n:'List two or three approved items, each with its source, version and date.' },
    { c:'Concept', q:'Will AI do my whole job for me?',
      a:'In this section, AI only helps with some steps.', w:'A person still checks the work and makes the decisions, and stays responsible.', n:'Sort your steps into “AI could help”, “A person must decide” and “Ask a senior”.' },
    { c:'Access', q:'The AI tool is not loading, or the internet is down.',
      a:'Carry on without it.', w:'Lab 1 never uses AI. In Lab 2 the buddy can follow your steps by hand.', n:'Use the printed sheet and write “AI tool not available” in your record.' },
    { c:'Access', q:'We have one device for two or three people.',
      a:'Take turns using the rotation plan.', w:'Everyone still needs their own record.', n:'Follow the shared-device table in this kit. Each person downloads their own record.' },
    { c:'Access', q:'Which AI tool should I use? Can I use my own app?',
      a:'Use only the tool your institute has approved for this class.', w:'Other tools may store what you type in ways we have not checked.', n:'If it is not on the approved list, do not use it for class work.', flag:true },
    { c:'Access', q:'The tool asks me to sign in with my phone number.',
      a:'Do not sign up to a tool that has not been approved.', w:'Your phone number is personal data.', n:'Use the approved class account, or work offline for now.', flag:true },
    { c:'Privacy', q:'Can I use real data from my workshop or college so it feels real?',
      a:'No. Use made-up or approved practice data only.', w:'Real records hold personal data. Once it is typed into a tool, you cannot take it back.', n:'Make a practice copy with made-up names and numbers.' },
    { c:'Privacy', q:'I already pasted a real phone number into the tool. What now?',
      a:'Stop using that chat now and tell me straight away.', w:'We report mistakes like this. We do not hide them.', n:'The facilitator writes down what happened and tells the escalation contact the same day.', flag:true },
    { c:'Privacy', q:'Is it OK to use real data if only I will see the output?',
      a:'No.', w:'The data reaches the tool when you type it, whoever sees the output.', n:'Remove personal details before anything goes in.' },
    { c:'Accuracy', q:'The AI gave a wrong answer. Did I do something wrong?',
      a:'Not necessarily. AI tools can be wrong even with good instructions.', w:'This is why every method has a checkpoint.', n:'Check it against the source, write it down, and fix the method.' },
    { c:'Accuracy', q:'The AI sounds very sure. Do I still need to check?',
      a:'Yes.', w:'Sounding sure is not the same as being correct.', n:'Check the output against your reference pack.' },
    { c:'Accuracy', q:'My friend got a different answer for the same task. Why?',
      a:'It often happens when the instructions or inputs differ, and sometimes even when they are the same.', w:'Clear, fixed instructions make outputs more alike.', n:'Compare your instructions. Make the steps and the output format more exact, then test on the same input.' },
    { c:'Accuracy', q:'Can I say my method saves 20 minutes?',
      a:'Only after you compare tested runs with your baseline.', w:'A claim needs two numbers, not a feeling.', n:'Record the time of each run, including the time spent fixing mistakes.' },
    { c:'Language', q:'Can I write my instructions in Gujarati or Hindi?',
      a:'Yes, if the approved tool handles that language well.', w:'The standard is the same in any language.', n:'Test with the same input and check the output carefully. Keep words like input, output and checkpoint in English if that is easier.' },
    { c:'Language', q:'I do not understand an English word on the sheet.',
      a:'Please ask. That is a good question, not a weak one.', w:'You cannot follow a method you do not understand.', n:'Check the word list at the top of the reading page. I will explain it in your language.' },
    { c:'Assessment', q:'Can I use AI to answer the Section Check or do my lab?',
      a:'No for the Section Check and the Lab 1 hand run. In Lab 2, the buddy may use the approved tool on practice input only.', w:'These show what you can do yourself.', n:'The Section Check allows unlimited tries and explains every wrong answer.' },
    { c:'Assessment', q:'Does the Section Check count for marks?',
      a:'The workbook lists it as a mastery check that is not counted, with 70 percent to pass and unlimited tries.', w:'It is there to show you are ready to move on.', n:'Ask how your institute records it.', flag:true },
    { c:'Assessment', q:'Can my buddy fix my method for me?',
      a:'No. Your buddy gives feedback only.', w:'The method and the changes must be yours.', n:'Use the sentence starters on the peer exchange page, then make the changes yourself.' },
    { c:'Escalation', q:'Can I use this method for a safety check, grading, or deciding about people?',
      a:'No.', w:'Those decisions stay with qualified or authorised people.', n:'Choose a different task. If someone asks you to do this, tell your facilitator.' },
    { c:'Escalation', q:'(Any question you cannot answer)',
      a:'“I am not sure about that. I will check and tell you by the end of today’s session.”', w:'A wrong guess about rules, privacy or marks can cause real harm.', n:'Write the question down and ask your escalation contact. Go back to the learner with the answer.' }
  ];
  var CLUSTERS = ['All','Concept','Access','Privacy','Accuracy','Language','Assessment','Escalation'];
  var cur = 'All';

  /* ---------- icons + colours ---------- */
  function svg(p){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'; }
  var IC = {
    wave:  svg('<path d="M7 11V6a1.5 1.5 0 0 1 3 0v5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-12.5 4.3L4 14.5a1.5 1.5 0 0 1 2.3-1.9L7 13.5"/>'),
    book:  svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
    card:  svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h10"/>'),
    cup:   svg('<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2v3M12 2v3"/>'),
    timer: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9 2h6"/>'),
    pack:  svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>'),
    swap:  svg('<path d="M7 7h11l-3-3M17 17H6l3 3"/>'),
    bot:   svg('<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9 16h6"/>'),
    flag:  svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    user:  svg('<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/>'),
    ev:    svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13l2 2 4-4"/>'),
    warn:  svg('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    tick:  svg('<path d="M20 6L9 17l-5-5"/>')
  };
  var BLOCK_LOOK = [
    {ic:IC.wave, c:'#60A5FA'}, {ic:IC.book, c:'#6366F1'}, {ic:IC.card, c:'#A78BFA'}, {ic:IC.cup, c:'#5B6290'},
    {ic:IC.timer, c:'#22D3B8'}, {ic:IC.cup, c:'#5B6290'}, {ic:IC.pack, c:'#F472B6'}, {ic:IC.swap, c:'#FBBF24'},
    {ic:IC.bot, c:'#34D399'}, {ic:IC.flag, c:'#FB7185'}
  ];
  var SHORT = ['', 'Reading', 'Card', '', 'Lab 1', '', 'Lab 2', 'Peer', 'Bot', ''];
  var CL_C = { Concept:'#6366F1', Access:'#22D3B8', Privacy:'#F472B6', Accuracy:'#FBBF24', Language:'#60A5FA', Assessment:'#A78BFA', Escalation:'#FB7185', All:'#AEB4DB' };

  /* ---------- Run sheet: proportional bar + accordion ---------- */
  var tl = $('#timeline'), bar = $('#tlbar');
  BLOCKS.forEach(function(b,i){
    var look = BLOCK_LOOK[i], mins = b.brk ? 10 : b.talk + b.doo;
    var seg = document.createElement('button');
    seg.type = 'button'; seg.className = 'seg' + (b.brk ? ' brk' : '');
    seg.style.flexGrow = mins; seg.style.setProperty('--bc', look.c);
    seg.title = b.t + ' · ' + b.n + ' (' + mins + ' min)';
    seg.setAttribute('aria-label', b.n + ', ' + b.t + ', ' + mins + ' minutes');
    seg.innerHTML = '<span>' + (SHORT[i] || '') + '</span>';
    bar.appendChild(seg);

    var li = document.createElement('li');
    li.style.setProperty('--bc', look.c);
    if(b.brk){
      li.innerHTML = '<div class="block break"><span class="bic">'+look.ic+'</span><span class="bn"><span class="bt">'+b.t+'</span>'+b.n+'</span><span class="bm">10 min</span></div>';
      tl.appendChild(li);
      seg.addEventListener('click', function(){ li.scrollIntoView({behavior:'smooth', block:'center'}); });
      return;
    }
    var total = b.talk + b.doo, tp = total ? Math.round(b.talk/total*100) : 0;
    li.innerHTML =
      '<details class="block"><summary><span class="bic">'+look.ic+'</span>'+
        '<span class="bn"><span class="bt">'+b.t+'</span>'+esc(b.n)+'<small>'+esc(b.asset)+'</small></span>'+
        '<span class="bm">'+total+' min</span><span class="bdone" aria-hidden="true">'+IC.tick+'</span></summary>'+
      '<div class="bbody">'+
        '<div class="split" aria-hidden="true"><span class="t" style="width:'+tp+'%"></span><span class="d" style="width:'+(100-tp)+'%"></span></div>'+
        '<p class="splitkey">You talk about '+b.talk+' min. Learners work for about '+b.doo+' min.</p>'+
        '<span class="say">'+esc(b.say)+'</span>'+
        '<span class="guide">'+esc(b.guide)+'</span>'+
        '<dl class="bgrid">'+
          '<dt>'+IC.user+'Learners do</dt><dd>'+esc(b.act)+'</dd>'+
          '<dt>'+IC.ev+'Evidence</dt><dd>'+esc(b.ev)+'</dd>'+
          '<dt>'+IC.warn+'If it goes wrong</dt><dd>'+esc(b.rec)+'</dd>'+
        '</dl>'+
        '<label class="done-tick"><input type="checkbox" data-k="b'+i+'" data-block> Block done</label>'+
      '</div></details>';
    tl.appendChild(li);
    seg.addEventListener('click', function(){
      li.querySelector('details').open = true;
      li.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  /* ---------- Q&A ---------- */
  $('#stQ').textContent = QA.length;
  var qaList = $('#qaList');
  QA.forEach(function(x){
    var d = document.createElement('details');
    d.className = 'qa'; d.dataset.c = x.c;
    d.style.setProperty('--qc', CL_C[x.c]);
    d.dataset.text = (x.q+' '+x.a+' '+x.w+' '+x.n).toLowerCase();
    d.innerHTML = '<summary><span class="cl">'+x.c+'</span><span class="qq">'+esc(x.q)+'</span></summary>'+
      '<div class="qbody"><p class="qa-a"><b>Answer</b>'+esc(x.a)+'</p><p class="qa-w"><b>Why</b>'+esc(x.w)+'</p><p class="qa-n"><b>Next</b>'+esc(x.n)+'</p>'+
      (x.flag ? '<span class="flag">Confirm with your institute before class</span>' : '')+'</div>';
    qaList.appendChild(d);
  });
  var chips = $('#qchips');
  CLUSTERS.forEach(function(c){
    var b = document.createElement('button');
    var n = c==='All' ? QA.length : QA.filter(function(q){return q.c===c;}).length;
    b.type='button'; b.dataset.c = c; b.style.setProperty('--qc', CL_C[c]);
    b.innerHTML = esc(c)+' <i>'+n+'</i>';
    b.setAttribute('aria-pressed', c===cur);
    b.addEventListener('click', function(){ cur=c; $$('#qchips button').forEach(function(x){x.setAttribute('aria-pressed', x.dataset.c===c);}); filter(); });
    chips.appendChild(b);
  });
  var search = $('#qsearch');
  function filter(){
    var s = search.value.trim().toLowerCase(), n=0;
    $$('details.qa').forEach(function(d){
      var ok = (cur==='All' || d.dataset.c===cur) && (!s || d.dataset.text.indexOf(s)>-1);
      d.hidden = !ok; if(ok) n++;
    });
    $('#qaCount').textContent = n ? n+' of '+QA.length+' questions shown.' : 'No match. Try another word, or use the “I will check” answer.';
  }
  search.addEventListener('input', filter);
  filter();

  /* ---------- Saved fields + progress meters ---------- */
  function countOf(sel){ var all = $$(sel); return {n: all.filter(function(e){return e.checked;}).length, t: all.length}; }
  function refresh(){
    var p = countOf('[data-prep]'), bl = countOf('[data-block]'), ev = countOf('[data-ev]');
    $('#prepNum').textContent = p.n+'/'+p.t;
    $('#prepRing').style.setProperty('--p', (p.n/p.t*100)+'%');
    $('#prepFill').style.width = (p.n/p.t*100)+'%';
    $('#prepText').textContent = p.n===p.t ? 'All '+p.t+' ready. You are set.' : p.n+' of '+p.t+' ready';
    $('#prepText').classList.toggle('ok', p.n===p.t);
    $('#evFill').style.width = (ev.n/ev.t*100)+'%';
    $('#evText').textContent = ev.n===ev.t ? 'All '+ev.t+' collected' : ev.n+' of '+ev.t+' collected';
    $('#evText').classList.toggle('ok', ev.n===ev.t);
    $('#blocksDone').lastChild.textContent = bl.n+' of '+bl.t+' blocks done';
    $$('[data-block]').forEach(function(x){ x.closest('details').classList.toggle('is-done', x.checked); });
    $('#finPrep').textContent = p.n+'/'+p.t;
    $('#finBlocks').textContent = bl.n+'/'+bl.t;
    $('#finEv').textContent = ev.n+'/'+ev.t;
  }
  function syncEsc(){ var v=(data.esc||'').trim(); $('#escName').textContent = v || 'your escalation contact'; }
  $$('[data-k]').forEach(function(el){
    var k=el.dataset.k;
    if(el.type==='checkbox') el.checked=!!data[k]; else if(data[k]!=null) el.value=data[k];
    el.addEventListener(el.type==='checkbox'?'change':'input', function(){
      data[k] = el.type==='checkbox' ? el.checked : el.value; save();
      if(k==='esc') syncEsc();
      if(el.type==='checkbox') refresh();
    });
  });
  syncEsc(); refresh();

  /* ---------- Slide deck: cover + Back / Next ---------- */
  var cover = $('#cover'), deck = $('#deck'), deckFoot = $('#deckFoot'), topbar = $('#topbar');
  var pages = $$('#deck > .page');
  var backBtn = $('#backBtn'), nextBtn = $('#nextBtn'), deckCount = $('#deckCount'), topFill = $('#topFill'), dots = $('#dots');
  var pg = 0;
  dots.innerHTML = pages.map(function(){ return '<i></i>'; }).join('');
  var dotEls = [].slice.call(dots.children);

  function showPage(i){
    pg = Math.max(0, Math.min(pages.length-1, i));
    pages.forEach(function(p,idx){ p.hidden = idx!==pg; });
    dotEls.forEach(function(d,idx){ d.className = idx<pg ? 'past' : (idx===pg ? 'on' : ''); });
    nextBtn.hidden = pg===pages.length-1;
    nextBtn.querySelector('.label').textContent = pg===pages.length-2 ? 'Finish' : 'Next';
    deckCount.textContent = (pg+1)+' / '+pages.length;
    topFill.style.width = ((pg+1)/pages.length*100)+'%';
    try{ localStorage.setItem(KEY+'-page', pg); }catch(e){}
    window.scrollTo(0,0);
  }
  function openDeck(i){ cover.hidden = true; deck.hidden = false; deckFoot.hidden = false; topbar.hidden = false; showPage(i||0); }
  function closeDeck(){ deck.hidden = true; deckFoot.hidden = true; topbar.hidden = true; cover.hidden = false; window.scrollTo(0,0); }

  $('#startBtn').addEventListener('click', function(){
    var last = 0; try{ last = +localStorage.getItem(KEY+'-page') || 0; }catch(e){}
    openDeck(Math.min(last, pages.length-2));
  });
  backBtn.addEventListener('click', function(){ if(pg===0) closeDeck(); else showPage(pg-1); });
  nextBtn.addEventListener('click', function(){ showPage(pg+1); });
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-goto]');
    if(b) openDeck(parseInt(b.dataset.goto,10));
  });
  $('#restartBtn').addEventListener('click', closeDeck);
  $('#prepChip').addEventListener('click', function(){ openDeck(1); });
  document.addEventListener('keydown', function(e){
    if(deck.hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(e.key==='ArrowRight' && pg<pages.length-1) showPage(pg+1);
    if(e.key==='ArrowLeft' && pg>0) showPage(pg-1);
  });

  /* ---------- Print / clear ---------- */
  $('#printBtn').addEventListener('click', function(){
    var closed = $$('details').filter(function(d){ return !d.open; });
    closed.forEach(function(d){ d.open = true; });
    window.print();
    setTimeout(function(){ closed.forEach(function(d){ d.open = false; }); }, 500);
  });
  $('#clearBtn').addEventListener('click', function(){
    if(!confirm('Clear all your ticks and notes on this device?')) return;
    data={}; save(); location.reload();
  });
})();
