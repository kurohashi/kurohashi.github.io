#!/bin/bash
set -e

# --- Configuration ---
TOPICS=("sample" "sdmnfjsdnj")
SUBSCRIPTION_NAME="subs-example"

# --- Dynamic Lookup ---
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

echo "Using Namespace: '$NAMESPACE' in Resource Group: '$RESOURCE_GROUP'"
echo "----------------------------------------"

# --- Execution ---
for TOPIC in "${TOPICS[@]}"; do
  echo "Creating subscription '$SUBSCRIPTION_NAME' in topic '$TOPIC' (auto-delete on idle: 14 days)..."

  az servicebus topic subscription create \
    --resource-group "$RESOURCE_GROUP" \
    --namespace-name "$NAMESPACE" \
    --topic-name "$TOPIC" \
    --name "$SUBSCRIPTION_NAME" \
    --auto-delete-on-idle "P14D" \
    --output none

  echo "Done with $TOPIC."
  echo "----------------------------------------"
done

echo "All subscriptions created successfully!"
