"use client";

import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function ProductGallery({images, name}: {images: string[]; name: string}) {
  const t = useTranslations("productGallery");
  const [active, setActive] = useState(0);
  const showThumbnails = images.length > 1;

  return <div className="gallery"><div className="gallery-main"><Image key={images[active]} src={images[active]} alt={t("imageAlt", {name, index: active + 1})} fill priority quality={95} sizes="(max-width: 900px) 100vw, 55vw"/><span className="safety-badge"><ShieldCheck/> {t("badge")}</span></div>{showThumbnails&&<div className="thumbs">{images.map((src,index)=><button type="button" key={src} className={index===active?"active":""} onClick={()=>setActive(index)} aria-label={t("showViewAria", {index: index + 1, name})}><Image src={src} alt="" fill quality={90} sizes="120px"/></button>)}</div>}</div>;
}
