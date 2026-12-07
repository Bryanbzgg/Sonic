import { VehicleSelector } from '@/components/vehicle-selector'
import { cms } from '@/lib/cms'

export default async function HomePage() {
  const entries = await cms.getEntries('vehicles')
  const vehicles = entries.map((entry) => entry.data).sort((a, b) => a.order - b.order)

  return <VehicleSelector vehicles={vehicles} />
}
