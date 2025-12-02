// Pequenos comportamentos: acessibilidade e smooth scroll
document.addEventListener('DOMContentLoaded', function(){
  // add keyboard focus styles for links (simple enhancement)
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('focus', () => el.classList.add('focus'));
    el.addEventListener('blur', () => el.classList.remove('focus'));
  });
});
