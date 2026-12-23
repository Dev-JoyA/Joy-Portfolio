"use client";

import { useState } from "react";
import Rosette from "./Rosette";

const NANO_LIMIT = 250;

export default function RegistrationDemo() {
  const [weight, setWeight] = useState(240);
  const nano = weight < NANO_LIMIT;

  const steps = [
    { name: "Sign up", detail: "Owner creates an account" },
    { name: "Approval", detail: "An admin reviews the request" },
    { name: "Invoice", detail: nano ? "Zero fee" : "Registration fee applies", changed: nano },
    { name: "Payment review", detail: "Payment status is checked" },
    { name: "Certificate", detail: "Ready to download" },
  ];

  return (
    <section aria-labelledby="demo-title" className="bg-tint">
      <div className="reveal page grid gap-10 py-12 lg:grid-cols-[1fr_20rem] lg:gap-16 lg:py-16">
        <div>
          <h2 id="demo-title" className="text-2xl font-semibold leading-tight">
            Try a rule I built
          </h2>
          <p className="mt-3 max-w-[60ch] text-muted">
            I added a category for drones under 250 g to the NCAA registration
            platform. Change the weight to see what it does to the journey.
          </p>

          <div className="mt-7 max-w-xl">
            <label htmlFor="weight" className="flex items-baseline justify-between font-semibold">
              Drone weight
              <output htmlFor="weight" className="text-2xl tabular-nums">
                {weight} g
              </output>
            </label>
            <input
              id="weight"
              className="weight mt-1"
              type="range"
              min="50"
              max="900"
              step="10"
              value={weight}
              aria-valuetext={`${weight} grams, ${nano ? "NANO category" : "250 grams or more"}`}
              onChange={(e) => setWeight(Number(e.target.value))}
            />
          </div>

          <ol className="mt-6 grid gap-x-4 sm:grid-cols-5">
            {steps.map((step, i) => (
              <li
                key={step.name}
                className="relative py-2 pl-5 sm:pl-0 sm:pt-4"
              >
                <span
                  key={nano ? "nano" : "standard"}
                  aria-hidden="true"
                  className={`step-bar absolute left-0 top-0 h-full w-1 sm:h-1 sm:w-full ${
                    step.changed ? "bg-signal" : "bg-teal"
                  }`}
                  style={{ "--step": i }}
                />
                <p className="font-semibold leading-snug">{step.name}</p>
                <p
                  className={`mt-1 text-[0.9375rem] leading-snug ${
                    step.changed ? "font-semibold text-signal" : "text-muted"
                  }`}
                >
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <figure className="mx-auto w-full max-w-xs self-center">
          <div className="border border-teal bg-paper p-2 shadow-[0_0_60px_-12px_rgb(45_212_191/0.45)]">
            <div className="border border-teal/40 px-5 pb-5 pt-4 text-center">
              <p className="text-lg font-semibold text-teal">Sample certificate</p>
              <Rosette seed={weight / 10} className="mx-auto my-2 w-44 text-teal" />
              <dl className="grid grid-cols-2 gap-y-1 text-left text-[0.9375rem]">
                <dt className="text-muted">Weight</dt>
                <dd className="text-right font-semibold tabular-nums">{weight} g</dd>
                <dt className="text-muted">Category</dt>
                <dd className="text-right font-semibold">{nano ? "NANO" : "250 g and over"}</dd>
                <dt className="text-muted">Fee</dt>
                <dd className={`text-right font-semibold ${nano ? "text-signal" : ""}`}>
                  {nano ? "Zero" : "Applies"}
                </dd>
              </dl>
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            A simplified illustration, not an NCAA document. Each weight draws
            its own seal.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
