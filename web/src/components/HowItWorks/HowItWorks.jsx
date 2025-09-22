const HowItWorks = () => (
  <section className="mx-auto my-16 max-w-5xl rounded-lg bg-green-50 px-8 py-16 text-center shadow-md">
    <h2 className="mb-12 text-4xl font-extrabold text-green-700">
      How It Works
    </h2>
    <div className="flex flex-col justify-around gap-12 md:flex-row">
      <div className="flex max-w-xs flex-col items-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-2xl font-bold text-white">
          1
        </div>
        <h3 className="mb-2 text-xl font-semibold">Find a Recipe</h3>
        <p className="text-gray-700">
          Browse or search for delicious recipes that suit your taste and mood.
        </p>
      </div>

      <div className="flex max-w-xs flex-col items-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-2xl font-bold text-white">
          2
        </div>
        <h3 className="mb-2 text-xl font-semibold">Follow Instructions</h3>
        <p className="text-gray-700">
          Get step-by-step instructions to prepare your chosen dish easily.
        </p>
      </div>

      <div className="flex max-w-xs flex-col items-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-2xl font-bold text-white">
          3
        </div>
        <h3 className="mb-2 text-xl font-semibold">Enjoy & Share</h3>
        <p className="text-gray-700">
          Enjoy your meal and share your favorite recipes with friends and
          family.
        </p>
      </div>
    </div>
  </section>
)

export default HowItWorks
