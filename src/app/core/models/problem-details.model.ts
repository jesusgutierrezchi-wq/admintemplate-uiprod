/**
 * Mirrors the RFC 7807 `ProblemDetails` payload returned by the .NET backend
 * on non-success responses (see `Microsoft.AspNetCore.Mvc.ProblemDetails`).
 */
export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  instance?: string;
  traceId?: string;
  errors?: Record<string, string[]>;
}
