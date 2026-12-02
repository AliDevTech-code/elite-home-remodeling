(function(){
const toggle=document.getElementById('menuToggle');
const drawer=document.getElementById('mobileDrawer');
const backdrop=document.getElementById('drawerBackdrop');
const close=document.getElementById('drawerClose');
function openDrawer(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu');backdrop.hidden=false;document.body.classList.add('drawer-open');close.focus();}
function closeDrawer(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');backdrop.hidden=true;document.body.classList.remove('drawer-open');toggle.focus();}
toggle.addEventListener('click',function(){toggle.getAttribute('aria-expanded')==='true'?closeDrawer():openDrawer();});
close.addEventListener('click',closeDrawer);backdrop.addEventListener('click',closeDrawer);
drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');backdrop.hidden=true;document.body.classList.remove('drawer-open');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')closeDrawer();});
document.getElementById('year').textContent=new Date().getFullYear();
const form=document.getElementById('contactForm');
form.addEventListener('submit',function(e){e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const subject=encodeURIComponent('Home remodeling enquiry - '+data.get('service'));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nPhone: '+(data.get('phone')||'Not provided')+'\nService: '+data.get('service')+'\n\nProject details:\n'+(data.get('message')||'Not provided'));document.getElementById('formStatus').textContent='Your email app will open with the enquiry prepared. Add the company’s verified email address before publishing this site.';window.location.href='mailto:?subject='+subject+'&body='+body;});
})();