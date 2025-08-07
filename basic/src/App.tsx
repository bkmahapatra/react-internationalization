import { useState } from "react";
import "./App.css";
import { useTranslation } from "react-i18next";

function App() {
  const [count, setCount] = useState(0);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <main>
      <h1>{t("title")}</h1>

      <div className="content">
        <p>{t("description")}</p>

        <ul>
          <li>{t("features.feature1")}</li>
          <li>{t("features.feature2")}</li>
          <li>{t("features.feature3")}</li>
        </ul>

        <i>{t("author", { author: "Bk Mahapatra" })}</i>
      </div>

      <div className="buttonGroup">
        <button
          onClick={() => {
            changeLanguage("en");
            setCount(count + 1);
          }}
        >
          {t("languages.en")}
        </button>
        <button
          onClick={() => {
            changeLanguage("fr");
            setCount(count + 1);
          }}
        >
          {t("languages.fr")}
        </button>
      </div>

      <p>{t("count", { count })}</p>
    </main>
  );
}

export default App;
