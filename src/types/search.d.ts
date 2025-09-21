export interface Paging {
  count?: number
  limit?: number
  page?: number
  total?: number
}

export interface Query {
  facet?: {
    by?: string
    query?: string
    limit?: number
  }
  field?: string
  filter?: string
  keyword?: string
  group?: {
    by?: string
    limit?: number
  }
  order?: string
}

export interface Params {
  name: string
  paging: Paging
  query: Query
}

export interface Filter {
  field: string
  operator: string
  value: string
}

export interface FilterLabel {
  default: boolean
  category: string
  field: string
  label: string
  value: string
}

export interface Order {
  label: string
  value: string
}

export interface FacetStats {
  avg: number
  max: number
  min: number
  sum: number
  total: number
}

export interface FacetCountSchema<T = Record<string, any>> {
  counts: T[]
  fieldName: string
  stats: FacetStats
}
