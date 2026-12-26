import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseLock from "@/components/CaseLock";
import { LOCKED_CASES, isLockedCase } from "@/data/lockedCases";
import { getCaseStudy } from "@/data/caseStudyContent";
import { sideProjects } from "@/data/home";
import styles from "./Locked.module.css";

/**
 * The lock screen a visitor sees at /work/<slug> before unlocking. The
 * middleware rewrites the study's URL here, so the address bar keeps the
 * study's URL and unlocking reloads straight into it.
 */
export function generateStaticParams() {
  return LOCKED_CASES.map((slug) => ({ slug }));
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function LockedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!isLockedCase(slug) || !study) notFound();
  const band =
    sideProjects.find((p) => p.links.some((l) => l.href === `/work/${slug}`))
      ?.band ?? "#101012";

  return (
    <main
      className={styles.page}
      style={{ "--band": band } as React.CSSProperties}
    >
      <Link href="/#side-projects" className={styles.back}>
        <span aria-hidden="true">←</span> Back to side projects
      </Link>
      <div className={styles.panel}>
        <p className={styles.eyebrow}>Case study</p>
        <h1 className={styles.title}>{study.project}</h1>
        <p className={styles.note}>This case study is password protected.</p>
        <CaseLock slug={slug} project={study.project} variant="page" />
      </div>
    </main>
  );
}
