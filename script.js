const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
document.querySelectorAll('.price-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.price-tab').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false');});document.querySelectorAll('.price-panel').forEach(p=>p.classList.remove('active'));tab.classList.add('active');tab.setAttribute('aria-selected','true');document.getElementById('panel-'+tab.dataset.tab)?.classList.add('active');}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.section-heading,.service-card,.work-card,.price-card,.about-mark,.about-copy,.contact-form').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('contact-form');
const note=document.getElementById('form-note');
form?.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const button=form.querySelector('button[type="submit"]');
  const data=Object.fromEntries(new FormData(form).entries());
  if(data._honey){note.textContent='Unable to submit this form. Please try again.';return;}
  data._subject='New project enquiry — ZOZO Studio';
  data._replyto=data.email;
  button.disabled=true;
  button.textContent='Sending...';
  note.textContent='Sending your enquiry...';
  try{
    const response=await fetch('https://formsubmit.co/ajax/d86a3028ead3b8ee92638257b7c5adc0',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(data)
    });
    const result=await response.json();
    if(String(result.success).toLowerCase()!=='true'){
      const reason=result.message||'The email service did not accept the submission.';
      if(/activat/i.test(reason)){
        note.textContent='One-time setup required: open the activation email sent to the studio Gmail and click Activate Form. Then submit again.';
      }else{
        note.textContent='Your enquiry was not sent: '+reason+' Please try again later.';
      }
      return;
    }
    note.textContent='Your enquiry has been submitted successfully. Thank you!';
    form.reset();
  }catch(error){
    note.textContent='Connection problem — your enquiry was not confirmed as sent. Please check your internet connection and try again.';
  }finally{
    button.disabled=false;
    button.innerHTML='Send inquiry <span>↗</span>';
  }
});