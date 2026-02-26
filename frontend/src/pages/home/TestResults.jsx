import backBtnImg from "../../assets/back.svg";
import HomeChild from "../../components/HomeChild.jsx";
import { useLoaderData, useNavigate } from "react-router-dom";
import EmptyState from "./EmptyState.jsx";
import { moreInfos, precautions } from "../../more_infos.js";
import unauthorizedImg from "../../assets/unauthorized.svg";
import PrecautionItem from "../../components/PrecautionItem.jsx";
import Button from "../../components/Button.jsx";
import { useMemo, useState } from "react";
import axios from "axios";
import { API_BASE_URL, SHARE_RESULTS_ROUTE } from "../../constants.js";

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function getConfidenceMeta(confPct) {
  if (confPct >= 80) return { level: "High", text: "High confidence" };
  if (confPct >= 55) return { level: "Medium", text: "Moderate confidence" };
  return { level: "Low", text: "Low confidence" };
}

function TestResults() {
  const data = useLoaderData();
  const navigate = useNavigate();
  const [shareBtnDisabled, setShareBtnDisabled] = useState(false);

  const backBtnClick = () => navigate(-1);

  const handleShareResultsClick = async () => {
    setShareBtnDisabled(true);
    try {
      const response = await axios.get(API_BASE_URL + SHARE_RESULTS_ROUTE, { withCredentials: true });
      if (response.status === 200) {
        const path = response.data.path;
        await navigator.clipboard.writeText(location.href + path);
        alert("Link copied on clipboard");
      }
    } catch {}
    setShareBtnDisabled(false);
  };

  if (!data) {
    return (
      <EmptyState
        imgSrc={unauthorizedImg}
        heading="Unauthorized!"
        body="You cannot access this page. Please login to access this page."
      />
    );
  }

  if (!data.prediction) {
    return (
      <EmptyState
        imgSrc={unauthorizedImg}
        heading="No Previous Test Found!"
        body="You have to take a test before seeing the results."
      />
    );
  }

  const confidencePct = useMemo(() => {
    const raw = parseFloat(data.predictionConfidence);
    const pct = Math.round(raw * 100);
    return clamp(pct, 0, 100);
  }, [data.predictionConfidence]);

  const meta = useMemo(() => getConfidenceMeta(confidencePct), [confidencePct]);

  const imageSrc = useMemo(() => {
    return `data:${data.imageType};base64,${data.image}`;
  }, [data.imageType, data.image]);

  const aboutText = moreInfos?.[data.prediction] ?? "No description available for this prediction.";
  const precautionsList = precautions ?? [];

  return (
    <HomeChild className="relative px-4 py-10">
      {/* soft background */}
      <div className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-rose-200/25 blur-3xl" />

      <main className="mx-auto w-full max-w-6xl">
        {/* Top bar */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <button
            type="button"
            onClick={backBtnClick}
            className="inline-flex items-center gap-3 text-gray-700 hover:text-black"
          >
            <img src={backBtnImg} alt="Back" className="h-5 w-5" />
            <span className="text-sm font-medium">Back</span>
          </button>

          <nav className="flex items-center gap-3">
            <Button
              text="Share Results"
              filled={false}
              onClick={handleShareResultsClick}
              disabled={shareBtnDisabled}
            />
            <button
              type="button"
              onClick={() => navigate("/take-a-test")}
              className="rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Retake Test
            </button>
          </nav>
        </header>

        {/* Title */}
        <section className="mt-6">
          <h1 className="text-4xl font-bold tracking-tight">Test Results Summary</h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Results are generated from the uploaded image and may vary depending on image quality.
          </p>
        </section>

        <hr className="my-8 border-black/10" />

        {/* Report layout */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Image */}
          <figure>
            <figcaption className="text-sm font-medium text-gray-600">Uploaded image</figcaption>
            <div className="mt-4 overflow-hidden rounded-2xl bg-white/50 ring-1 ring-black/10">
              <img src={imageSrc} alt="Uploaded lesion" className="h-[360px] w-full object-cover" />
            </div>
            <p className="mt-3 text-xs text-gray-500">
              Tip: Use bright light and keep the lesion centered for best results.
            </p>
          </figure>

          {/* Results + More About */}
          <article>
            <dl className="grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs font-medium text-gray-600">Prediction</dt>
                <dd className="mt-2 text-3xl font-bold capitalize text-gray-900">{data.prediction}</dd>
              </div>

              <div className="text-right">
                <dt className="text-xs font-medium text-gray-600">Confidence</dt>
                <dd className="mt-2 text-3xl font-bold text-gray-900">{confidencePct}%</dd>
                <p className="mt-1 text-xs text-gray-600">{meta.text}</p>
              </div>
            </dl>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Model confidence</span>
                <span className="font-semibold text-gray-900">{meta.level}</span>
              </div>

              <progress
                className="mt-2 h-3 w-full overflow-hidden rounded-full"
                value={confidencePct}
                max="100"
              />
              <style>{`
                progress::-webkit-progress-bar { background: rgba(0,0,0,0.08); border-radius: 999px; }
                progress::-webkit-progress-value { background: #000; border-radius: 999px; }
                progress::-moz-progress-bar { background: #000; border-radius: 999px; }
              `}</style>
            </div>

            {/* More About (moved here) */}
            <section className="mt-8">
              <h2 className="text-2xl font-bold capitalize">
                More About {data.prediction}
              </h2>
              <p className="mt-4 text-gray-800 leading-relaxed">
                {aboutText}
              </p>
            </section>
          </article>
        </section>

        <hr className="my-10 border-black/10" />

        {/* Precautions only */}
        <section>
          <h2 className="text-2xl font-bold">Precautions</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {precautionsList.map((precaution, idx) => (
              <PrecautionItem key={idx} {...precaution} />
            ))}
          </div>
        </section>
      </main>
    </HomeChild>
  );
}

export default TestResults;