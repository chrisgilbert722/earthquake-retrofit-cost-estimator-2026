import { EarthquakeRetrofitResult, EarthquakeRetrofitInput } from '../logic/earthquakeRetrofitCalculations';
interface Props { result: EarthquakeRetrofitResult; inputs: EarthquakeRetrofitInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const foundationLabels: Record<string, string> = { slab: 'Concrete Slab', crawlspace: 'Crawlspace', raised: 'Raised Foundation' };
    const levelLabels: Record<string, string> = { basic: 'Basic', standard: 'Standard', comprehensive: 'Comprehensive' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Category</th><th style={{ textAlign: 'right' }}>Cost</th></tr></thead>
            <tbody>
                <tr><td>Foundation Type</td><td style={{ textAlign: 'right' }}>{foundationLabels[inputs.foundationType]}</td></tr>
                <tr><td>Retrofit Level</td><td style={{ textAlign: 'right' }}>{levelLabels[inputs.retrofitLevel]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Foundation Bolting</td><td style={{ textAlign: 'right' }}>{fmt(result.foundationBoltingCost)}</td></tr>
                {result.crippleWallBracingCost > 0 && <tr><td>Cripple Wall Bracing</td><td style={{ textAlign: 'right' }}>{fmt(result.crippleWallBracingCost)}</td></tr>}
                <tr><td>Water Heater Strapping</td><td style={{ textAlign: 'right' }}>{fmt(result.waterHeaterStrappingCost)}</td></tr>
                {result.chimneyBracingCost > 0 && <tr><td>Chimney Bracing</td><td style={{ textAlign: 'right' }}>{fmt(result.chimneyBracingCost)}</td></tr>}
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.totalCostHigh <= 5000 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Total Retrofit Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
