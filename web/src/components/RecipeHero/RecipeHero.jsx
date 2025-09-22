const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-white via-green-50 to-white px-6 py-24 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 md:flex-row">
        {/* Text Content */}
        <div className="animate-fade-in-up flex-1 text-center md:text-left">
          <h1 className="text-4xl font-extrabold leading-tight text-green-800 md:text-5xl">
            Cook with Passion, <br className="hidden md:block" />
            Eat with Joy 🍲
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Explore a world of flavors — curated for every mood and moment.
          </p>
          <a
            href="#recipes"
            className="mt-6 inline-block rounded-full bg-green-600 px-7 py-3 text-base font-semibold text-white shadow-md transition hover:scale-105 hover:bg-green-700"
          >
            🌿 Explore Recipes
          </a>
        </div>

        {/* Hero Image */}
        <div className="relative flex-1">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Tasty Dishes"
            className="mx-auto w-full max-w-md rounded-3xl shadow-xl"
          />
          <div className="absolute -bottom-4 -right-4 animate-bounce rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700 shadow">
            Fresh & Hot 🔥
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
