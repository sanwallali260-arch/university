const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-blue-800 mb-6">
        Welcome to UniEvents 🎉
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Stay updated with all university activities! From seminars and workshops 
        to cultural fests and hackathons, we bring every event to your fingertips.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-6">
        <img
          src="lali1"
          alt="University Event"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
        <img
          src="lali2"
          alt="Seminar"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
};

export default HomePage;
