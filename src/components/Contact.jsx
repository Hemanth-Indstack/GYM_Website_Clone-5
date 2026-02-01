export default function Contact() {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-20">
        <div>
          <h2 className="text-3xl font-bold mb-4">Have something to say?</h2>
          <p className="text-gray-600">
            Let us know your questions or concerns.
          </p>
        </div>

        <form className="space-y-6">
          <input className="w-full border-b p-2" placeholder="Name" />
          <input className="w-full border-b p-2" placeholder="Email" />
          <button className="px-8 py-3 bg-purple-600 text-white rounded-full">
            Contact us
          </button>
        </form>
      </div>
    </section>
  );
}
