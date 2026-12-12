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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agent_analytics: {
        Row: {
          agent_role: string | null
          confidence: string | null
          created_at: string
          emotion: string | null
          id: string
          intent: string | null
          is_simulation: boolean | null
          response_time_ms: number | null
          retry_count: number | null
          session_id: string
          task_success: boolean | null
        }
        ComputedFields: never
        Insert: {
          agent_role?: string | null
          confidence?: string | null
          created_at?: string
          emotion?: string | null
          id?: string
          intent?: string | null
          is_simulation?: boolean | null
          response_time_ms?: number | null
          retry_count?: number | null
          session_id: string
          task_success?: boolean | null
        }
        Update: {
          agent_role?: string | null
          confidence?: string | null
          created_at?: string
          emotion?: string | null
          id?: string
          intent?: string | null
          is_simulation?: boolean | null
          response_time_ms?: number | null
          retry_count?: number | null
          session_id?: string
          task_success?: boolean | null
        }
        Relationships: []
      }
      agent_goals: {
        Row: {
          completed_steps: number | null
          created_at: string
          goal_description: string
          id: string
          session_id: string
          status: string | null
          total_steps: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_steps?: number | null
          created_at?: string
          goal_description: string
          id?: string
          session_id: string
          status?: string | null
          total_steps?: number | null
          updated_at?: string
        }
        Update: {
          completed_steps?: number | null
          created_at?: string
          goal_description?: string
          id?: string
          session_id?: string
          status?: string | null
          total_steps?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      behavior_patterns: {
        Row: {
          confidence_score: number | null
          created_at: string
          id: string
          is_automated: boolean | null
          last_occurred_at: string | null
          occurrence_count: number | null
          pattern_key: string
          pattern_type: string
          pattern_value: string
          session_id: string
          user_approved: boolean | null
        }
        ComputedFields: never
        Insert: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          is_automated?: boolean | null
          last_occurred_at?: string | null
          occurrence_count?: number | null
          pattern_key: string
          pattern_type: string
          pattern_value: string
          session_id: string
          user_approved?: boolean | null
        }
        Update: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          is_automated?: boolean | null
          last_occurred_at?: string | null
          occurrence_count?: number | null
          pattern_key?: string
          pattern_type?: string
          pattern_value?: string
          session_id?: string
          user_approved?: boolean | null
        }
        Relationships: []
      }
      confidence_logs: {
        Row: {
          action_taken: string
          confidence_score: number
          created_at: string
          id: string
          reasoning: string | null
          session_id: string
          task_type: string
          threshold_used: number | null
        }
        ComputedFields: never
        Insert: {
          action_taken: string
          confidence_score: number
          created_at?: string
          id?: string
          reasoning?: string | null
          session_id: string
          task_type: string
          threshold_used?: number | null
        }
        Update: {
          action_taken?: string
          confidence_score?: number
          created_at?: string
          id?: string
          reasoning?: string | null
          session_id?: string
          task_type?: string
          threshold_used?: number | null
        }
        Relationships: []
      }
      conversation_memory: {
        Row: {
          created_at: string
          id: string
          memory_key: string
          memory_type: string
          memory_value: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          memory_key: string
          memory_type: string
          memory_value: string
          session_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          memory_key?: string
          memory_type?: string
          memory_value?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      conversation_summaries: {
        Row: {
          created_at: string
          id: string
          message_count: number | null
          session_id: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_count?: number | null
          session_id: string
          summary: string
        }
        Update: {
          created_at?: string
          id?: string
          message_count?: number | null
          session_id?: string
          summary?: string
        }
        Relationships: []
      }
      error_recovery_logs: {
        Row: {
          alternative_strategy: string | null
          created_at: string
          error_reason: string
          final_status: string
          id: string
          original_task: string
          retry_count: number | null
          session_id: string
        }
        ComputedFields: never
        Insert: {
          alternative_strategy?: string | null
          created_at?: string
          error_reason: string
          final_status: string
          id?: string
          original_task: string
          retry_count?: number | null
          session_id: string
        }
        Update: {
          alternative_strategy?: string | null
          created_at?: string
          error_reason?: string
          final_status?: string
          id?: string
          original_task?: string
          retry_count?: number | null
          session_id?: string
        }
        Relationships: []
      }
      task_workflows: {
        Row: {
          created_at: string
          execution_time_ms: number | null
          id: string
          input_params: Json | null
          last_replayed_at: string | null
          output_result: Json | null
          replay_count: number | null
          session_id: string
          status: string | null
          task_description: string | null
          task_name: string
          workflow_steps: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          execution_time_ms?: number | null
          id?: string
          input_params?: Json | null
          last_replayed_at?: string | null
          output_result?: Json | null
          replay_count?: number | null
          session_id: string
          status?: string | null
          task_description?: string | null
          task_name: string
          workflow_steps: NonNullable<Json>
        }
        Update: {
          created_at?: string
          execution_time_ms?: number | null
          id?: string
          input_params?: Json | null
          last_replayed_at?: string | null
          output_result?: Json | null
          replay_count?: number | null
          session_id?: string
          status?: string | null
          task_description?: string | null
          task_name?: string
          workflow_steps?: NonNullable<Json>
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          created_at: string
          id: string
          session_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          session_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          session_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      owns_session: { Args: { p_session_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
