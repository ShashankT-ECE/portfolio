// Fitness page data. null shows a dash. Photos are picked up by file name:
//   src/assets/life/fitness-before.jpg  and  src/assets/life/fitness-now.jpg

export const fitness = {
  transformation: {
    before: { year: null as number | null, weightKg: null as number | null },
    now: { year: null as number | null, weightKg: null as number | null },
  },
  // Personal records, in kg.
  records: [
    { lift: 'Bench press', kg: null as number | null },
    { lift: 'Squat', kg: null as number | null },
    { lift: 'Deadlift', kg: null as number | null },
  ],
  trainingSince: null as number | null,
  note: 'TODO: two lines on my routine and what discipline in the gym taught me.',
};
