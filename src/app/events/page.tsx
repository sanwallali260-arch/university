const EventsPage = () => {
  const events = [
    {
      title: "Tech Fest 2025 🚀",
      date: "March 10, 2025",
      description: "A festival showcasing innovation, coding competitions, and AI workshops.",
    },
    {
      title: "Cultural Night 🎭",
      date: "April 2, 2025",
      description: "A night of music, dance, and theater by talented students.",
    },
    {
      title: "Career Fair 💼",
      date: "May 15, 2025",
      description: "Meet top companies, attend interviews, and explore internships.",
    },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">Upcoming Events</h2>
      <ul className="space-y-6">
        {events.map((event, index) => (
          <li key={index} className="p-4 border rounded-lg shadow">
            <h3 className="text-xl font-semibold">{event.title}</h3>
            <p className="text-gray-600">{event.date}</p>
            <p className="text-gray-700 mt-2">{event.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default EventsPage;
