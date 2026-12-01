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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      ad_insights: {
        Row: {
          ad_account_id: string
          ad_id: string
          ad_name: string | null
          adset_id: string | null
          adset_name: string | null
          campaign_id: string | null
          campaign_name: string | null
          clicks: number
          date: string
          id: string
          impressions: number
          meta_purchase_value: number
          meta_purchases: number
          reach: number
          spend: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ad_account_id: string
          ad_id: string
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          clicks?: number
          date: string
          id?: string
          impressions?: number
          meta_purchase_value?: number
          meta_purchases?: number
          reach?: number
          spend?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ad_account_id?: string
          ad_id?: string
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          clicks?: number
          date?: string
          id?: string
          impressions?: number
          meta_purchase_value?: number
          meta_purchases?: number
          reach?: number
          spend?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cakto_integrations: {
        Row: {
          created_at: string
          has_secret: boolean
          last_error: string | null
          last_event_at: string | null
          last_event_type: string | null
          user_id: string
          webhook_token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          has_secret?: boolean
          last_error?: string | null
          last_event_at?: string | null
          last_event_type?: string | null
          user_id: string
          webhook_token?: string
        }
        Update: {
          created_at?: string
          has_secret?: boolean
          last_error?: string | null
          last_event_at?: string | null
          last_event_type?: string | null
          user_id?: string
          webhook_token?: string
        }
        Relationships: []
      }
      cakto_secrets: {
        Row: {
          secret: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          secret: string
          updated_at?: string
          user_id: string
        }
        Update: {
          secret?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      meta_connections: {
        Row: {
          ad_account_id: string | null
          ad_account_name: string | null
          connected_at: string
          currency: string | null
          last_error: string | null
          last_sync_at: string | null
          meta_user_name: string | null
          token_expires_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ad_account_id?: string | null
          ad_account_name?: string | null
          connected_at?: string
          currency?: string | null
          last_error?: string | null
          last_sync_at?: string | null
          meta_user_name?: string | null
          token_expires_at?: string | null
          user_id: string
        }
        Update: {
          ad_account_id?: string | null
          ad_account_name?: string | null
          connected_at?: string
          currency?: string | null
          last_error?: string | null
          last_sync_at?: string | null
          meta_user_name?: string | null
          token_expires_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      meta_tokens: {
        Row: {
          access_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sales: {
        Row: {
          ad_id: string | null
          adset_id: string | null
          amount: number
          attribution: string
          campaign_id: string | null
          created_at: string
          currency: string
          fbclid: string | null
          id: string
          last_event_key: string | null
          order_id: string
          payment_method: string | null
          product_id: string | null
          product_name: string | null
          ref_id: string | null
          refunded_at: string | null
          sale_at: string
          sck: string | null
          src: string | null
          status: string
          updated_at: string
          user_id: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          ad_id?: string | null
          adset_id?: string | null
          amount?: number
          attribution?: string
          campaign_id?: string | null
          created_at?: string
          currency?: string
          fbclid?: string | null
          id?: string
          last_event_key?: string | null
          order_id: string
          payment_method?: string | null
          product_id?: string | null
          product_name?: string | null
          ref_id?: string | null
          refunded_at?: string | null
          sale_at?: string
          sck?: string | null
          src?: string | null
          status: string
          updated_at?: string
          user_id: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          ad_id?: string | null
          adset_id?: string | null
          amount?: number
          attribution?: string
          campaign_id?: string | null
          created_at?: string
          currency?: string
          fbclid?: string | null
          id?: string
          last_event_key?: string | null
          order_id?: string
          payment_method?: string | null
          product_id?: string | null
          product_name?: string | null
          ref_id?: string | null
          refunded_at?: string | null
          sale_at?: string
          sck?: string | null
          src?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      sync_runs: {
        Row: {
          error: string | null
          finished_at: string | null
          id: string
          rows_synced: number
          source: string
          started_at: string
          status: string
          trigger: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          finished_at?: string | null
          id?: string
          rows_synced?: number
          source?: string
          started_at?: string
          status?: string
          trigger?: string
          user_id: string
        }
        Update: {
          error?: string | null
          finished_at?: string | null
          id?: string
          rows_synced?: number
          source?: string
          started_at?: string
          status?: string
          trigger?: string
          user_id?: string
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          error: string | null
          event_key: string
          event_type: string
          id: string
          order_id: string | null
          payload: Json | null
          provider: string
          received_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          event_key: string
          event_type: string
          id?: string
          order_id?: string | null
          payload?: Json | null
          provider?: string
          received_at?: string
          status?: string
          user_id: string
        }
        Update: {
          error?: string | null
          event_key?: string
          event_type?: string
          id?: string
          order_id?: string | null
          payload?: Json | null
          provider?: string
          received_at?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
