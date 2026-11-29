/**
 * Published language of the identity context. Other contexts translate this
 * DTO into their own model; the domain `Principal` never crosses the boundary.
 */
export type AuthenticatedPrincipal = Readonly<{
  id: string;
  email: string;
}>;
