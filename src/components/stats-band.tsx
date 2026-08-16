const stats = [
  { value: "520", label: "Students" },
  { value: "68", label: "Faculty" },
  { value: "12:1", label: "Student-teacher ratio" },
  { value: "98%", label: "College acceptance" },
];

export default function StatsBand() {
  return (
    <section aria-label="School statistics" className="border-b border-navy/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-semibold text-terracotta">{stat.value}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-stone">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
