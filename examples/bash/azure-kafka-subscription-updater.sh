#!/bin/bash
set -e

# --- Configuration ---
TOPICS=("credit-note" "order-dispatch" "routedispatchreceived" "so-status")
SUBSCRIPTION_NAME="${SUBSCRIPTION_NAME:-subs-example}"
MAX_DELIVERY_COUNT="${MAX_DELIVERY_COUNT:-3}"

# Optional overrides (set via env vars to target a specific namespace)
NAMESPACE="${NAMESPACE:-}"
RESOURCE_GROUP="${RESOURCE_GROUP:-}"

# --- Dynamic Lookup ---
if [ -z "$NAMESPACE" ] || [ -z "$RESOURCE_GROUP" ]; then
  echo "Fetching Service Bus Namespace and Resource Group..."

  # Prefer a prod Standard/Premium namespace if present; otherwise fall back to the first Standard/Premium namespace
  read -r NAMESPACE RESOURCE_GROUP <<< $(az servicebus namespace list \
    --query "[?sku.name=='Standard' || sku.name=='Premium'] | ([?contains(name, 'prod')] | [0] || [0]) | [name, resourceGroup]" \
    -o tsv)

  if [ -z "$NAMESPACE" ] || [ -z "$RESOURCE_GROUP" ]; then
    echo "Error: No Standard or Premium Service Bus namespace found in your current subscription."
    exit 1
  fi
fi

echo "Using Namespace: '$NAMESPACE' in Resource Group: '$RESOURCE_GROUP'"
echo "Target Subscription: '$SUBSCRIPTION_NAME' -> max-delivery-count: $MAX_DELIVERY_COUNT"
echo "----------------------------------------"

# --- Execution ---
for TOPIC in "${TOPICS[@]}"; do
  if ! az servicebus topic subscription show \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --topic-name "$TOPIC" \
    --name "$SUBSCRIPTION_NAME" \
    --output none 2>/dev/null; then
    echo "Warning: Subscription '$SUBSCRIPTION_NAME' not found on topic '$TOPIC' in '$NAMESPACE'. Skipping."
    echo "----------------------------------------"
    continue
  fi

  echo "Updating '$SUBSCRIPTION_NAME' on topic '$TOPIC' (max-delivery-count -> $MAX_DELIVERY_COUNT)..."

  az servicebus topic subscription update \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --topic-name "$TOPIC" \
    --name "$SUBSCRIPTION_NAME" \
    --max-delivery-count "$MAX_DELIVERY_COUNT" \
    --output none

  echo "Updated '$TOPIC'."
  echo "----------------------------------------"
done

echo "All subscriptions processed!"
