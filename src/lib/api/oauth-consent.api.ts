import { fetcher } from "./api-client";

export type OidcConsentPromptDetails = {
  interactionUid: string;
  clientId: string;
  clientName: string;
  clientDescription: string | null;
  scopes: string[];
  /** Set when the client is trusted first-party; consent is completed server-side. */
  autoRedirectUrl?: string;
  abortRedirectUrl?: string;
};

export type OidcConsentDecisionResult = {
  redirectUrl: string;
};

export type OidcRememberedConsent = {
  clientId: string;
  clientName: string;
  scopes: string[];
  updatedAt: string;
};

export const oauthConsentApi = {
  getInteraction(uid: string): Promise<OidcConsentPromptDetails> {
    return fetcher<OidcConsentPromptDetails>(
      `/oauth/consent/interactions/${encodeURIComponent(uid)}`,
      { redirectOnUnauthorized: false },
    );
  },

  allow(
    uid: string,
    body: { remember: boolean },
  ): Promise<OidcConsentDecisionResult> {
    return fetcher<OidcConsentDecisionResult>(
      `/oauth/consent/interactions/${encodeURIComponent(uid)}/allow`,
      {
        method: "POST",
        body: JSON.stringify(body),
        redirectOnUnauthorized: false,
      },
    );
  },

  deny(uid: string): Promise<OidcConsentDecisionResult> {
    return fetcher<OidcConsentDecisionResult>(
      `/oauth/consent/interactions/${encodeURIComponent(uid)}/deny`,
      {
        method: "POST",
        redirectOnUnauthorized: false,
      },
    );
  },

  list(): Promise<OidcRememberedConsent[]> {
    return fetcher<OidcRememberedConsent[]>("/oauth/consent", { redirectOnUnauthorized: false });
  },

  revoke(clientId: string): Promise<{ clientId: string }> {
    return fetcher<{ clientId: string }>(
      `/oauth/consent/clients/${encodeURIComponent(clientId)}`,
      { method: "DELETE", redirectOnUnauthorized: false },
    );
  },
};
