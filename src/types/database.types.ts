export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      actividades_recientes: {
        Row: {
          accion: string
          created_at: string
          descripcion: string | null
          id: string
          interno_id: string | null
          usuario_id: string | null
        }
        Insert: {
          accion: string
          created_at?: string
          descripcion?: string | null
          id?: string
          interno_id?: string | null
          usuario_id?: string | null
        }
        Update: {
          accion?: string
          created_at?: string
          descripcion?: string | null
          id?: string
          interno_id?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "actividades_recientes_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actividades_recientes_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actividades_recientes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas: {
        Row: {
          created_at: string
          descripcion: string | null
          id: string
          pabellon_id: string | null
          reportado_por: string | null
          resuelta: boolean
          resuelta_por: string | null
          severidad: Database["public"]["Enums"]["severidad_evento"]
          titulo: string
          ubicacion: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          id?: string
          pabellon_id?: string | null
          reportado_por?: string | null
          resuelta?: boolean
          resuelta_por?: string | null
          severidad?: Database["public"]["Enums"]["severidad_evento"]
          titulo: string
          ubicacion?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          id?: string
          pabellon_id?: string | null
          reportado_por?: string | null
          resuelta?: boolean
          resuelta_por?: string | null
          severidad?: Database["public"]["Enums"]["severidad_evento"]
          titulo?: string
          ubicacion?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "alertas_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "pabellones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "v_ocupacion_pabellones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_reportado_por_fkey"
            columns: ["reportado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_resuelta_por_fkey"
            columns: ["resuelta_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      causas_judiciales: {
        Row: {
          created_at: string
          descripcion: string
          estado: string
          id: string
          interno_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          descripcion: string
          estado?: string
          id?: string
          interno_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string
          estado?: string
          id?: string
          interno_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "causas_judiciales_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "causas_judiciales_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      celdas: {
        Row: {
          activa: boolean
          codigo: string
          created_at: string
          id: string
          pabellon_id: string
          updated_at: string
        }
        Insert: {
          activa?: boolean
          codigo: string
          created_at?: string
          id?: string
          pabellon_id: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          codigo?: string
          created_at?: string
          id?: string
          pabellon_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "celdas_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "pabellones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "celdas_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "v_ocupacion_pabellones"
            referencedColumns: ["id"]
          },
        ]
      }
      certificaciones: {
        Row: {
          activo: boolean
          created_at: string
          fecha_obtencion: string | null
          id: string
          interno_id: string
          requisitos: string | null
          tipo: string
          updated_at: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          fecha_obtencion?: string | null
          id?: string
          interno_id: string
          requisitos?: string | null
          tipo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          fecha_obtencion?: string | null
          id?: string
          interno_id?: string
          requisitos?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificaciones_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificaciones_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          facultad_id: string
          id: string
          nombre: string
          updated_at: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          facultad_id: string
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          facultad_id?: string
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_facultad_id_fkey"
            columns: ["facultad_id"]
            isOneToOne: false
            referencedRelation: "facultades"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          fecha_evento: string
          hora_evento: string | null
          id: string
          severidad: Database["public"]["Enums"]["severidad_evento"]
          titulo: string
          ubicacion: string | null
          updated_at: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          fecha_evento?: string
          hora_evento?: string | null
          id?: string
          severidad?: Database["public"]["Enums"]["severidad_evento"]
          titulo: string
          ubicacion?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          fecha_evento?: string
          hora_evento?: string | null
          id?: string
          severidad?: Database["public"]["Enums"]["severidad_evento"]
          titulo?: string
          ubicacion?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      expedientes_academicos: {
        Row: {
          created_at: string
          descripcion: string | null
          estado: string
          id: string
          interno_id: string
          titulo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          estado?: string
          id?: string
          interno_id: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          estado?: string
          id?: string
          interno_id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expedientes_academicos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expedientes_academicos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      facultades: {
        Row: {
          color: string
          created_at: string
          id: string
          nombre: string
          updated_at: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: []
      }
      familiares_internos: {
        Row: {
          activo: boolean
          created_at: string
          familiar_id: string
          id: string
          interno_id: string
          parentesco: string | null
        }
        Insert: {
          activo?: boolean
          created_at?: string
          familiar_id: string
          id?: string
          interno_id: string
          parentesco?: string | null
        }
        Update: {
          activo?: boolean
          created_at?: string
          familiar_id?: string
          id?: string
          interno_id?: string
          parentesco?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "familiares_internos_familiar_id_fkey"
            columns: ["familiar_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "familiares_internos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "familiares_internos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      inscripciones_cursos: {
        Row: {
          calificacion: number | null
          completado: boolean
          created_at: string
          curso_id: string
          fecha_inscripcion: string
          id: string
          interno_id: string
        }
        Insert: {
          calificacion?: number | null
          completado?: boolean
          created_at?: string
          curso_id: string
          fecha_inscripcion?: string
          id?: string
          interno_id: string
        }
        Update: {
          calificacion?: number | null
          completado?: boolean
          created_at?: string
          curso_id?: string
          fecha_inscripcion?: string
          id?: string
          interno_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inscripciones_cursos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inscripciones_cursos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inscripciones_cursos_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      internos: {
        Row: {
          celda_id: string | null
          codigo_interno: string
          conducta_score: number
          created_at: string
          educacion_score: number
          fecha_ingreso: string
          fecha_salida: string | null
          id: string
          pabellon_id: string
          participacion_score: number
          updated_at: string
          usuario_id: string
        }
        Insert: {
          celda_id?: string | null
          codigo_interno: string
          conducta_score?: number
          created_at?: string
          educacion_score?: number
          fecha_ingreso?: string
          fecha_salida?: string | null
          id?: string
          pabellon_id: string
          participacion_score?: number
          updated_at?: string
          usuario_id: string
        }
        Update: {
          celda_id?: string | null
          codigo_interno?: string
          conducta_score?: number
          created_at?: string
          educacion_score?: number
          fecha_ingreso?: string
          fecha_salida?: string | null
          id?: string
          pabellon_id?: string
          participacion_score?: number
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "internos_celda_id_fkey"
            columns: ["celda_id"]
            isOneToOne: false
            referencedRelation: "celdas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internos_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "pabellones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internos_pabellon_id_fkey"
            columns: ["pabellon_id"]
            isOneToOne: false
            referencedRelation: "v_ocupacion_pabellones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      pabellones: {
        Row: {
          capacidad: number
          created_at: string
          id: string
          nombre: string
          updated_at: string
        }
        Insert: {
          capacidad: number
          created_at?: string
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          capacidad?: number
          created_at?: string
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: []
      }
      preguntas_simulacion: {
        Row: {
          created_at: string
          enunciado: string
          id: string
          opcion_correcta: string | null
          opciones: Json
          orden: number
          simulacion_id: string
        }
        Insert: {
          created_at?: string
          enunciado: string
          id?: string
          opcion_correcta?: string | null
          opciones?: Json
          orden?: number
          simulacion_id: string
        }
        Update: {
          created_at?: string
          enunciado?: string
          id?: string
          opcion_correcta?: string | null
          opciones?: Json
          orden?: number
          simulacion_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "preguntas_simulacion_simulacion_id_fkey"
            columns: ["simulacion_id"]
            isOneToOne: false
            referencedRelation: "simulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      progreso_reinsercion: {
        Row: {
          comunicacion: number
          created_at: string
          empatia: number
          id: string
          interno_id: string
          resolucion_conflictos: number
          responsabilidad: number
          updated_at: string
        }
        Insert: {
          comunicacion?: number
          created_at?: string
          empatia?: number
          id?: string
          interno_id: string
          resolucion_conflictos?: number
          responsabilidad?: number
          updated_at?: string
        }
        Update: {
          comunicacion?: number
          created_at?: string
          empatia?: number
          id?: string
          interno_id?: string
          resolucion_conflictos?: number
          responsabilidad?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "progreso_reinsercion_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: true
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progreso_reinsercion_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: true
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
        ]
      }
      simulaciones: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          id: string
          nivel: number
          tipo: string
          titulo: string
          updated_at: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nivel?: number
          tipo: string
          titulo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nivel?: number
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      usuarios: {
        Row: {
          activo: boolean
          created_at: string
          email: string
          id: string
          nombre: string
          pin_hash: string
          rol: Database["public"]["Enums"]["rol_usuario"]
          ultimo_acceso: string | null
          updated_at: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          email: string
          id?: string
          nombre: string
          pin_hash: string
          rol: Database["public"]["Enums"]["rol_usuario"]
          ultimo_acceso?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          email?: string
          id?: string
          nombre?: string
          pin_hash?: string
          rol?: Database["public"]["Enums"]["rol_usuario"]
          ultimo_acceso?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      visitas: {
        Row: {
          autorizado_por: string | null
          codigo_qr: string | null
          created_at: string
          destino: string | null
          estado: Database["public"]["Enums"]["estado_visita"]
          fecha_visita: string
          id: string
          interno_id: string
          tag: Database["public"]["Enums"]["tipo_tag_visita"]
          turno: Database["public"]["Enums"]["turno_visita"] | null
          updated_at: string
          visitante_id: string
        }
        Insert: {
          autorizado_por?: string | null
          codigo_qr?: string | null
          created_at?: string
          destino?: string | null
          estado?: Database["public"]["Enums"]["estado_visita"]
          fecha_visita?: string
          id?: string
          interno_id: string
          tag?: Database["public"]["Enums"]["tipo_tag_visita"]
          turno?: Database["public"]["Enums"]["turno_visita"] | null
          updated_at?: string
          visitante_id: string
        }
        Update: {
          autorizado_por?: string | null
          codigo_qr?: string | null
          created_at?: string
          destino?: string | null
          estado?: Database["public"]["Enums"]["estado_visita"]
          fecha_visita?: string
          id?: string
          interno_id?: string
          tag?: Database["public"]["Enums"]["tipo_tag_visita"]
          turno?: Database["public"]["Enums"]["turno_visita"] | null
          updated_at?: string
          visitante_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitas_autorizado_por_fkey"
            columns: ["autorizado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_interno_id_fkey"
            columns: ["interno_id"]
            isOneToOne: false
            referencedRelation: "v_progreso_internos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_visitante_id_fkey"
            columns: ["visitante_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      v_ocupacion_pabellones: {
        Row: {
          capacidad: number | null
          id: string | null
          nombre: string | null
          ocupacion_actual: number | null
          porcentaje_ocupacion: number | null
        }
        Relationships: []
      }
      v_progreso_internos: {
        Row: {
          codigo_interno: string | null
          comunicacion: number | null
          empatia: number | null
          id: string | null
          nombre_interno: string | null
          pabellon: string | null
          progreso_general: number | null
          resolucion_conflictos: number | null
          responsabilidad: number | null
        }
        Relationships: []
      }
      v_visitas_diarias: {
        Row: {
          codigo_interno: string | null
          estado: Database["public"]["Enums"]["estado_visita"] | null
          fecha_visita: string | null
          id: string | null
          interno_nombre: string | null
          pabellon_destino: string | null
          tag: Database["public"]["Enums"]["tipo_tag_visita"] | null
          turno: Database["public"]["Enums"]["turno_visita"] | null
          visitante_nombre: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      estado_visita:
        | "PENDIENTE"
        | "APROBADA"
        | "RECHAZADA"
        | "FINALIZADA"
        | "CANCELADA"
      rol_usuario: "Administrador" | "Guardia" | "Interno" | "Familiar"
      severidad_evento: "INFO" | "MEDIA" | "ALTA SEVERIDAD" | "CR├ìTICO"
      tipo_tag_visita: "FAMILIAR" | "DELIVERY" | "AUTORIZADO" | "ESPECIAL"
      turno_visita: "MA├æANA" | "TARDE" | "NOCHE"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      estado_visita: [
        "PENDIENTE",
        "APROBADA",
        "RECHAZADA",
        "FINALIZADA",
        "CANCELADA",
      ],
      rol_usuario: ["Administrador", "Guardia", "Interno", "Familiar"],
      severidad_evento: ["INFO", "MEDIA", "ALTA SEVERIDAD", "CR├ìTICO"],
      tipo_tag_visita: ["FAMILIAR", "DELIVERY", "AUTORIZADO", "ESPECIAL"],
      turno_visita: ["MA├æANA", "TARDE", "NOCHE"],
    },
  },
} as const
