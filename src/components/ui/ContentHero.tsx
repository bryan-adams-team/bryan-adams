import { Suspense } from "react";
import { connection } from "next/server";
import SlotHero from "./SlotHero";
import { getContent } from "@/lib/content";
import type { ContentKey } from "@/lib/content-defaults";

type Props = { slot: string; titleKey: ContentKey; textKey?: ContentKey };

async function Loaded({ slot, titleKey, textKey }: Props) {
  await connection();
  const t = await getContent();
  return <SlotHero slot={slot} title={t(titleKey)} text={textKey ? t(textKey) : undefined} />;
}

export default function ContentHero(props: Props) {
  return (
    <Suspense fallback={<section className="page-hero" />}>
      <Loaded {...props} />
    </Suspense>
  );
}