import {
  getInternosRegistrados,
  getVisitasHoy,
  getAlertasActivas,
  getOcupacionCampus,
  getEstudiantesPorFacultad,
  getEventosFeed,
} from "@/actions/dashboard"
import { DashboardClient } from "./dashboard-client"

export default async function AdminDashboardPage() {
  const [internosRegistrados, visitasHoy, alertasActivas, ocupacion, estudiantesPorFacultad, eventos] =
    await Promise.all([
      getInternosRegistrados(),
      getVisitasHoy(),
      getAlertasActivas(),
      getOcupacionCampus(),
      getEstudiantesPorFacultad(),
      getEventosFeed(),
    ])

  return (
    <DashboardClient
      internosRegistrados={internosRegistrados}
      visitasHoy={visitasHoy}
      alertasActivas={alertasActivas}
      ocupacion={ocupacion}
      estudiantesPorFacultad={estudiantesPorFacultad}
      eventos={eventos}
    />
  )
}
