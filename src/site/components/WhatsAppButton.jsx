import { MessageCircle } from "lucide-react";
import { site } from "@/site/data/site";

export const WhatsAppButton = ({
  msg,
  children,
  variant = "primary",
  className = "",
  testid = "whatsapp-button",
}) => {
  const texto = encodeURIComponent(msg || site.whatsapp.mensagem);
  const href = `https://wa.me/${site.whatsapp.numero}?text=${texto}`;
  const base =
    variant === "primary" ? "btn-primary" : variant === "gold" ? "btn-primary !bg-gold !text-noite hover:!bg-gold-deep hover:!border-gold-deep" : "btn-ghost";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testid}
      title={site.whatsapp.provisorio ? "Número provisório — aguardando confirmação da liderança" : undefined}
      className={base}
    >
      <MessageCircle size={17} aria-hidden="true" />
      {children}
    </a>
  );
};
