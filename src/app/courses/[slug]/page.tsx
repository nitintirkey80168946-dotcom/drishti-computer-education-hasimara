import React, { Suspense } from "react";
import { COURSES } from "@/data/courses";
import { CourseClassroomClient } from "@/components/CourseClassroomClient";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

async function ClassroomLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CourseClassroomClient slug={slug} />;
}

export default function CourseClassroomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-semibold text-slate-500">
          Loading classroom...
        </div>
      }
    >
      <ClassroomLoader params={params} />
    </Suspense>
  );
}
