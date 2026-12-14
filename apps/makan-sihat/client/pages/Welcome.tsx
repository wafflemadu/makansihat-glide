import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Chip, Icon, Screen, useT } from "../components/fg";
import { setLang, useLang } from "../components/i18n";
import { useProfiles } from "../data";
import { writeLocal, ONBOARDED_KEY } from "../components/local";

// Figma 01 Welcome
export default function WelcomePage() {
  const navigate = useNavigate();
  const lang = useLang();
  const t = useT();
  const profiles = useProfiles();
  return (
    <Screen>
      <div className="g-content gap-20" style={{ alignItems: "center" }}>
        <div className="g-spacer" />
        <div style={{ width: 112, height: 112, borderRadius: 56, background: "#2E7D32", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="bowl" size={60} color="#fff" />
        </div>
        <p className="t-display c-text" style={{ textAlign: "center" }}>MakanSihat</p>
        <p className="t-body c-muted" style={{ textAlign: "center", width: "100%" }}>{t("tagline")}</p>
        <div className="g-chips" style={{ justifyContent: "center", width: "100%" }}>
          <Chip on={lang === "ms"} onClick={() => setLang("ms")}>Bahasa Melayu</Chip>
          <Chip on={lang === "en"} onClick={() => setLang("en")}>English</Chip>
        </div>
        <div className="g-spacer" />
        <Button onClick={() => navigate("/disclaimer")}>{t("getStarted")}</Button>
        <Button
          secondary
          onClick={() => {
            writeLocal(ONBOARDED_KEY, true);
            navigate(profiles.length ? "/" : "/signup");
          }}
        >
          {t("haveAccount")}
        </Button>
      </div>
    </Screen>
  );
}
