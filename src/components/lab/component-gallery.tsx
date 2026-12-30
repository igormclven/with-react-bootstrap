"use client";

import { BasicDemos } from "@/components/lab/basic-demos";
import { FeedbackDemos } from "@/components/lab/feedback-demos";
import { NavigationDemos } from "@/components/lab/navigation-demos";

export function ComponentGallery() {
  return (
    <div className="gallery-grid">
      <BasicDemos />
      <NavigationDemos />
      <FeedbackDemos />
    </div>
  );
}
