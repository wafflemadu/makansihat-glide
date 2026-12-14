import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Icon, Screen, TopBar, useT } from "../components/fg";
import { useProfiles } from "../data";
import { useLang } from "../components/i18n";
import { writeLocal, ONBOARDED_KEY } from "../components/local";

// Figma 02 Disclaimer (also opened from Profile > About & disclaimer)
export default function DisclaimerPage() {
  const navigate = useNavigate();
  const t = useT();
  const profiles = useProfiles();
  const [params] = useSearchParams();
  const fromProfile = params.get("from") === "profile";
  const bm = useLang() === "ms"; // the BM frame uses a 10 px gap in the card and an 8 px spacer
  return (
    <Screen>
      <TopBar title={fromProfile ? t("about") : t("beforeStart")} back={fromProfile ? "/profile" : undefined} />
      <div className="g-content gap-16">
        <div className="g-card" style={{ gap: bm ? 10 : 14 }}>
          <Icon name="info" size={40} color="#2E7D32" />
          <p className="t-h2 c-text">{t("guideNotDoctor")}</p>
          {(["disc1", "disc2", "disc3", "disc6", "disc4", "disc5"] as const).map((k) => (
            <p key={k} className="t-body c-text">{t(k)}</p>
          ))}
        </div>
        {fromProfile && (
          // Figma 02b About & credits: the reviewers, as promised in the expert review form.
          <div className="g-card" style={{ gap: 8 }}>
            <p className="t-bodystrong c-text">{t("creditsTitle")}</p>
            <p className="t-body c-text">{t("credits")}</p>
          </div>
        )}
        <div style={{ height: bm ? 8 : 36, flexShrink: 0 }} />
        <Button
          onClick={() => {
            if (fromProfile) return navigate("/profile");
            writeLocal(ONBOARDED_KEY, true);
            navigate(profiles.length ? "/" : "/signup");
          }}
        >
          {fromProfile ? t("backProfile") : t("understand")}
        </Button>
      </div>
    </Screen>
  );
}
