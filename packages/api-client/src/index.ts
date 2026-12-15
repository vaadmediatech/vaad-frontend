import axios, { type CreateAxiosDefaults } from "axios"

// Call per server request when supplying user-specific headers or credentials.
export function createApiClient(config: CreateAxiosDefaults = {}) {
  return axios.create(config)
}
