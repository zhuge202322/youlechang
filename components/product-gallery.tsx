"use client";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";

export function ProductGallery({images,name}:{images:string[];name:string}){
 const [active,setActive]=useState(0);
 const showThumbnails=images.length>1;
 return <div className="gallery"><div className="gallery-main"><Image key={images[active]} src={images[active]} alt={`${name} view ${active+1}`} fill priority quality={95} sizes="(max-width: 900px) 100vw, 55vw"/><span className="safety-badge"><ShieldCheck/> Safety Focused</span></div>{showThumbnails&&<div className="thumbs">{images.map((src,i)=><button type="button" key={src} className={i===active?"active":""} onClick={()=>setActive(i)} aria-label={`Show view ${i+1}`}><Image src={src} alt="" fill quality={90} sizes="120px"/></button>)}</div>}</div>
}
