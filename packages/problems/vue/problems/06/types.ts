export interface RequestState<T> {
  data?: T
  error?: unknown
  loading: boolean
}
