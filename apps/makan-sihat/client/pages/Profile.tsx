import React from "react";
import { Link, Navigate } from "react-router-dom";
import { signOut } from "../../auth";
import { useLoading, useMyEmail, useProfiles } from "../data";
import { setLang, useLang } from "../components/i18n";
import { Button, C, Icon, Screen, TopBar, useT, type Key } from "../components/fg";

function Row({ title, sub, to, onClick }: { title: string; sub: string; to?: string; onClick?: () => void }) {
  const body = (
    <>
      <span className="g-rowtext">
        <p className="t-bodymed c-text">{title}</p>
        <p className="t-small c-muted">{sub}</p>
      </span>
      <Icon name="chevron" size={22} color={C.muted} />
    </>
  );
  return to ? <Link to={to} className="g-row">{body}</Link> : <button type="button" className="g-row" onClick={onClick}>{body}</button>;
}

// Figma 12 Profile
export default function ProfilePage() {
  const t = useT();
  const lang = useLang();
  const profiles = useProfiles();
  const email = useMyEmail();
  const loading = useLoading("profiles");
  if (loading) return <Screen nav><div /></Screen>;
  const p = profiles[0];
  if (!p) return <Navigate to="/profile/new" replace />;

  const conds: Key[] = [];
  if (p.highBloodPressure) conds.push("bp");
  if (p.diabetes) conds.push("diabetes");
  if (p.highCholesterol) conds.push("cholesterol");
  const condText = conds.length ? conds.map((k) => t(k)).join(", ") : t("none");

  return (
    <Screen nav>
      <TopBar title={t("profile")} />
      <div className="g-content gap-16">
        <div className="g-card" style={{ flexDirection: "row", gap: 14, alignItems: "center", height: 100 }}>
          <span style={{ width: 56, height: 56, borderRadius: 28, background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, lineHeight: "30px", fontWeight: 600, flexShrink: 0 }}>
            {(p.name.trim()[0] ?? "?").toUpperCase()}
          </span>
          <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <p className="t-bodystrong c-text">{p.name}</p>
            <p className="t-small c-muted" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email}</p>
          </span>
        </div>

        <div className="g-rows">
          <Row title={t("myConditions")} sub={condText} to="/profile/new" />
          <Row title={t("reminders")} sub={t("remindersSub")} to="/reminders" />
          <Row title={t("language")} sub={t("langName")} onClick={() => setLang(lang === "ms" ? "en" : "ms")} />
          <Row title={t("uploadReport")} sub={t("demoOnly")} to="/report" />
          <Row title={t("about")} sub={t("notMedical")} to="/disclaimer?from=profile" />
        </div>

        <div className="g-spacer" />
        <Button secondary onClick={() => signOut()}>{t("logOut")}</Button>
      </div>
    </Screen>
  );
}
