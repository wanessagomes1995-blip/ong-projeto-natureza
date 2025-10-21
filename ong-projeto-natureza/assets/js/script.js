document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('form-voluntario');
  if(form){
    const msg = document.getElementById('form-msg');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      msg.classList.remove('visually-hidden');
      msg.textContent = 'Obrigado! Seu cadastro foi recebido (simulação).';
      form.reset();
    });
  }
});
