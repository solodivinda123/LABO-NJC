
(function(){
  // Countdown
  const endDate = new Date('Dec 6, 2025 23:59:59').getTime();
  function updateCountdown(){
    const now = Date.now();
    const distance = endDate - now;
    if(distance <= 0){
      document.getElementById('countdown').innerHTML = '<div class="time">Inscriptions terminées</div>';
      return;
    }
    const days = Math.floor(distance / (1000*60*60*24));
    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((distance % (1000*60)) / 1000);
    document.getElementById('days').innerText = String(days).padStart(2,'0');
    document.getElementById('hours').innerText = String(hours).padStart(2,'0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2,'0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2,'0');
  }
  updateCountdown();
  setInterval(updateCountdown,1000);

  // Burger
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mainNav');
  burger && burger.addEventListener('click', function(){
    nav.classList.toggle('active');
    burger.classList.toggle('open');
  });

  // close nav on link click (mobile)
  document.querySelectorAll('#mainNav a').forEach(a=> a.addEventListener('click', ()=>{
    if(nav.classList.contains('active')) nav.classList.remove('active');
  }));
})();
