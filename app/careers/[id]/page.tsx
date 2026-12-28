import React from 'react';
import { notFound } from 'next/navigation';
import { CareerDetailContent } from '@/components/career/CareerDetailContent';
import { JOB_OPENINGS } from '@/data/jobOpenings';

export function generateStaticParams() {
  return JOB_OPENINGS.map((job) => ({
    id: job.id,
  }));
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = JOB_OPENINGS.find((j) => j.id === id);

  if (!job) {
    notFound();
  }

  return <CareerDetailContent jobId={id} />;
}
