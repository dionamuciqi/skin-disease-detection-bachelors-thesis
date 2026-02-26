import { useState } from "react";
import Page from "../../components/Page";
import ContactMethod from "../../components/ContactMethod";

function ContactUs() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2200);
  };

  return (
    <Page className="relative px-4 py-20">
      {/* Floating Background */}
      <div className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-rose-200/25 blur-3xl" />

      <div className="mx-auto w-full max-w-6xl">
        
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Questions about the Skin Cancer Awareness project or the test results?
            Feel free to reach out.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="space-y-8 w-full">

            <ContactMethod
              phone="+38344123456"
              name="Skin Cancer Awareness"
              label="Phone"
              note="Mon–Fri, 09:00–17:00"
            />

            <div className="rounded-3xl border border-black/10 bg-white/60 backdrop-blur-md p-7 shadow-sm transition hover:shadow-xl">
              <h2 className="text-lg font-semibold">
                Response Time
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Typically within{" "}
                <span className="font-semibold text-gray-900">
                  24–48 hours
                </span>.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white/60 backdrop-blur-md p-7 shadow-sm transition hover:shadow-xl">
              <h2 className="text-lg font-semibold">
                Support
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                For questions about the application, test workflow, or technical
                issues, feel free to contact us during working hours.
              </p>
            </div>

          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="rounded-3xl border border-black/10 bg-white/60 backdrop-blur-md p-8 shadow-sm transition hover:shadow-xl">
            
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Send a Message
              </h2>

              {sent && (
                <span className="rounded-full bg-black px-4 py-1 text-xs font-medium text-white">
                  Message Sent
                </span>
              )}
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-pink-300"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  placeholder="Subject"
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-pink-300"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  required
                  rows="6"
                  placeholder="Write your message..."
                  className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-pink-300"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </Page>
  );
}

export default ContactUs; 