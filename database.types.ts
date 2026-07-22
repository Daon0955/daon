export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      artists: {
        Row: {
          bio: string | null
          created_at: string
          display_order: number
          id: string
          image_url: string | null
          name: string
          program_id: string | null
          role: string | null
          updated_at: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          name: string
          program_id?: string | null
          role?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          name?: string
          program_id?: string | null
          role?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "artists_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      festivals: {
        Row: {
          created_at: string
          description: string | null
          end_date: string
          hero_image_url: string | null
          id: string
          location: string | null
          name: string
          slug: string
          start_date: string
          status: string
          tagline: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          end_date: string
          hero_image_url?: string | null
          id?: string
          location?: string | null
          name: string
          slug: string
          start_date: string
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string
          hero_image_url?: string | null
          id?: string
          location?: string | null
          name?: string
          slug?: string
          start_date?: string
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          category: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
          status: string
          subject: string | null
        }
        Insert: {
          category?: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          status?: string
          subject?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      program_schedules: {
        Row: {
          capacity: number | null
          created_at: string
          end_time: string
          event_date: string
          id: string
          program_id: string
          stage: string | null
          start_time: string
        }
        Insert: {
          capacity?: number | null
          created_at?: string
          end_time: string
          event_date: string
          id?: string
          program_id: string
          stage?: string | null
          start_time: string
        }
        Update: {
          capacity?: number | null
          created_at?: string
          end_time?: string
          event_date?: string
          id?: string
          program_id?: string
          stage?: string | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_schedules_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          category: string
          created_at: string
          description: string | null
          display_order: number
          festival_id: string
          id: string
          image_seed: string | null
          image_url: string | null
          is_featured: boolean
          tag: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          display_order?: number
          festival_id: string
          id?: string
          image_seed?: string | null
          image_url?: string | null
          is_featured?: boolean
          tag?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          display_order?: number
          festival_id?: string
          id?: string
          image_seed?: string | null
          image_url?: string | null
          is_featured?: boolean
          tag?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "programs_festival_id_fkey"
            columns: ["festival_id"]
            isOneToOne: false
            referencedRelation: "festivals"
            referencedColumns: ["id"]
          },
        ]
      }
      registrations: {
        Row: {
          created_at: string
          email: string
          headcount: number
          id: string
          name: string
          note: string | null
          phone: string | null
          program_id: string | null
          status: string
        }
        Insert: {
          created_at?: string
          email: string
          headcount?: number
          id?: string
          name: string
          note?: string | null
          phone?: string | null
          program_id?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          note?: string | null
          phone?: string | null
          program_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "registrations_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]
