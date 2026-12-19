function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Your Profile",
      description:
        "Build your professional profile and showcase your skills, experience, and career goals.",
    },
    {
      number: "02",
      title: "Discover Opportunities",
      description:
        "Explore relevant jobs and find opportunities that match your skills and interests.",
    },
    {
      number: "03",
      title: "Apply & Track",
      description:
        "Apply for jobs and keep track of your applications from one simple dashboard.",
    },
  ]

  return (
    <section className="py-10 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-blue-600 font-semibold">
            HOW IT WORKS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Your Career Journey, Simplified
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            HireFlow AI helps you discover opportunities and manage your job
            search in one place.
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {steps.map((step) => (

            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-xl transition duration-300"
            >

              <div className="text-blue-600 text-sm font-bold">
                {step.number}
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mt-5">
                {step.title}
              </h3>

              <p className="text-slate-600 mt-3 leading-relaxed">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default HowItWorks