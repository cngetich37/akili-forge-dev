export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      advisor_chats: {
        Row: {
          created_at: string
          id: string
          message: string
          response: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          response: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          response?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "advisor_chats_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advisor_usage: {
        Row: {
          id: string
          message_count: number | null
          usage_date: string
          user_id: string
        }
        Insert: {
          id?: string
          message_count?: number | null
          usage_date?: string
          user_id: string
        }
        Update: {
          id?: string
          message_count?: number | null
          usage_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "advisor_usage_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_prompts: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_pro: boolean | null
          title: string
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          is_pro?: boolean | null
          title: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_pro?: boolean | null
          title?: string
        }
        Relationships: []
      }
      dev_tools: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          is_african_built: boolean | null
          name: string
          price_type: string | null
          submitted_by: string | null
          url: string
        }
        Insert: {
          category: string
          created_at?: string
          description: string
          id?: string
          is_african_built?: boolean | null
          name: string
          price_type?: string | null
          submitted_by?: string | null
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_african_built?: boolean | null
          name?: string
          price_type?: string | null
          submitted_by?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "dev_tools_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      job_listings: {
        Row: {
          apply_url: string
          company: string
          created_at: string
          id: string
          location: string
          posted_by: string | null
          salary_range: string | null
          title: string
        }
        Insert: {
          apply_url: string
          company: string
          created_at?: string
          id?: string
          location: string
          posted_by?: string | null
          salary_range?: string | null
          title: string
        }
        Update: {
          apply_url?: string
          company?: string
          created_at?: string
          id?: string
          location?: string
          posted_by?: string | null
          salary_range?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_listings_posted_by_fkey"
            columns: ["posted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mpesa_transactions: {
        Row: {
          amount: number
          checkout_request_id: string
          created_at: string
          id: string
          phone_number: string
          raw_response: Json | null
          status: string | null
          transaction_date: string
          user_id: string
        }
        Insert: {
          amount: number
          checkout_request_id: string
          created_at?: string
          id?: string
          phone_number: string
          raw_response?: Json | null
          status?: string | null
          transaction_date?: string
          user_id: string
        }
        Update: {
          amount?: number
          checkout_request_id?: string
          created_at?: string
          id?: string
          phone_number?: string
          raw_response?: Json | null
          status?: string | null
          transaction_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mpesa_transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          full_name: string | null
          github_link: string | null
          id: string
          interests: string[] | null
          language: string | null
          plan: string | null
          role: string | null
          updated_at: string
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          full_name?: string | null
          github_link?: string | null
          id: string
          interests?: string[] | null
          language?: string | null
          plan?: string | null
          role?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          full_name?: string | null
          github_link?: string | null
          id?: string
          interests?: string[] | null
          language?: string | null
          plan?: string | null
          role?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      schedules: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          end_time: string
          id: string
          start_time: string
          status: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          end_time: string
          id?: string
          start_time: string
          status?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          end_time?: string
          id?: string
          start_time?: string
          status?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedules_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_activities: {
        Row: {
          activity_type: string
          created_at: string
          id: string
          metadata: Json | null
          user_id: string
        }
        Insert: {
          activity_type: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_activities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_advisor_limit: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']