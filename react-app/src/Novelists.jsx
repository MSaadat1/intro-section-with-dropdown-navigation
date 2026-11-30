import "./index.css";
import { FeatureData, Company } from "./pageData";
export function Novelists({
  handleCompany,
  handleFeature,
  active,
  activeCompany,
}) {
  return (
    <>
      <ul className="navUl">
        <li>
          Features{" "}
          <button className="li-btn" onClick={handleFeature}>
            <img
              src={
                active
                  ? `${import.meta.env.BASE_URL}images/icon-arrow-up.svg`
                  : `${import.meta.env.BASE_URL}images/icon-arrow-down.svg`
              }
              alt="icon-arrow"
            />
          </button>
          {active && (
            <ul className="activeList">
              {FeatureData.map((item) => (
                <li className="activeList-items" key={item.id}>
                  <img src={item.icon} alt="icon" />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
        <li>
          Company{" "}
          <button className="li-btn" onClick={handleCompany}>
            <img
              src={
                activeCompany
                  ? `${import.meta.env.BASE_URL}images/icon-arrow-up.svg`
                  : `${import.meta.env.BASE_URL}images/icon-arrow-down.svg`
              }
              alt="icon-arrow"
            />
          </button>
          {activeCompany && (
            <ul className="company-activeList">
              {Company.map((item) => (
                <li key={item.id} className="activeList-items">
                  {item.name}
                </li>
              ))}
            </ul>
          )}
        </li>
        <li>Careers</li>
        <li>About</li>
      </ul>
    </>
  );
}
