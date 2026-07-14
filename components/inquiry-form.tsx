"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";
import { contact } from "@/data/site";

const projectTypes = ["indoor", "trampoline", "toddler", "ninja"] as const;

function linkedEmail(message: string, email: string) {
  const emailIndex = message.indexOf(email);

  if (emailIndex < 0) return message;

  return <>
    {message.slice(0, emailIndex)}
    <a href={`mailto:${email}`}>{email}</a>
    {message.slice(emailIndex + email.length)}
  </>;
}

export function InquiryForm() {
  const t = useTranslations("inquiryForm");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    const successMessage = t("successText", {email: contact.email});

    return <div className="form-success"><CheckCircle2/><h2>{t("successTitle")}</h2><p>{linkedEmail(successMessage, contact.email)}</p><button className="button" type="button" onClick={()=>setSent(false)}>{t("sendAnother")}</button></div>;
  }

  return <form className="inquiry-form" onSubmit={submit}><div><span className="form-step">{t("eyebrow")}</span><h2>{t("title")}</h2><p>{t("requiredHint")}</p></div><fieldset><legend>{t("projectTypeLabel")}</legend><div className="choice-grid">{projectTypes.map((typeId,index)=><label key={typeId}><input id={`project-type-${typeId}`} type="radio" name="projectType" value={typeId} defaultChecked={index===0}/><span>{t(`projectTypes.${typeId}`)}</span></label>)}</div></fieldset><div className="field-row"><label>{t("nameLabel")}<input required name="name" autoComplete="name" placeholder={t("namePlaceholder")}/></label><label>{t("companyLabel")}<input name="company" autoComplete="organization" placeholder={t("companyPlaceholder")}/></label></div><div className="field-row"><label>{t("emailLabel")}<input required type="email" name="email" autoComplete="email" placeholder={t("emailPlaceholder")}/></label><label>{t("phoneLabel")}<input name="phone" autoComplete="tel" placeholder={t("phonePlaceholder")}/></label></div><div className="field-row"><label>{t("countryLabel")}<input required name="country" placeholder={t("countryPlaceholder")}/></label><label>{t("areaLabel")}<input name="area" placeholder={t("areaPlaceholder")}/></label></div><label>{t("visionLabel")}<textarea required name="message" rows={5} placeholder={t("visionPlaceholder")}/></label><label className="consent"><input required type="checkbox" name="consent"/> <span>{t("consent")}</span></label><button className="button submit-button" type="submit">{t("submit")} <Send/></button></form>;
}
