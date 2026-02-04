import { EarthquakeRetrofitInput } from '../logic/earthquakeRetrofitCalculations';
interface Props { inputs: EarthquakeRetrofitInput; setInputs: React.Dispatch<React.SetStateAction<EarthquakeRetrofitInput>>; }
export default function InputCard({ inputs, setInputs }: Props) {
    const update = <K extends keyof EarthquakeRetrofitInput>(key: K, value: EarthquakeRetrofitInput[K]) => setInputs(prev => ({ ...prev, [key]: value }));
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Home Size</label><select value={inputs.homeSize} onChange={e => update('homeSize', e.target.value as EarthquakeRetrofitInput['homeSize'])}><option value="small">Small (under 1,200 sq ft)</option><option value="medium">Medium (1,200-2,500 sq ft)</option><option value="large">Large (over 2,500 sq ft)</option></select></div>
                <div className="input-group"><label>Foundation Type</label><select value={inputs.foundationType} onChange={e => update('foundationType', e.target.value as EarthquakeRetrofitInput['foundationType'])}><option value="slab">Concrete Slab</option><option value="crawlspace">Crawlspace</option><option value="raised">Raised Foundation</option></select></div>
                <div className="input-group"><label>Cripple Walls Present?</label><select value={inputs.crippleWalls} onChange={e => update('crippleWalls', e.target.value as EarthquakeRetrofitInput['crippleWalls'])}><option value="no">No</option><option value="yes">Yes</option></select></div>
                <div className="input-group"><label>Retrofit Level</label><select value={inputs.retrofitLevel} onChange={e => update('retrofitLevel', e.target.value as EarthquakeRetrofitInput['retrofitLevel'])}><option value="basic">Basic</option><option value="standard">Standard</option><option value="comprehensive">Comprehensive</option></select></div>
                <div className="input-group"><label>Seismic Risk Region</label><select value={inputs.region} onChange={e => update('region', e.target.value as EarthquakeRetrofitInput['region'])}><option value="low">Low Risk</option><option value="moderate">Moderate Risk</option><option value="high">High Risk (California, Pacific Northwest)</option></select></div>
            </div>
        </div>
    );
}
