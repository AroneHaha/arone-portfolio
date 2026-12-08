import type { Metadata } from "next";
import { Workspace } from "@/components/shell/Workspace";
import { NotFound } from "@/sections/NotFound";
import { notFound } from "@/data/site";

export const metadata: Metadata = { title: notFound.title };

// Unmatched URLs keep the workspace shell; only the editor content changes.
export default function NotFoundPage() {
  return (
    <Workspace>
      <NotFound />
    </Workspace>
  );
}
