import { Mail, MessageSquare, Flower2, Cpu, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../constants';
import { useLanguage } from '../i18n/LanguageProvider';
import { ContactApiError, submitContact } from '../api/contact';

const Contact = () => {
  const { translate } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: ''
  });
  const [status, setStatus] = useState<'idle' | "sending" | 'success' | 'error' | 'rate-limited'>('idle');
  const [retryAfterSeconds, setRetryAfterSeconds] = useState(180);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitContact(formData);
      setFormData({ name: '', email: '', message: '', website: '' });
      setStatus('success');
    } catch (error) {
      if (error instanceof ContactApiError && error.code === 'CONTACT_RATE_LIMITED') {
        setRetryAfterSeconds(error.retryAfterSeconds ?? 180);
        setStatus('rate-limited');
      } else {
        setStatus('error');
      }
    }
  };

  return (
    <section
      id="kontakt"
      className="relative overflow-hidden bg-gradient-to-br from-secondary to-muted px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 opacity-10">
        <Flower2 className="w-40 h-40 text-primary" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-10">
        <Flower2 className="w-32 h-32 text-destructive" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mb-12 text-center sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full mb-4 border-2 border-primary/30">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="text-foreground">{translate("contact")}</span>
          </div>
          <h2 className="mb-6 text-3xl text-foreground sm:text-4xl md:text-5xl">
            {translate("lets_talk")}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {translate("chat_prompt")}
            <br />
            {translate("send_message")}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">

          <div className="rounded-2xl border-2 border-primary/20 bg-white p-5 shadow-lg sm:p-8">
            <h3 className="mb-6 text-xl text-foreground sm:text-2xl">{translate("contact_form")}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="absolute -left-[10000px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="name" className="block text-foreground mb-2">
                  {translate("name")}
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-primary/30 bg-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder={translate("your_name")}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-primary/30 bg-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="twoj@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-foreground mb-2">
                  {translate("message")}
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-primary/30 bg-muted focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder={translate("write_message")}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-primary text-white py-3 rounded-xl hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:cursor-wait disabled:opacity-70"
              >
                <Send className="w-5 h-5" />
                {status === "sending" ? translate("sending") : translate("send")}
              </button>
              {status === 'success' && <p role="status" className="text-sm text-green-700">{translate("thanks_your")}</p>}
              {status === 'rate-limited' && <p role="alert" className="text-sm text-red-700">{translate("message_already", { minutes: Math.max(1, Math.ceil(retryAfterSeconds / 60)) })}</p>}
              {status === 'error' && <p role="alert" className="text-sm text-red-700">{translate("your_message")}</p>}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 md:flex md:h-full md:flex-col">
            <div className="rounded-2xl border-2 border-primary/20 bg-white p-5 shadow-lg sm:p-8">
              <h3 className="mb-6 text-xl text-foreground sm:text-2xl">{translate("find_me")}</h3>

              <div className="space-y-4">
                <a
                  href={SOCIAL_LINKS.email}
                  className="group flex min-w-0 items-center gap-3 rounded-xl bg-muted p-3 transition-colors hover:bg-secondary sm:gap-4 sm:p-4"
                >
                  <div className="bg-primary rounded-full p-3 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-muted-foreground text-sm">Email</div>
                    <div className="break-all text-foreground">{PERSONAL_INFO.email}</div>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center gap-3 rounded-xl bg-muted p-3 transition-colors hover:bg-secondary sm:gap-4 sm:p-4"
                >
                  <div className="bg-green-light rounded-full p-3 group-hover:scale-110 transition-transform">
                    <FaGithub className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-muted-foreground text-sm">GitHub</div>
                    <div className="text-foreground">@Bartosz007</div>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center gap-3 rounded-xl bg-muted p-3 transition-colors hover:bg-secondary sm:gap-4 sm:p-4"
                >
                  <div className="bg-accent rounded-full p-3 group-hover:scale-110 transition-transform">
                    <FaLinkedinIn className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-muted-foreground text-sm">LinkedIn</div>
                    <div className="text-foreground">{PERSONAL_INFO.fullName}</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-destructive to-accent p-5 text-white md:flex-1 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-12 h-12 flex-shrink-0" />
                <h3 className="text-2xl">{translate("working_on")}</h3>
              </div>
              <p className="text-white/90">
                {translate("sonoff_controller")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

