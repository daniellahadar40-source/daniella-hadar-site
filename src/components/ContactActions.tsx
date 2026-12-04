"use client";

import Button from "@/components/ui/Button";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { toWhatsAppNumber } from "@/lib/phone";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";

type ContactActionsProps = {
  phone?: string;
  email?: string;
  showValues?: boolean;
  centered?: boolean;
  className?: string;
};

export default function ContactActions({
  phone,
  email,
  showValues = false,
  centered = false,
  className,
}: ContactActionsProps) {
  const { lang } = useLanguage();
  if (!phone && !email) return null;

  const classes = ["flex flex-wrap gap-3", centered ? "justify-center" : "justify-start", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="group" aria-label={pick(ui.contactActions.groupAria, lang)}>
      {phone && (
        <Button
          href={`https://wa.me/${toWhatsAppNumber(phone)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-40 gap-2"
          aria-label={showValues ? `${pick(ui.contactActions.whatsappAriaWithValue, lang)} ${phone}` : pick(ui.contactActions.whatsappAria, lang)}
        >
          <WhatsAppIcon width={19} height={19} aria-hidden="true" />
          <span className="flex min-w-0 flex-wrap items-center gap-x-2">
            <span>{pick(ui.contactActions.whatsappLabel, lang)}</span>
            {showValues && <span className="font-normal" dir="ltr">{phone}</span>}
          </span>
        </Button>
      )}
      {phone && (
        <Button
          href={`tel:${phone}`}
          variant="sage"
          className="min-w-40 gap-2"
          aria-label={showValues ? `${pick(ui.contactActions.callAriaWithValue, lang)} ${phone}` : pick(ui.contactActions.callAria, lang)}
        >
          <PhoneIcon width={19} height={19} aria-hidden="true" />
          <span className="flex min-w-0 flex-wrap items-center gap-x-2">
            <span>{pick(ui.contactActions.callLabel, lang)}</span>
            {showValues && <span className="font-normal" dir="ltr">{phone}</span>}
          </span>
        </Button>
      )}
      {email && (
        <Button
          href={`mailto:${email}`}
          variant="terracotta-outline"
          className="min-w-40 gap-2"
          aria-label={showValues ? `${pick(ui.contactActions.emailAriaWithValue, lang)} ${email}` : pick(ui.contactActions.emailAria, lang)}
        >
          <MailIcon width={19} height={19} aria-hidden="true" />
          <span className="flex min-w-0 flex-wrap items-center gap-x-2">
            <span>{pick(ui.contactActions.emailLabel, lang)}</span>
            {showValues && <span className="break-all font-normal" dir="ltr">{email}</span>}
          </span>
        </Button>
      )}
    </div>
  );
}
