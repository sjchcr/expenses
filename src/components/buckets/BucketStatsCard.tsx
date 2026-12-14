import {
  formatBudgetAmount,
  getCurrencySymbol,
  getPercentage,
  type BucketBudgetSummary,
} from "@/components/buckets/bucketUtils";
import { t } from "i18next";
import { cn } from "@/lib/utils";

const BucketStatsCard = ({
  summary,
  isLoading,
  className,
}: {
  summary: BucketBudgetSummary;
  isLoading: boolean;
  className?: string;
}) => {
  const budget = summary.bucket.monthly_budget;
  const barTotal = Math.max(budget, summary.spent + summary.planned);
  const spentPercent = barTotal > 0 ? (summary.spent / barTotal) * 100 : 0;
  const plannedPercent = barTotal > 0 ? (summary.planned / barTotal) * 100 : 0;
  const remainingPercent =
    budget > 0
      ? Math.min((Math.max(summary.remaining, 0) / budget) * 100, 100)
      : 0;
  const isNegative = summary.remaining < 0;
  return (
    <div
      key={summary.bucket.id}
      className={cn("p-4 transition-colors hover:bg-primary/5", className)}
    >
      <p className="truncate text-sm font-semibold">{summary.bucket.name}</p>
      <div className="grid gap-2 items-start">
        <div>
          <p className="text-xs text-muted-foreground">
            {getCurrencySymbol(summary.bucket.currency)}
            {formatBudgetAmount(summary.bucket.monthly_budget)}{" "}
            {t("buckets.budget")}
          </p>
          <div
            className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-muted"
            role="img"
            aria-label={`${t("buckets.spent")}: ${spentPercent.toFixed(1)}%, ${t("buckets.planned")}: ${plannedPercent.toFixed(1)}%, ${t("buckets.remaining")}: ${remainingPercent.toFixed(1)}%`}
          >
            <div
              className={cn(
                "h-full shrink-0 bg-emerald-700",
                isNegative && "bg-red-500",
              )}
              style={{ width: `${spentPercent}%` }}
            />
            <div
              className={cn(
                "h-full shrink-0 bg-emerald-500",
                isNegative && "bg-red-400",
              )}
              style={{ width: `${plannedPercent}%` }}
            />
            <div
              className="h-full shrink-0 bg-muted-foreground/20"
              style={{ width: `${remainingPercent}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <div className="flex items-center gap-1">
              <div
                className={cn(
                  "w-2 h-2 rounded-full shrink-0 bg-emerald-700",
                  isNegative && "bg-red-500",
                )}
              />
              <p className="text-muted-foreground">{t("buckets.spent")}</p>
            </div>
            <p className="flex gap-1 font-medium tabular-nums">
              {summary.hasAllRates ? (
                <>
                  {getCurrencySymbol(summary.bucket.currency)}
                  {formatBudgetAmount(summary.spent)}
                  <span className="text-muted-foreground">
                    (
                    {getPercentage(
                      summary.bucket.monthly_budget,
                      summary.spent,
                    ).toFixed(1)}
                    %)
                  </span>
                </>
              ) : isLoading ? (
                t("common.loading")
              ) : (
                t("expenses.missingRates")
              )}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <div
                className={cn(
                  "w-2 h-2 rounded-full shrink-0 bg-emerald-500",
                  isNegative && "bg-red-400",
                )}
              />
              <p className="text-muted-foreground">{t("buckets.planned")}</p>
            </div>
            <p className="flex gap-1 font-medium tabular-nums">
              {summary.hasAllRates ? (
                <>
                  {getCurrencySymbol(summary.bucket.currency)}
                  {formatBudgetAmount(summary.planned)}
                  <span className="text-muted-foreground">
                    (
                    {getPercentage(
                      summary.bucket.monthly_budget,
                      summary.planned,
                    ).toFixed(1)}
                    %)
                  </span>
                </>
              ) : isLoading ? (
                t("common.loading")
              ) : (
                t("expenses.missingRates")
              )}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full shrink-0 bg-muted-foreground/20" />
              <p className="text-muted-foreground">{t("buckets.remaining")}</p>
            </div>
            <p
              className={cn(
                "flex gap-1 font-medium tabular-nums",
                isNegative && "text-red-600",
              )}
            >
              {summary.hasAllRates ? (
                <>
                  {isNegative ? "-" : ""}
                  {getCurrencySymbol(summary.bucket.currency)}
                  {formatBudgetAmount(Math.abs(summary.remaining))}
                  <span
                    className={cn(
                      "text-muted-foreground",
                      isNegative && "text-red-400",
                    )}
                  >
                    (
                    {getPercentage(
                      summary.bucket.monthly_budget,
                      summary.remaining,
                    ).toFixed(1)}
                    %)
                  </span>
                </>
              ) : isLoading ? (
                t("common.loading")
              ) : (
                t("expenses.missingRates")
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BucketStatsCard;
