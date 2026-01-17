import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contacts.css';

export function Contacts() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // No Vite, usamos import.meta.env e o prefixo VITE_
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          alert("MENSAGEM TRANSMITIDA COM SUCESSO! 🚀");
          form.current.reset();
      }, (error) => {
          console.log(error.text);
          alert("FALHA NA TRANSMISSÃO: Verifique o console para detalhes.");
      })
      .finally(() => {
          setIsSending(false);
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container animate-fade">
        <div className="terminal-window">
          <div className="terminal-digital-rain"></div>
          
          <div className="terminal-header">
            <div className="terminal-dots">
              <span></span><span></span><span></span>
            </div>
            <div className="terminal-title">Dê um feedback ou entre em contato!</div>
            <div className="terminal-status">ONLINE</div>
          </div>

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <div className="form-row">
              <div className="input-box">
                <label>NOME</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Digite seu Nome..." 
                  required 
                />
              </div>
              
              <div className="input-box">
                <label>EMAIL</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Digite seu email..." 
                  required 
                />
              </div>
            </div>

            <div className="input-box">
              <label>MENSAGEM</label>
              <textarea 
                name="message" 
                rows="6" 
                placeholder="Digite uma mensagem..." 
                required
              ></textarea>
            </div>

            <div className="form-footer">
              <div className="encryption-info">
                <span>ENC: AES-256</span>
                <span>SEC: LEVEL_01</span>
              </div>
              
              <button 
                type="submit" 
                className="terminal-btn" 
                disabled={isSending}
              >
                {isSending ? "ENVIANDO..." : "ENVIAR_MENSAGEM"}
              </button>
            </div>
          </form>

          <div className="corner-detail tl"></div>
          <div className="corner-detail tr"></div>
          <div className="corner-detail bl"></div>
          <div className="corner-detail br"></div>
        </div>
      </div>
    </section>
  );
}