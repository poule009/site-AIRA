import { useDevis } from './DevisContext.jsx'

export function useDevisType() {
  return useDevis().kind
}
