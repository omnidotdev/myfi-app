import { useParams } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import type {
  CategorySuggestion,
  SuggestCategoryInput,
} from "@/features/reconciliation/api/categorySuggestion";
import {
  aiCreditsUrl,
  aiUpgradeUrl,
  retryToastOptions,
} from "@/features/reconciliation/api/categorySuggestion";
import { suggestCategory } from "@/features/reconciliation/api/suggestCategory";
import useHubLoginHint from "@/lib/auth/useHubLoginHint";
import { ACCOUNT_URL } from "@/lib/config/env.config";

const openInNewTab = (url: string) => window.open(url, "_blank", "noopener");

/** Upsell shown once the workspace's included AI categorization is used */
const showAllowanceUsed = (workspaceSlug?: string, loginHint?: string) => {
  const upgradeUrl = aiUpgradeUrl(ACCOUNT_URL, workspaceSlug, loginHint);

  toast.info("AI categorization used for this period", {
    description:
      "Rules keep categorizing your transactions. Upgrade your plan for more AI suggestions.",
    ...(upgradeUrl && {
      action: {
        label: "Upgrade",
        onClick: () => openInNewTab(upgradeUrl),
      },
    }),
  });
};

/**
 * Paid-access prompt shown when the workspace is not paying for AI yet: buy
 * Omni credits or upgrade to Pro, each on the account hub
 */
const showPaymentRequired = (workspaceSlug?: string, loginHint?: string) => {
  const creditsUrl = aiCreditsUrl(ACCOUNT_URL, workspaceSlug, loginHint);
  const upgradeUrl = aiUpgradeUrl(ACCOUNT_URL, workspaceSlug, loginHint);

  toast.info("AI categorization uses Omni credits", {
    description:
      "Buy credits or upgrade to Pro to get AI suggestions. Rules keep categorizing your transactions.",
    ...(creditsUrl && {
      action: {
        label: "Buy credits",
        onClick: () => openInNewTab(creditsUrl),
      },
    }),
    ...(upgradeUrl && {
      cancel: {
        label: "Upgrade",
        onClick: () => openInNewTab(upgradeUrl),
      },
    }),
  });
};

/**
 * Request an AI categorization suggestion and surface the expected non-success
 * outcomes (AI needs credits or a paid plan, included AI used for the period,
 * AI disabled, an unusable answer, failure) as toasts, each failure offering
 * `onRetry` as a "Try again" action. Returns the suggestion on success or null
 * otherwise, so a caller just prefills its inputs.
 * Reusable by both the inline reconciliation row and a future bulk review queue.
 */
const useCategorySuggestion = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { workspaceSlug } = useParams({ strict: false });
  const loginHint = useHubLoginHint();

  const suggest = async (
    input: SuggestCategoryInput,
    onRetry?: () => void,
  ): Promise<CategorySuggestion | null> => {
    // A failed suggestion is never applied; the toast offers another try
    const failed = (message: string) =>
      toast.error(message, retryToastOptions(onRetry));

    setIsLoading(true);

    try {
      const result = await suggestCategory(input);

      switch (result.status) {
        case "ok":
          return result.suggestion;
        case "payment_required":
          showPaymentRequired(workspaceSlug, loginHint);
          return null;
        case "allowance_used":
          showAllowanceUsed(workspaceSlug, loginHint);
          return null;
        case "disabled":
          failed("AI suggestions are unavailable right now");
          return null;
        case "no_suggestion":
          failed(
            "Could not suggest a category for this transaction. Please try again.",
          );
          return null;
        default:
          failed("Could not generate a suggestion. Please try again.");
          return null;
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { suggest, isLoading };
};

export default useCategorySuggestion;
