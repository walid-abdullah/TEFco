import { homeDefaults } from "@/content/home";
import { pricesDefaults } from "@/content/prices";
import BrandLogo from "./BrandLogo";

export default function CompareSection({ content = homeDefaults.comparison, plans = pricesDefaults.monthlyPackages }) {
  const startingPrice = Math.min(...plans.map((plan) => plan.monthlyPrice)).toLocaleString("en-US");
  const columns = [content.firstColumn, content.secondColumn, content.ourColumnLabel];

  return (
    <section className="sg-section sg-compare">
      <div className="container">
        <span className="section-subtitle">{content.eyebrow}</span>
        <h2>{content.title}<br /><span className="combination-font">{content.accent}</span></h2>
        <table className="sg-compare-table" data-rise>
          <thead>
            <tr>
              <td />
              {columns.slice(0, -1).map((column) => <th scope="col" key={column}>{column}</th>)}
              <th scope="col"><BrandLogo layout="wordmark" variant="color-on-violet" className="sg-compare-logo" /></th>
            </tr>
          </thead>
          <tbody>
            {content.rows.map((row) => (
              <tr key={row.topic}>
                <th scope="row">{row.topic}</th>
                {[row.inHouse, row.freelancer, row.us.replace("{price}", `$${startingPrice}`)].map((cell, index) => <td key={columns[index]} data-label={columns[index]}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
