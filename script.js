let clientWeb = null;

const clientId = "ESP8266" + Math.floor(Math.random() * 900) + 100;
clientWeb = new Paho.MQTT.Client("broker.emqx.io", 8084, clientId);
//clientWeb = new Paho.MQTT.Client("broker.hivemq.com", 8884, clientId);

clientWeb.connect({
    useSSL: true,
    timeout: 5,
    onSuccess: function(){
        alert(`Conectado com sucesso!!`)
    },
    onFailure: function (){
        alert(`A conexão falhou!`)
    }
})

function setLamp(on){
  isOn = Boolean(on);

  lamp.classList.toggle('on', isOn);

  // Atualiza acessibilidade e texto
  toggleBtn.setAttribute('aria-checked', String(isOn));
  toggleBtn.setAttribute('aria-pressed', String(isOn));
  toggleBtn.textContent = isOn ? 'Apagar' : 'Acender';
  statusText.textContent = isOn ? 'Aceso' : 'Apagado';

  lamp.setAttribute('aria-hidden', 'false');
  lamp.setAttribute('aria-label', isOn ? 'Lâmpada acesa' : 'Lâmpada apagada');


  if (isOn) {
    document.body.classList.add('balada');
  } else {
    document.body.classList.remove('balada');
  }
}
