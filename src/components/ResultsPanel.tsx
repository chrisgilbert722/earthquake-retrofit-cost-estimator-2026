import { EarthquakeRetrofitResult } from '../logic/earthquakeRetrofitCalculations';
interface Props { result: EarthquakeRetrofitResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (
        <div className="results-panel">
            <h2>Estimated Retrofit Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total seismic retrofit investment</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.foundationBoltingCost)}</div><div className="stat-label">Foundation Bolting</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.crippleWallBracingCost)}</div><div className="stat-label">Cripple Wall Bracing</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.waterHeaterStrappingCost)}</div><div className="stat-label">Water Heater Strap</div></div>
            </div>
        </div>
    );
}
