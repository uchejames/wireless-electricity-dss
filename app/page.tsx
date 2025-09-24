"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Zap, Settings, BarChart3, Calculator, Lightbulb, Wifi } from "lucide-react"
import EfficiencyCalculator from "@/components/efficiency-calculator"

export default function WirelessElectricityDashboard() {
  const [activeSystem, setActiveSystem] = useState("resonant")

  const systemTypes = [
    { id: "resonant", name: "Resonant Inductive", efficiency: 85, range: "10cm", power: "50W" },
    { id: "radiative", name: "Radiative Beaming", efficiency: 45, range: "10m", power: "1kW" },
    { id: "capacitive", name: "Capacitive Coupling", efficiency: 90, range: "5cm", power: "100W" },
    { id: "magnetic", name: "Magnetic Resonance", efficiency: 75, range: "2m", power: "500W" },
  ]

  const currentSystem = systemTypes.find((s) => s.id === activeSystem) || systemTypes[0]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">WirelessPower DSS</h1>
                <p className="text-sm text-muted-foreground">Decision Support System</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                System Active
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="calculator" className="flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Calculator
            </TabsTrigger>
            <TabsTrigger value="comparison" className="flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              Compare
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* System Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Wireless Power System Selection</CardTitle>
                <CardDescription>Choose the wireless power transmission technology for analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {systemTypes.map((system) => (
                    <Card
                      key={system.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        activeSystem === system.id ? "ring-2 ring-primary bg-primary/5" : ""
                      }`}
                      onClick={() => setActiveSystem(system.id)}
                    >
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-sm mb-2">{system.name}</h3>
                        <div className="space-y-2 text-xs text-muted-foreground">
                          <div className="flex justify-between">
                            <span>Efficiency:</span>
                            <span className="font-medium">{system.efficiency}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Range:</span>
                            <span className="font-medium">{system.range}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Max Power:</span>
                            <span className="font-medium">{system.power}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Current System Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    {currentSystem.name} Analysis
                  </CardTitle>
                  <CardDescription>Real-time performance metrics and system parameters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Power Transfer Efficiency</label>
                      <div className="mt-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold">{currentSystem.efficiency}%</span>
                          <Badge variant={currentSystem.efficiency > 80 ? "default" : "secondary"}>
                            {currentSystem.efficiency > 80 ? "Excellent" : "Good"}
                          </Badge>
                        </div>
                        <Progress value={currentSystem.efficiency} className="h-2" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Operating Range</label>
                      <div className="mt-2">
                        <span className="text-2xl font-bold">{currentSystem.range}</span>
                        <p className="text-sm text-muted-foreground mt-1">Maximum effective distance</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-lg font-semibold">{currentSystem.power}</div>
                      <div className="text-xs text-muted-foreground">Max Power</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">2.4 GHz</div>
                      <div className="text-xs text-muted-foreground">Frequency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">Safe</div>
                      <div className="text-xs text-muted-foreground">SAR Level</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common system operations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate Efficiency
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Wifi className="w-4 h-4 mr-2" />
                    Compare Systems
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Optimize Parameters
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Power Loss</p>
                      <p className="text-2xl font-bold">{100 - currentSystem.efficiency}%</p>
                    </div>
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <Zap className="w-4 h-4 text-red-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Cost Factor</p>
                      <p className="text-2xl font-bold">$0.15/W</p>
                    </div>
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Safety Rating</p>
                      <p className="text-2xl font-bold">A+</p>
                    </div>
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Deployment</p>
                      <p className="text-2xl font-bold">Ready</p>
                    </div>
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Settings className="w-4 h-4 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="calculator">
            <EfficiencyCalculator />
          </TabsContent>

          <TabsContent value="comparison">
            <Card>
              <CardHeader>
                <CardTitle>System Comparison</CardTitle>
                <CardDescription>Compare different wireless power technologies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Wifi className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>System comparison tools will be implemented in the next phase</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis">
            <Card>
              <CardHeader>
                <CardTitle>Decision Analysis</CardTitle>
                <CardDescription>AI-powered recommendations and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Lightbulb className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Decision analytics engine will be implemented in the next phase</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
