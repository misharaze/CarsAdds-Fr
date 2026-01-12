import React, { useEffect, useState } from "react";
import "./SettingsPage.scss";
import { API_URL } from "../../config/api";
import toast from "react-hot-toast";
import SettingToggle from "../../components/SettingsToggle/SettingsToggle";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    maintenance: false,
    allowRegistration: true,
    emailNotifications: true,
    logLevel: "info",
    theme: "dark"
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/admin/settings`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(r => r.json())
      .then(data => {
        setSettings(data);
        document.documentElement.setAttribute("data-theme", data.theme);
      })
      .finally(() => setLoading(false));
  }, []);

  const update = (key, value) =>
    setSettings(prev => ({ ...prev, [key]: value }));

  const changeTheme = (value) => {
    update("theme", value);
    document.documentElement.setAttribute("data-theme", value);
    localStorage.setItem("theme", value);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/api/admin/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify(settings)
    });

    toast.success("Paramètres enregistrés");
  };

  if (loading)
    return (
      <div className="admin-settings">
        Chargement…
      </div>
    );

  return (
    <div className="admin-settings fade-in">
      <form
        className="admin-settings__content"
        onSubmit={handleSave}
      >
        <section>
          <h2>Mode de fonctionnement</h2>

          <SettingToggle
            title="Maintenance technique"
            desc="Le site est temporairement indisponible"
            value={settings.maintenance}
            onChange={v => update("maintenance", v)}
          />

          <SettingToggle
            title="Inscription"
            desc="Autoriser l’inscription des utilisateurs"
            value={settings.allowRegistration}
            onChange={v => update("allowRegistration", v)}
          />
        </section>

        <section>
          <h2>Notifications</h2>

          <SettingToggle
            title="Notifications par email"
            desc="Envoi d’e-mails aux administrateurs"
            value={settings.emailNotifications}
            onChange={v => update("emailNotifications", v)}
          />

          <div className="settings-row">
            <div className="settings-row__text">
              <h4>Niveau de journalisation</h4>
            </div>

            <select
              value={settings.logLevel}
              onChange={e =>
                update("logLevel", e.target.value)
              }
            >
              <option value="error">Erreurs</option>
              <option value="warn">Avertissements</option>
              <option value="info">Informations</option>
              <option value="debug">Debug</option>
            </select>
          </div>
        </section>

        <section>
          <h2>Thème</h2>

          <div className="settings-row__options">
            <button
              type="button"
              className={`theme-btn ${
                settings.theme === "dark"
                  ? "theme-btn--active"
                  : ""
              }`}
              onClick={() => changeTheme("dark")}
            >
              Sombre
            </button>

            <button
              type="button"
              className={`theme-btn ${
                settings.theme === "light"
                  ? "theme-btn--active"
                  : ""
              }`}
              onClick={() => changeTheme("light")}
            >
              Clair
            </button>
          </div>
        </section>

        <div className="admin-settings__actions">
          <button
            type="submit"
            className="admin-settings__btn"
          >
            Enregistrer les paramètres
          </button>
        </div>
      </form>
    </div>
  );
}
