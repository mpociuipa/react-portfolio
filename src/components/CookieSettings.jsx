import { useState } from "react";
import "./styles/cookie.css";

export default function CookieSettings({ close }) {
  // Įsikelti esamus pasirinkimus, kad vartotojas matytų ir galėtų ATŠAUKTI.
  const existing = (() => {
    try {
      return JSON.parse(localStorage.getItem("cookiePreferences") || "{}");
    } catch {
      return {};
    }
  })();

  const [analytics, setAnalytics] = useState(existing.analytics === true);

  const [marketing, setMarketing] = useState(existing.marketing === true);

  const save = () => {
    localStorage.setItem(
      "cookieConsent",
      JSON.stringify({
        type: "custom",
        date: new Date().toISOString(),
      }),
    );

    localStorage.setItem(
      "cookiePreferences",
      JSON.stringify({
        analytics,
        marketing,
      }),
    );

    window.dispatchEvent(new Event("consentchange"));
    close();
  };

  return (
    <div className="cookie">
      <div className="cookie__box">
        <h2>Cookie Preferences</h2>

        <p>Select which cookies you would like to allow.</p>

        <label>
          <input type="checkbox" checked disabled />
          Necessary Cookies
        </label>

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
          />
          Analytics Cookies
        </label>

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
          />
          Marketing Cookies
        </label>

        <br />
        <br />

        <div className="cookie__buttons">
          <button className="cookie__secondary" onClick={close}>
            Cancel
          </button>
          <button className="cookie__primary" onClick={save}>
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
