import { Suspense } from "react";
import { connection } from "next/server";
import PageHero from "./PageHero";
import { getSlotImage } from "@/lib/site-images";

type Props = { slot: string; title: string; text?: string };

async function Loaded({ slot, title, text }: Props) {
  await connection();
  const img = await getSlotImage(slot);

  return (
    <PageHero
      title={title}
      text={text}
      image={img?.url}
      focus={img?.focus}
      credit={img?.credit || undefined}
    />
  );
}

export default function SlotHero(props: Props) {
  return (
    <Suspense fallback={<PageHero title={props.title} text={props.text} />}>
      <Loaded {...props} />
    </Suspense>
  );
}