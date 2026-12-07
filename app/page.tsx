import { VehicleSelector } from '@/components/vehicle-selector'
import { cms } from '@/lib/cms'

export default async function HomePage() {
  const [entries, homepage] = await Promise.all([
    cms.getEntries('vehicles'),
    cms.getEntry('homepage', 'principal'),
  ])
  const vehicles = entries.map((entry) => entry.data).sort((a, b) => a.order - b.order)

  return <VehicleSelector vehicles={vehicles} homepage={homepage?.data} />
}
