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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      activity_events: {
        Row: {
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
          summary: string
          verb: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
          summary: string
          verb: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
          summary?: string
          verb?: string
        }
        Relationships: []
      }
      approval_requests: {
        Row: {
          action: string
          assigned_role: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          entity_id: string | null
          entity_type: string
          id: string
          priority: string
          reason: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          assigned_role?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          priority?: string
          reason?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          action?: string
          assigned_role?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          priority?: string
          reason?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          ip: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          ip?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      commissions: {
        Row: {
          approved_at: string | null
          basis_amount: number
          commission_amount: number
          commission_number: string
          created_at: string
          earned_at: string
          id: string
          order_id: string | null
          paid_at: string | null
          rate: number
          reseller_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          basis_amount?: number
          commission_amount?: number
          commission_number: string
          created_at?: string
          earned_at?: string
          id?: string
          order_id?: string | null
          paid_at?: string | null
          rate?: number
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          basis_amount?: number
          commission_amount?: number
          commission_number?: string
          created_at?: string
          earned_at?: string
          id?: string
          order_id?: string | null
          paid_at?: string | null
          rate?: number
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          billing_address: NonNullable<Json>
          company_name: string | null
          created_at: string
          customer_code: string
          email: string | null
          id: string
          name: string
          phone: string | null
          reseller_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_address?: NonNullable<Json>
          company_name?: string | null
          created_at?: string
          customer_code: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          billing_address?: NonNullable<Json>
          company_name?: string | null
          created_at?: string
          customer_code?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      incentives: {
        Row: {
          created_at: string
          criteria: NonNullable<Json>
          description: string | null
          ends_at: string | null
          id: string
          incentive_type: string
          name: string
          starts_at: string | null
          status: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criteria?: NonNullable<Json>
          description?: string | null
          ends_at?: string | null
          id?: string
          incentive_type?: string
          name: string
          starts_at?: string | null
          status?: string
          updated_at?: string
          value?: number
        }
        Update: {
          created_at?: string
          criteria?: NonNullable<Json>
          description?: string | null
          ends_at?: string | null
          id?: string
          incentive_type?: string
          name?: string
          starts_at?: string | null
          status?: string
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          link: string | null
          metadata: NonNullable<Json>
          read_at: string | null
          recipient_id: string
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          link?: string | null
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_id: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          link?: string | null
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_id?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          line_total: number
          order_id: string
          product_id: string | null
          quantity: number
          tax_amount: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          line_total?: number
          order_id: string
          product_id?: string | null
          quantity?: number
          tax_amount?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          id?: string
          line_total?: number
          order_id?: string
          product_id?: string | null
          quantity?: number
          tax_amount?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          customer_id: string | null
          fulfilled_at: string | null
          id: string
          notes: string | null
          order_number: string
          ordered_at: string
          payment_status: string
          reseller_id: string | null
          status: string
          subtotal: number
          tax_amount: number
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          fulfilled_at?: string | null
          id?: string
          notes?: string | null
          order_number: string
          ordered_at?: string
          payment_status?: string
          reseller_id?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          fulfilled_at?: string | null
          id?: string
          notes?: string | null
          order_number?: string
          ordered_at?: string
          payment_status?: string
          reseller_id?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      payouts: {
        Row: {
          amount: number
          approved_at: string | null
          created_at: string
          hold_reason: string | null
          id: string
          payment_method: string
          payment_reference: string | null
          payout_number: string
          processed_at: string | null
          requested_at: string
          reseller_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approved_at?: string | null
          created_at?: string
          hold_reason?: string | null
          id?: string
          payment_method?: string
          payment_reference?: string | null
          payout_number: string
          processed_at?: string | null
          requested_at?: string
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          approved_at?: string | null
          created_at?: string
          hold_reason?: string | null
          id?: string
          payment_method?: string
          payment_reference?: string | null
          payout_number?: string
          processed_at?: string | null
          requested_at?: string
          reseller_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payouts_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          list_price: number
          name: string
          sku: string
          status: string
          tax_rate: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          list_price?: number
          name: string
          sku: string
          status?: string
          tax_rate?: number
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          list_price?: number
          name?: string
          sku?: string
          status?: string
          tax_rate?: number
          updated_at?: string
        }
        Relationships: []
      }
      reseller_applications: {
        Row: {
          application_number: string
          company_name: string
          contact_name: string | null
          created_at: string
          decided_at: string | null
          email: string
          id: string
          payload: NonNullable<Json>
          phone: string | null
          requested_type: string
          review_notes: string | null
          reviewer_id: string | null
          risk_score: number
          status: string
          submitted_at: string
          territory_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_number: string
          company_name: string
          contact_name?: string | null
          created_at?: string
          decided_at?: string | null
          email: string
          id?: string
          payload?: NonNullable<Json>
          phone?: string | null
          requested_type?: string
          review_notes?: string | null
          reviewer_id?: string | null
          risk_score?: number
          status?: string
          submitted_at?: string
          territory_id?: string | null
          updated_at?: string
        }
        Update: {
          application_number?: string
          company_name?: string
          contact_name?: string | null
          created_at?: string
          decided_at?: string | null
          email?: string
          id?: string
          payload?: NonNullable<Json>
          phone?: string | null
          requested_type?: string
          review_notes?: string | null
          reviewer_id?: string | null
          risk_score?: number
          status?: string
          submitted_at?: string
          territory_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reseller_applications_territory_id_fkey"
            columns: ["territory_id"]
            isOneToOne: false
            referencedRelation: "territories"
            referencedColumns: ["id"]
          },
        ]
      }
      reseller_documents: {
        Row: {
          application_id: string | null
          created_at: string
          document_number: string | null
          document_type: string
          expires_on: string | null
          file_path: string | null
          id: string
          reseller_id: string | null
          review_notes: string | null
          reviewer_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          created_at?: string
          document_number?: string | null
          document_type: string
          expires_on?: string | null
          file_path?: string | null
          id?: string
          reseller_id?: string | null
          review_notes?: string | null
          reviewer_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          application_id?: string | null
          created_at?: string
          document_number?: string | null
          document_type?: string
          expires_on?: string | null
          file_path?: string | null
          id?: string
          reseller_id?: string | null
          review_notes?: string | null
          reviewer_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reseller_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "reseller_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reseller_documents_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      reseller_incentives: {
        Row: {
          created_at: string
          id: string
          incentive_id: string
          progress: number
          reseller_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          incentive_id: string
          progress?: number
          reseller_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          incentive_id?: string
          progress?: number
          reseller_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reseller_incentives_incentive_id_fkey"
            columns: ["incentive_id"]
            isOneToOne: false
            referencedRelation: "incentives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reseller_incentives_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      reseller_products: {
        Row: {
          created_at: string
          id: string
          margin_percent: number
          product_id: string
          reseller_id: string
          reseller_price: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          margin_percent?: number
          product_id: string
          reseller_id: string
          reseller_price?: number
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          margin_percent?: number
          product_id?: string
          reseller_id?: string
          reseller_price?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reseller_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reseller_products_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      reseller_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      resellers: {
        Row: {
          address: NonNullable<Json>
          business_name: string
          code: string
          commission_rate: number
          contact_name: string | null
          created_at: string
          created_by: string | null
          email: string
          franchise_code: string | null
          id: string
          joined_at: string | null
          kyc_status: string
          last_active_at: string | null
          legal_name: string | null
          notes: string | null
          parent_reseller_id: string | null
          phone: string | null
          region: string | null
          reseller_type: string
          status: string
          tax_id: string | null
          territory_id: string | null
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: NonNullable<Json>
          business_name: string
          code: string
          commission_rate?: number
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          email: string
          franchise_code?: string | null
          id?: string
          joined_at?: string | null
          kyc_status?: string
          last_active_at?: string | null
          legal_name?: string | null
          notes?: string | null
          parent_reseller_id?: string | null
          phone?: string | null
          region?: string | null
          reseller_type?: string
          status?: string
          tax_id?: string | null
          territory_id?: string | null
          tier?: string
          updated_at?: string
        }
        Update: {
          address?: NonNullable<Json>
          business_name?: string
          code?: string
          commission_rate?: number
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          email?: string
          franchise_code?: string | null
          id?: string
          joined_at?: string | null
          kyc_status?: string
          last_active_at?: string | null
          legal_name?: string | null
          notes?: string | null
          parent_reseller_id?: string | null
          phone?: string | null
          region?: string | null
          reseller_type?: string
          status?: string
          tax_id?: string | null
          territory_id?: string | null
          tier?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resellers_parent_reseller_id_fkey"
            columns: ["parent_reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resellers_territory_id_fkey"
            columns: ["territory_id"]
            isOneToOne: false
            referencedRelation: "territories"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          description: string | null
          id: string
          priority: string
          reseller_id: string | null
          resolved_at: string | null
          status: string
          subject: string
          ticket_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          reseller_id?: string | null
          resolved_at?: string | null
          status?: string
          subject: string
          ticket_number: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          reseller_id?: string | null
          resolved_at?: string | null
          status?: string
          subject?: string
          ticket_number?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      targets: {
        Row: {
          achieved_customers: number
          achieved_orders: number
          achieved_revenue: number
          created_at: string
          customer_target: number
          id: string
          order_target: number
          period_end: string
          period_start: string
          reseller_id: string | null
          revenue_target: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achieved_customers?: number
          achieved_orders?: number
          achieved_revenue?: number
          created_at?: string
          customer_target?: number
          id?: string
          order_target?: number
          period_end: string
          period_start: string
          reseller_id?: string | null
          revenue_target?: number
          status?: string
          updated_at?: string
        }
        Update: {
          achieved_customers?: number
          achieved_orders?: number
          achieved_revenue?: number
          created_at?: string
          customer_target?: number
          id?: string
          order_target?: number
          period_end?: string
          period_start?: string
          reseller_id?: string | null
          revenue_target?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "targets_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      territories: {
        Row: {
          code: string
          created_at: string
          districts: string[]
          id: string
          manager_name: string | null
          monthly_target: number
          name: string
          state: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          districts?: string[]
          id?: string
          manager_name?: string | null
          monthly_target?: number
          name: string
          state?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          districts?: string[]
          id?: string
          manager_name?: string | null
          monthly_target?: number
          name?: string
          state?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallet_accounts: {
        Row: {
          available_balance: number
          created_at: string
          currency: string
          id: string
          lifetime_earnings: number
          pending_balance: number
          reseller_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_balance?: number
          created_at?: string
          currency?: string
          id?: string
          lifetime_earnings?: number
          pending_balance?: number
          reseller_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          available_balance?: number
          created_at?: string
          currency?: string
          id?: string
          lifetime_earnings?: number
          pending_balance?: number
          reseller_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_accounts_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: true
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string
          created_by: string | null
          description: string
          id: string
          reference_id: string | null
          reference_type: string
          status: string
          transaction_type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          balance_after?: number
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          reference_id?: string | null
          reference_type?: string
          status?: string
          transaction_type?: string
          wallet_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          reference_id?: string | null
          reference_type?: string
          status?: string
          transaction_type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallet_accounts"
            referencedColumns: ["id"]
          },
        ]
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
    }
    Enums: {
      app_role: "admin" | "manager" | "staff" | "viewer"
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
      app_role: ["admin", "manager", "staff", "viewer"],
    },
  },
} as const
