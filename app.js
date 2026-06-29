(function(){
  if (typeof window.gsap === 'undefined') return;
  gsap.from('.card', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.08,
    scrollTrigger: {
      trigger: '.bento',
      start: 'top 80%'
    }
  });
})();