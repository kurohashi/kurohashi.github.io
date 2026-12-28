#!/bin/bash
set -e

# --- Configuration ---
TOPICS=("credit-note" "order-dispatch" "routedispatchreceived" "so-status")
SUBSCRIPTION_NAME="${SUBSCRIPTION_NAME:-subs-example}"

# Optional overrides (set via env vars to avoid picking the wrong namespace)
NAMESPACE="${NAMESPACE:-}"
RESOURCE_GROUP="${RESOURCE_GROUP:-}"

# --- Dynamic Lookup ---
if [ -z "$NAMESPACE" ] || [ -z "$RESOURCE_GROUP" ]; then
  echo "Fetching Service Bus Namespace and Resource Group..."

  # Finds the first Standard or Premium namespace in your active Azure subscription
  read -r NAMESPACE RESOURCE_GROUP <<< $(az servicebus namespace list \
    --query "[?sku.name=='Standard' || sku.name=='Premium'] | [0].[name, resourceGroup]" \
    -o tsv)

  # Safety check in case none are found
  if [ -z "$NAMESPACE" ] || [ -z "$RESOURCE_GROUP" ]; then
    echo "Error: No Standard or Premium Service Bus namespace found in your current subscription."
    exit 1
  fi
fi

echo "Using Namespace: '$NAMESPACE' in Resource Group: '$RESOURCE_GROUP'"
echo "Target Subscription to delete: '$SUBSCRIPTION_NAME'"
echo "----------------------------------------"

# --- Execution ---
for TOPIC in "${TOPICS[@]}"; do
  # Verify the topic exists in this namespace
  if ! az servicebus topic show \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --name "$TOPIC" \
    --output none 2>/dev/null; then
    echo "Topic '$TOPIC' does not exist in namespace '$NAMESPACE'. Skipping."
    echo "----------------------------------------"
    continue
  fi

  # Verify the subscription exists on this topic before deleting
  if ! az servicebus topic subscription show \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --topic-name "$TOPIC" \
    --name "$SUBSCRIPTION_NAME" \
    --output none 2>/dev/null; then
    echo "Subscription '$SUBSCRIPTION_NAME' not found in topic '$TOPIC'. Skipping."
    echo "----------------------------------------"
    continue
  fi

  echo "Deleting subscription '$SUBSCRIPTION_NAME' from topic '$TOPIC'..."

  az servicebus topic subscription delete \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --topic-name "$TOPIC" \
    --name "$SUBSCRIPTION_NAME" \
    --output none

  echo "Deleted '$SUBSCRIPTION_NAME' from '$TOPIC'."
  echo "----------------------------------------"
done

echo "Subscription cleanup complete!"
