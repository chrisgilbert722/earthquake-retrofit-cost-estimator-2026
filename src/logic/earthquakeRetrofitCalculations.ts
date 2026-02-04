export interface EarthquakeRetrofitInput {
    homeSize: 'small' | 'medium' | 'large';
    foundationType: 'slab' | 'crawlspace' | 'raised';
    crippleWalls: 'no' | 'yes';
    retrofitLevel: 'basic' | 'standard' | 'comprehensive';
    region: 'low' | 'moderate' | 'high';
}

export interface EarthquakeRetrofitResult {
    totalCostLow: number;
    totalCostHigh: number;
    foundationBoltingCost: number;
    crippleWallBracingCost: number;
    waterHeaterStrappingCost: number;
    chimneyBracingCost: number;
    avgRetrofitCost: number;
}

export function calculateEarthquakeRetrofit(input: EarthquakeRetrofitInput): EarthquakeRetrofitResult {
    // Foundation bolting base costs by foundation type
    const foundationBoltingBase: Record<string, { low: number; high: number }> = {
        slab: { low: 500, high: 1500 },
        crawlspace: { low: 2500, high: 5000 },
        raised: { low: 4000, high: 8000 }
    };

    // Home size multipliers
    const sizeMultipliers: Record<string, number> = {
        small: 0.8,
        medium: 1.0,
        large: 1.35
    };

    // Retrofit level multipliers
    const levelMultipliers: Record<string, number> = {
        basic: 0.7,
        standard: 1.0,
        comprehensive: 1.5
    };

    // Regional multipliers
    const regionMultipliers: Record<string, number> = {
        low: 0.85,
        moderate: 1.0,
        high: 1.30
    };

    const sizeMult = sizeMultipliers[input.homeSize];
    const levelMult = levelMultipliers[input.retrofitLevel];
    const regionMult = regionMultipliers[input.region];

    // Foundation bolting
    const boltingBase = foundationBoltingBase[input.foundationType];
    const foundationBoltingCostLow = Math.round(boltingBase.low * sizeMult * regionMult);
    const foundationBoltingCostHigh = Math.round(boltingBase.high * sizeMult * regionMult);

    // Cripple wall bracing (if applicable)
    let crippleWallBracingCostLow = 0;
    let crippleWallBracingCostHigh = 0;
    if (input.crippleWalls === 'yes' && input.foundationType !== 'slab') {
        crippleWallBracingCostLow = Math.round(2000 * sizeMult * levelMult * regionMult);
        crippleWallBracingCostHigh = Math.round(5000 * sizeMult * levelMult * regionMult);
    }

    // Water heater strapping
    const waterHeaterStrappingCostLow = Math.round(50 * regionMult);
    const waterHeaterStrappingCostHigh = Math.round(200 * regionMult);

    // Chimney bracing (for standard and comprehensive)
    let chimneyBracingCostLow = 0;
    let chimneyBracingCostHigh = 0;
    if (input.retrofitLevel !== 'basic') {
        chimneyBracingCostLow = Math.round(500 * regionMult);
        chimneyBracingCostHigh = Math.round(2000 * regionMult);
    }

    // Apply retrofit level multiplier to foundation bolting
    const adjustedFoundationLow = Math.round(foundationBoltingCostLow * levelMult);
    const adjustedFoundationHigh = Math.round(foundationBoltingCostHigh * levelMult);

    const totalCostLow = adjustedFoundationLow + crippleWallBracingCostLow + waterHeaterStrappingCostLow + chimneyBracingCostLow;
    const totalCostHigh = adjustedFoundationHigh + crippleWallBracingCostHigh + waterHeaterStrappingCostHigh + chimneyBracingCostHigh;

    return {
        totalCostLow,
        totalCostHigh,
        foundationBoltingCost: Math.round((adjustedFoundationLow + adjustedFoundationHigh) / 2),
        crippleWallBracingCost: Math.round((crippleWallBracingCostLow + crippleWallBracingCostHigh) / 2),
        waterHeaterStrappingCost: Math.round((waterHeaterStrappingCostLow + waterHeaterStrappingCostHigh) / 2),
        chimneyBracingCost: Math.round((chimneyBracingCostLow + chimneyBracingCostHigh) / 2),
        avgRetrofitCost: Math.round((totalCostLow + totalCostHigh) / 2)
    };
}
