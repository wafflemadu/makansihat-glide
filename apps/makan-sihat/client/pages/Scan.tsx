import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useFoods } from "../data";
import { Button, DemoNotice, Icon, Screen, TopBar, useT } from "../components/fg";

// Figma 09 Photo scan and 10 Scanning. DEMO ONLY: every scan shows Nasi lemak; no photo leaves the phone.
export default function ScanPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const t = useT();
  const foods = useFoods();
  const type = params.get("type") ?? "Lunch";
  const [scanning, setScanning] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const start = () => {
    setScanning(true);
    timer.current = window.setTimeout(() => {
      const preset = foods.find((f) => f.name === "Nasi lemak") ?? foods[0];
      navigate(`/portion?food=${preset?.id ?? "1"}&type=${type}`);
    }, 1500);
  };
  const cancel = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setScanning(false);
  };

  return (
    <Screen>
      <TopBar title={t("scanMeal")} back="/add" />
      <div className="g-content gap-16">
        {scanning ? (
          <div className="g-camera" style={{ gap: 16 }}>
            <svg className="g-spin" width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
              <path d="M72 35.7728C72 42.7207 69.9894 49.5202 66.2109 55.3509C62.4324 61.1815 57.0474 65.7942 50.7055 68.6323C44.3637 71.4705 37.3361 72.4128 30.4706 71.3457C23.6052 70.2785 17.1952 67.2475 12.0141 62.6182C6.83296 57.989 3.10213 51.9594 1.27173 45.2569C-0.558672 38.5544 -0.410439 31.4654 1.69854 24.8453C3.80753 18.2252 7.78714 12.3568 13.1572 7.94823C18.5273 3.53963 25.0584 0.779179 31.9625 -4.85927e-05L32.6893 6.43907C27.0279 7.07804 21.6724 9.3416 17.2689 12.9567C12.8655 16.5717 9.60217 21.3838 7.87281 26.8123C6.14344 32.2408 6.02189 38.0537 7.52282 43.5498C9.02375 49.0458 12.083 53.9901 16.3315 57.786C20.58 61.582 25.8362 64.0675 31.4659 64.9426C37.0956 65.8176 42.8583 65.0449 48.0586 62.7176C53.2588 60.3903 57.6746 56.608 60.773 51.8268C63.8713 47.0457 65.52 41.4701 65.52 35.7728H72Z" fill="#E8F5E9" />
            </svg>
            <p className="t-bodystrong c-white">{t("scanning")}</p>
            <p className="t-small c-white">{t("takes")}</p>
          </div>
        ) : (
          <div className="g-camera">
            <div className="g-guide">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path d="M11 14H37C39.7614 14 42 16.2386 42 19V35C42 37.7614 39.7614 40 37 40H11C8.23858 40 6 37.7614 6 35V19C6 16.2386 8.23858 14 11 14Z" strokeWidth="2" stroke="white" />
                <path d="M31 27C31 30.866 27.866 34 24 34C20.134 34 17 30.866 17 27C17 23.134 20.134 20 24 20C27.866 20 31 23.134 31 27Z" strokeWidth="2" stroke="white" />
                <path d="M17 14L20 9H28L31 14" strokeWidth="2" strokeLinejoin="round" stroke="white" />
              </svg>
              <p className="t-label c-white" style={{ width: 200, textAlign: "center" }}>{t("placeMeal")}</p>
            </div>
          </div>
        )}
        <DemoNotice text={scanning ? t("scanningDemo") : t("scanDemo")} />
        <div className="g-spacer" />
        {scanning ? (
          <Button secondary onClick={cancel}>{t("cancel")}</Button>
        ) : (
          <>
            <Button onClick={start}>{t("takePhoto")}</Button>
            <Button secondary onClick={() => fileRef.current?.click()}>{t("fromGallery")}</Button>
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.length && start()} />
          </>
        )}
      </div>
    </Screen>
  );
}
