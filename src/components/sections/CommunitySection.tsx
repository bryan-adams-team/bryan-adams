import { Suspense } from "react";
import { connection } from "next/server";
import { getPublicContact } from "@/lib/contact";
import { getContent } from "@/lib/content";
import CommunityForm from "@/components/CommunityForm";

async function Loaded() {
  await connection();
  const [c, t] = await Promise.all([getPublicContact(), getContent()]);

  return (
    <div className="cm-wrap">
      <CommunityForm
        platforms={c.platforms}
        labels={{
          name: t("cm_name"),
          word: t("cm_word"),
          hint: t("cm_hint"),
          submit: t("cm_submit"),
          sending: t("cm_sending"),
          doneTitle: t("cm_done_title"),
          doneText: t("cm_done_text"),
          yourWord: t("cm_your_word"),
          noPlatforms: t("cm_no_platforms"),
        }}
      />
      <p className="cm-hint">{t("cm_disclaimer")}</p>
    </div>
  );
}

export default function CommunitySection() {
  return (
    <section>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <Loaded />
      </Suspense>
    </section>
  );
}