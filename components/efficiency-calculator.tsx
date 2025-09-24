"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Calculator, Zap, AlertTriangle, CheckCircle } from "lucide-react"

interface CalculationResult {
  efficiency: number
  powerLoss: number
  transferredPower: number
  safetyRating: string
  recommendations: string[]
}

export default function EfficiencyCalculator() {
  const [systemType, setSystemType] = useState("resonant")
  const [inputPower, setInputPower] = useState([100])
  const [distance, setDistance] = useState([10])
  const [frequency, setFrequency] = useState([2.4])
  const [coilDiameter, setCoilDiameter] = useState([15])
  const [alignment, setAlignment] = useState([100])
  const [result, setResult] = useState<CalculationResult | null>(null)

  const systemTypes = {
    resonant: { name: "Resonant Inductive", baseEfficiency: 0.85, optimalRange: 10 },
    radiative: { name: "Radiative Beaming", baseEfficiency: 0.45, optimalRange: 1000 },
    capacitive: { name: "Capacitive Coupling", baseEfficiency: 0.9, optimalRange: 5 },
    magnetic: { name: "Magnetic Resonance", baseEfficiency: 0.75, optimalRange: 200 },
  }

  const calculateEfficiency = () => {
    const system = systemTypes[systemType as keyof typeof systemTypes]
    const distanceValue = distance[0]
    const frequencyValue = frequency[0]
    const coilDiameterValue = coilDiameter[0]
    const alignmentValue = alignment[0] / 100
    const inputPowerValue = inputPower[0]

    // Simplified efficiency calculation based on wireless power principles
    let efficiency = system.baseEfficiency

    // Distance factor (inverse square law approximation)
    const distanceFactor = Math.max(0.1, 1 - (distanceValue / system.optimalRange) ** 2)
    efficiency *= distanceFactor

    // Frequency optimization (resonant frequency matching)
    const frequencyFactor =
      systemType === "resonant"
        ? Math.max(0.7, 1 - Math.abs(frequencyValue - 6.78) / 10) // 6.78 MHz is optimal for resonant
        : Math.max(0.8, 1 - Math.abs(frequencyValue - 2.4) / 5) // 2.4 GHz for others
    efficiency *= frequencyFactor

    // Coil size factor
    const coilFactor = Math.min(1.2, Math.max(0.6, coilDiameterValue / 20))
    efficiency *= coilFactor

    // Alignment factor
    efficiency *= alignmentValue

    // Power level factor (efficiency typically decreases at very high power)
    const powerFactor = inputPowerValue > 500 ? Math.max(0.8, 1 - (inputPowerValue - 500) / 2000) : 1
    efficiency *= powerFactor

    // Clamp efficiency between 5% and 95%
    efficiency = Math.max(0.05, Math.min(0.95, efficiency))

    const powerLoss = inputPowerValue * (1 - efficiency)
    const transferredPower = inputPowerValue * efficiency

    // Safety rating based on power density and frequency
    let safetyRating = "Safe"
    if (inputPowerValue > 1000 || frequencyValue > 10) {
      safetyRating = "Caution"
    }
    if (inputPowerValue > 2000 || frequencyValue > 20) {
      safetyRating = "Warning"
    }

    // Generate recommendations
    const recommendations = []
    if (efficiency < 0.5) {
      recommendations.push("Consider reducing transmission distance")
      recommendations.push("Optimize coil alignment for better coupling")
    }
    if (distanceValue > system.optimalRange * 0.8) {
      recommendations.push("Distance exceeds optimal range for this system")
    }
    if (alignmentValue < 0.9) {
      recommendations.push("Improve coil alignment to increase efficiency")
    }
    if (systemType === "resonant" && Math.abs(frequencyValue - 6.78) > 1) {
      recommendations.push("Tune frequency closer to 6.78 MHz for resonant systems")
    }

    setResult({
      efficiency: efficiency * 100,
      powerLoss,
      transferredPower,
      safetyRating,
      recommendations,
    })
  }

  useEffect(() => {
    calculateEfficiency()
  }, [systemType, inputPower, distance, frequency, coilDiameter, alignment])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Parameters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              System Parameters
            </CardTitle>
            <CardDescription>Configure your wireless power system parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="system-type">System Type</Label>
              <Select value={systemType} onValueChange={setSystemType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(systemTypes).map(([key, system]) => (
                    <SelectItem key={key} value={key}>
                      {system.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Input Power: {inputPower[0]}W</Label>
              <Slider value={inputPower} onValueChange={setInputPower} max={3000} min={1} step={1} className="w-full" />
            </div>

            <div className="space-y-2">
              <Label>Distance: {distance[0]}cm</Label>
              <Slider value={distance} onValueChange={setDistance} max={500} min={1} step={1} className="w-full" />
            </div>

            <div className="space-y-2">
              <Label>Frequency: {frequency[0]}MHz</Label>
              <Slider value={frequency} onValueChange={setFrequency} max={30} min={0.1} step={0.1} className="w-full" />
            </div>

            <div className="space-y-2">
              <Label>Coil Diameter: {coilDiameter[0]}cm</Label>
              <Slider
                value={coilDiameter}
                onValueChange={setCoilDiameter}
                max={50}
                min={5}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Alignment: {alignment[0]}%</Label>
              <Slider value={alignment} onValueChange={setAlignment} max={100} min={50} step={1} className="w-full" />
            </div>

            <Button onClick={calculateEfficiency} className="w-full">
              <Calculator className="w-4 h-4 mr-2" />
              Recalculate
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Calculation Results
            </CardTitle>
            <CardDescription>Power transfer efficiency and system performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {result && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-3xl font-bold text-primary">{result.efficiency.toFixed(1)}%</div>
                    <div className="text-sm text-muted-foreground">Efficiency</div>
                  </div>
                  <div className="text-center p-4 bg-secondary/50 rounded-lg">
                    <div className="text-3xl font-bold">{result.transferredPower.toFixed(1)}W</div>
                    <div className="text-sm text-muted-foreground">Transferred Power</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Power Loss:</span>
                    <span className="font-semibold">{result.powerLoss.toFixed(1)}W</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Safety Rating:</span>
                    <Badge
                      variant={
                        result.safetyRating === "Safe"
                          ? "default"
                          : result.safetyRating === "Caution"
                            ? "secondary"
                            : "destructive"
                      }
                      className="flex items-center gap-1"
                    >
                      {result.safetyRating === "Safe" ? (
                        <CheckCircle className="w-3 h-3" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" />
                      )}
                      {result.safetyRating}
                    </Badge>
                  </div>
                </div>

                {result.recommendations.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Recommendations:</h4>
                    <ul className="space-y-1">
                      {result.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Technical Details */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Analysis</CardTitle>
          <CardDescription>Detailed breakdown of efficiency factors</CardDescription>
        </CardHeader>
        <CardContent>
          {result && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium">Distance Impact</h4>
                <p className="text-sm text-muted-foreground">
                  Power transfer efficiency decreases with distance due to field coupling reduction. Current distance:{" "}
                  {distance[0]}cm
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Frequency Tuning</h4>
                <p className="text-sm text-muted-foreground">
                  Optimal frequency depends on system type. Resonant systems work best at 6.78 MHz. Current frequency:{" "}
                  {frequency[0]}MHz
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Coil Design</h4>
                <p className="text-sm text-muted-foreground">
                  Larger coils generally provide better coupling but may reduce efficiency at high frequencies. Current
                  diameter: {coilDiameter[0]}cm
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
