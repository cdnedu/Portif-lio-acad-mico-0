// Captura o formulário pelo ID
const form = document.getElementById('form-contato');

// Verifica se o formulário existe na página
if(form){
  // Evento ao enviar formulário
  form.addEventListener('submit', e => {
    e.preventDefault(); // Impede envio real

    // Captura valores dos campos
    let nome = form.nome.value.trim();
    let email = form.email.value.trim();
    let msg = form.mensagem.value.trim();
    let fb = document.getElementById('feedback');

    // Validação do nome
    if(nome.length < 2){
      fb.textContent = "⚠️ Informe seu nome.";
      fb.hidden = false;
      return;
    }
    // Validação do email
    if(!email.includes('@')){
      fb.textContent = "⚠️ E-mail inválido.";
      fb.hidden = false;
      return;
    }
    // Validação da mensagem
    if(msg.length < 5){
      fb.textContent = "⚠️ Mensagem muito curta.";
      fb.hidden = false;
      return;
    }

    // Sucesso
    fb.textContent = "✅ Mensagem enviada (simulada).";
    fb.hidden = false;
    form.reset();
  });
}
