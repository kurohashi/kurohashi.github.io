let qa = {
  "Routes": [
    {
      "DownstreamPathTemplate": "/warehouse/capacity/daily/details/warehouse-cutoff-delivery-date",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/daily/details/warehouse-cutoff-delivery-date",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/create_order_qr_code_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/create_order_qr_code_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/create_payment_link_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/create_payment_link_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/collection-by-payment-mode",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/collection-by-payment-mode",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/collection-products-by-subcategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/collection-products-by-subcategory",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/inventory-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/inventory-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/finance-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/finance-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/delivery_boy_payment/get_cash_for_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/delivery_boy_payment/get_cash_for_order",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/dns-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/dns-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/upload-csv",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/upload-csv",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/enterprise/applicable-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/enterprise/applicable-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/standardDeliveryConfiguration/active",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/standardDeliveryConfiguration/active",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/top-buys-sub-category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/top-buys-sub-category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/unsettled-routes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/unsettled-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/settled-routes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/settled-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/closure-status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/closure-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/roles-cache/rebuild",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/role/roles-cache/rebuild",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/previously-bought",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/previously-bought",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/validateCampaignRuleset",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/validateCampaignRuleset",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/get-products-by-codes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/get-products-by-codes",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/discount-condition-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/discount-condition-types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/routes-count",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/routes-count",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/cashcollectionstatement/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/cashcollectionstatement/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/similar-products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/similar-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/pageBanner/get_all_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/pageBanner/get_all_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/reassign_banners_to_warehouse",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/reassign_banners_to_warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/get_all_vehicle_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/get_all_vehicle_details",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/partner/confirm-delivery/verify-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/partner/confirm-delivery/verify-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_warehouse_map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_warehouse_map",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-all-customer-type-skill-map",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-all-customer-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/list_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/list_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/cartItemsCounter",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/cartItemsCounter",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-mapper/sync-mappers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-mapper/sync-mappers",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/get_delivery_time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/get_delivery_time",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-payments/getAllOrderPayments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/getAllOrderPayments",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/partner/confirm-delivery/send-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/partner/confirm-delivery/send-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-customer-type-skill-map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/skills/update-customer-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/details_with_customer_type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/details_with_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/verify-admin-otp-sales-app",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/verify-admin-otp-sales-app",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/collection-by-cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/collection-by-cms",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/check-location",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/check-location",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/feature/warehouse-closure/status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/feature/warehouse-closure/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-vehicle-type-skill-map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/skills/update-vehicle-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/customer_priority/evaluate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/customer_priority/evaluate",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_refresh_token_customer",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/get_refresh_token_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/select_address",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/select_address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/get_all_orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-filterable/fields",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-filterable/fields",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/upload-deal-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/upload-deal-products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations/scope/active",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations/scope/active",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/get_all_vehicle_types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/get_all_vehicle_types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/filter-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/filter-products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/delivery-date-time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/delivery-date-time",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/update_route_tasks_sequence",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/update_route_tasks_sequence",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/get_orders_eta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/get_orders_eta",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/applicable-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/applicable-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bill-settlement-admin",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/bill-settlement-admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/cross-sell",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/cross-sell",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/updateCustomersViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/updateCustomersViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_recommended_products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_recommended_products",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_delivery_boy_profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_delivery_boy_profile",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/categories/all_with_subcategories",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/categories/all_with_subcategories",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/close",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/close",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/zohoEditProductWebhook",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zohoEditProductWebhook",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_banners_sub_banners",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_banners_sub_banners",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/updateProductsViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/updateProductsViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/order/payment/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/order/payment/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/deal-product/rank",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/deal-product/rank",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/add-update",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/add-update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/executions/logs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/executions/logs",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/billing-frequencies",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/billing-frequencies",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/transaction-reasons",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/transaction-reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_catalog_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/change_catalog_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/sync-product-to-azure",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/sync-product-to-azure",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/get-slots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/get-slots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/createTemplate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/createTemplate",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-routes-from-excel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-routes-from-excel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/sync-bill-payments",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/sync-bill-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/settle-dues-admin",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/settle-dues-admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/reverse-payment",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/reverse-payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/verifyRazorPayPayment",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/verifyRazorPayPayment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/upload_product_image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/upload_product_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/mapping/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/mapping/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/add_to_cart_validator/validate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/add_to_cart_validator/validate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/auth/salesforce/generate-token",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-integration-api-prod-esg5cafxargdg8hu.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/auth/salesforce/generate-token",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/getOutletUser",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/getOutletUser",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/payment/card_swipe/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/payment/card_swipe/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-payments/card-swipe/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-payments/card-swipe/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/upsell",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/upsell",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_slab",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_slab",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_banner_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_banner_image",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/toggle-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/toggle-status",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/verify-coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/verify-coupon",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/templimit/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/templimit/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/suspend-customer",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/suspend-customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_with_latlong",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_with_latlong",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-clustered-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-clustered-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/sales/onboardCustomers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/sales/onboardCustomers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-crm-api-production.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/pickingslip/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/pickingslip/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_system_settings",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_system_settings",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/getAllDeliverySlots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/getAllDeliverySlots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/payment",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/upload-pod-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/upload-pod-image",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/customer/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/customer/address",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/unrouted_quick_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/unrouted_quick_orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/request",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/request",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/approve",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/approve",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/pending",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/pending",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/getall",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/getall",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/getTemplate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/getTemplate",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/crm/order_details_by_ids",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/crm/order_details_by_ids",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/swap",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/swap",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_slabs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_slabs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/deliveries/calc",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/deliveries/calc",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/TradeCredit/preapproval",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/TradeCredit/preapproval",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/customer",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/reject",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/reject",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/get-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/get-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/auth/unblock-user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/auth/unblock-user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/executions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/executions",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/replace",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/replace",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/cluster-by-order-ids",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/cluster-by-order-ids",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-skills/status",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/skills/update-skills/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/sub_categories/getAllSubCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllSubCategory",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/category_products",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/category_products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/page/get_page_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/page/get_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/verify_payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/verify_payment",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/logs/createLog",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/logs/createLog",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/verify-admin-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/verify-admin-otp",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/user-roles/cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user-roles/cache",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/scheduler",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/scheduler",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/cash/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deliveryagent/cash/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ledger/return-verified",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/ledger/return-verified",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/stop-trip",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/stop-trip",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/getAllOrderClusters",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/getAllOrderClusters",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/vehicles/unrouted-vehicles",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/vehicles/unrouted-vehicles",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/discard-draft-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/discard-draft-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/search-draft-job-meta",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/search-draft-job-meta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/sales/onboard-order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/sales/onboard-order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-crm-api-production.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_warehouse_id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_warehouse_id",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/search_productv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/search_productv3",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/customer_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/customer_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/user/deals",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/user/deals",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/refresh-captcha",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/refresh-captcha",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/refunds/outlet-config",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/refunds/outlet-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ledger/refund-settled",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/ledger/refund-settled",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/prevent-navigation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/prevent-navigation",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/unclustered-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/unclustered-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/vehicles/drafted-vehicles",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/vehicles/drafted-vehicles",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/forgotPassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/forgotPassword",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/detailProductv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/detailProductv3",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/uploadProducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/uploadProducts",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/search-product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/search-product",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/search/autocomplete/stream",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/search/autocomplete/stream",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/sync-to-search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-qa-api.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/sync-to-search",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/create_route_task",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_route_task",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-payments/verify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/verify",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/order-comment/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/vendors/validate-gst",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "vendor-service-qa.calmpebble-cd76aefa.centralindia.azurecontainerapps.io"
        }
      ],
      "UpstreamPathTemplate": "/api/vendors/validate-gst",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/refresh-captcha",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/refresh-captcha",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/customers/recency",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/customers/recency",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/reasons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/payment/neft/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/payment/neft/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-payments/neft/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-payments/neft/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/edit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/edit",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/add-update-skills",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/skills/add-update-skills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/categories/getAllCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllCategory",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/token_refresh",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/token_refresh",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/token_refresh",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/token_refresh",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_images",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/url_shortener",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/url_shortener",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/outstanding",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/outstanding",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/product/seo/allproducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/product/seo/allproducts",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/search/products/details",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/search/products/details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/download_file",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/download_file",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/products-rfq/add-quotes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/products-rfq/add-quotes",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/warehouse-routes",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/warehouse-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllProduct",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllProduct",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/deliveries",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/deliveries",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/autocomplete",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/autocomplete",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/stop_all_routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/stop_all_routes",
      "UpstreamHttpMethod": [
        "patch"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment-type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/order-comment-type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/payment/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/payment/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/unrouted-orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/unrouted-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/end-all-running",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/end-all-running",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/trip/start",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/trip/start",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/testimonials",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/testimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payments/status/order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payments/status/order",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/product_list",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/product_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/order-sequence",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/order-sequence",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/rider/update_location",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/rider/update_location",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/activate_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/activate_route",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/meta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/meta",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/Pharma/invice/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/Pharma/invice/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_file",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_file",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/riders/locations/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/riders/locations/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "rider-locations-python-svc.wonderfulbush-e800230b.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/mark",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/mark",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/drafted-orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/drafted-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/order-clusters",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/order-clusters",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-all-skills",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-all-skills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/trip/stop",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/trip/stop",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/salesperson/stats",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/salesperson/stats",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/update-self",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/update-self",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/paylater",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/paylater",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/clock-in",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/clock-in",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllBrand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllBrand",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/quick-deals/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/quick-deals/products",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/collection",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/collection",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/chat/completions",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/chat/completions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/routes/newList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/routes/newList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/options",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/discardRoute",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/discardRoute",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/places/autocomplete",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/places/autocomplete",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/pricing/compare",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/pricing/compare",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/search/products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/search/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/verifyOtp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/verifyOtp",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/contactUs",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/contactUs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/logout",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/cache-order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/cache-order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/assign-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/assign-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/suggest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/suggest",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/edit_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/edit_route",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/sync/products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/sync/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/profile",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/products-rfq/list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/products-rfq/list",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/drafted-jobs",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/drafted-jobs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/all-vehicle",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/all-vehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/rider-delay",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/rider-delay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/bulk-upload-data",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/DataUpload",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-prod-utils-hffueyc6ahaucah8.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/captcha/generate",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/captcha/generate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/login",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/login",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/payments/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payments/status",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/geocode/reverse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/geocode/reverse",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/login",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/login",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/rider/overview",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/rider/overview",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/places/details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/places/details",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widgets-pages",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widgets-pages",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/sales",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/sales",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-crm-api-production.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/bnpl-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/bnpl-status",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/mq/topics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-integration-api-prod-esg5cafxargdg8hu.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/mq/topics",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/sessions",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/sessions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/dn",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/dn",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/mq/dlq",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-integration-api-prod-esg5cafxargdg8hu.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/mq/dlq",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/update_vehicle_details?id={id}&vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/update_vehicle_details?id={id}&vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/create_vehicle_details?vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/create_vehicle_details?vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-routing-orders-status?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-routing-orders-status?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/draft_route_tasks?jobId={jobId}&resourceName={resourceName}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/draft_route_tasks?jobId={jobId}&resourceName={resourceName}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-routing-status?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-routing-status?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-delayed-routes?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-delayed-routes?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/billing-frequencies/{frequencyId}/update-graceDays",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/billing-frequencies/{frequencyId}/update-graceDays",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-settlement-check/{order_id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-settlement-check/{order_id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/download-csv/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/download-csv/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/paylater/{creditId}/templimit/{tempLimitId}/deactivate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/paylater/{creditId}/templimit/{tempLimitId}/deactivate",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/get_available_vehicles?warehouseId={warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/get_available_vehicles?warehouseId={warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/update_vehicle_type?name={name}&id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/update_vehicle_type?name={name}&id={id}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/orders/cancel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/orders/cancel",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/change_route_status/{routeId}?status={status}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/change_route_status/{routeId}?status={status}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/cash/validate-limit/{agentId}/{amount}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deliveryagent/cash/validate-limit/{agentId}/{amount}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-customer-type-skill-map/{customerTypeId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-customer-type-skill-map/{customerTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/details_with_warehouse_status/{bannerId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/details_with_warehouse_status/{bannerId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/list_draft_routes?warehouseId={warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/list_draft_routes?warehouseId={warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_small_cart_config_detail?id={id}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/get_small_cart_config_detail?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/delete_vehicle_details?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/delete_vehicle_details?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/customer-type-mapping/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/customer-type-mapping/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/create_vehicle_type?name={name}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/create_vehicle_type?name={name}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-vehicle-type-skill-map/{vehicleId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-vehicle-type-skill-map/{vehicleId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/route-settlements/{settlement_id}/force-close",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/route-settlements/{settlement_id}/force-close",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/delivery-date-time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/delivery-date-time",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/get_editable_route_tasks/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/get_editable_route_tasks/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/warehouse/{warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/warehouse/{warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/credit-payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/credit-payment",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_small_cart_config?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_small_cart_config?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/settlement-preview",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/settlement-preview",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse/role/{userId}/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse/role/{userId}/mapping",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/delete_vehicle_type?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/delete_vehicle_type?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/total-outstanding",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/total-outstanding",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/{organizationId}/remaining-pod-limit",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/{organizationId}/remaining-pod-limit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/reset/delivery",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/reset/delivery",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/get-bill-history",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/get-bill-history",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/get_available_riders/{warehouseid}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/get_available_riders/{warehouseid}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/mq/topic/{topic}/{subscription}/{action}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-integration-api-prod-esg5cafxargdg8hu.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/mq/topic/{topic}/{subscription}/{action}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/creditnote/{invoiceid}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/creditnote/{invoiceid}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/order-after",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/order-after",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products/{dealProductId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products/{dealProductId}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/outlets/mobile/{mobileNo}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/outlets/mobile/{mobileNo}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/paylater/{creditId}/templmit/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/paylater/{creditId}/templmit/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/role_menu_action?roleId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action?roleId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders/outlet/{outletId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders/outlet/{outletId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}/grace-date",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}/grace-date",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation/{id}/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation/{id}/lob",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/order-sequence?riderId={riderId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/order-sequence?riderId={riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/measure_unit/delete_measure_unit?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_measure_unit?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_page_cms_detail?id={id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_page_cms_detail?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order_timeline?orderId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order_timeline?orderId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/complete_route_admin/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/complete_route_admin/{routeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/toggle-status/{creditId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/toggle-status/{creditId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/invoice/{invoiceid}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/invoice/{invoiceid}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products-csv/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products-csv/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/refunds/outlet-config/{outletId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/refunds/outlet-config/{outletId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/editable-route-tasks/{routeId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/editable-route-tasks/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_product_image/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_product_image/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/list_new_routes/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/list_new_routes/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_product_slab/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_product_slab/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/wallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/wallet",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/mapping/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/mapping/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/start_route_admin/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/start_route_admin/{routeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/channel/{channel}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/channel/{channel}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_page_cms?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_page_cms?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/riders/available?warehouseId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/riders/available?warehouseId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/delete/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/delete/{couponId}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/detail/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/detail/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/templimit/{creditId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/templimit/{creditId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/sales",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/sales",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/route/trip/{riderId}/{type}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/route/trip/{riderId}/{type}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_logs/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/get_logs/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/app",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/app",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/job-status/{warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/job-status/{warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/complete_route/{riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/complete_route/{riderId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role_menu_action/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/da",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/da",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/update-mappings",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/update-mappings",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/url_shortener/{code}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/url_shortener/{code}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/jobs/{jobId}/retry-poll",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/jobs/{jobId}/retry-poll",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-mapper/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-mapper/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/list-jobs/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/list-jobs/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/ignored_orders/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/ignored_orders/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/bills",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/bills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/ignored-orders/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/ignored-orders/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/unrouted/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/unrouted/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/start_route/{riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/start_route/{riderId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}/status",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/refunds/order/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/refunds/order/{orderId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/collection_tags/deleteTag?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/deleteTag?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment/{orderId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/order-comment/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/task/status/{orderId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/rider/task/status/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/{routeId}/assignment",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/{routeId}/assignment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/activateJob/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/activateJob/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/{daId}/blocking",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/{daId}/blocking",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/discardJob/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/discardJob/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/edit-route/{jobId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/edit-route/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/petpooja/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/petpooja/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_cms?id={id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_cms?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{id}/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/{id}/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/sastokenurl/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-common-service-dev-dwemdxb6h2hxatd9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/sastokenurl/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/discard-job/{jobId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/jobs/discard-job/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/{id}",
      "UpstreamHttpMethod": [
        "DELETE",
        "GET",
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/status/{routeId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/status/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/mapping",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/sales/{salesId}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/sales/{salesId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-crm-api-production.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/save-job/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/save-job/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/rules",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/widgets/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widgets/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/ean/status/{active}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/ean/status/{active}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE",
        "POST",
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/status/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/jobs/status/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/hrone/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-common-service-dev-dwemdxb6h2hxatd9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/hrone/{everything}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/dn/{id}/settle",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/dn/{id}/settle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/{daId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/{daId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_warehouse_map",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_warehouse_map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-product-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-product-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/list_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/list_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payment_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payment_details",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-item-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-item-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/change_catalog_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/change_catalog_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/get-all-customer-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/get-all-customer-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/upload_product_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/upload_product_image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/previous-month-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/previous-month-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_wallet_offer_cashback_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_wallet_offer_cashback_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_slab",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_slab",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/current-month-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/current-month-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_service_area_ploygon_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_service_area_ploygon_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfigurationSalesApp",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfigurationSalesApp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payments",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/get_product_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant/test-connection",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant/test-connection",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/manage/page-field/permissions/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/page-field/permissions/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_slabs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_slabs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateProductExcelWithCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateProductExcelWithCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-delivery-executive-images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-delivery-executive-images",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_small_cart_config/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_small_cart_config/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_small_cart_config_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_small_cart_config_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/dashboard-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/dashboard-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_sub_sub_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/api/change_sub_sub_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product/get_all_for_collections/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_for_collections/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/products/inventory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/products/inventory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/get-all-targets",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/get-all-targets",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/wallet_offer_cashback_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/wallet_offer_cashback_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_small_cart_config",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_small_cart_config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/manage/page-field/permission",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/page-field/permission",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_service_area_polygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_service_area_polygon",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_all_sub_category/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_category/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_sub_sub_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_sub_sub_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_sub_sub_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse/role/user/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse/role/user/mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/updateOutletSpecificPricing",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateOutletSpecificPricing",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/get-kam-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/get-kam-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/create_order_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/create_order_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/unreadCustomerNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/unreadCustomerNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/daily-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/daily-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/create-target",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/create-target",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/update-target",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/update-target",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addAvailabilityAreaPolygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addAvailabilityAreaPolygon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAvailabilityAreaPolygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAvailabilityAreaPolygon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/change_sub_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/salesApp/getAllSubCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/salesApp/getAllSubCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateDateWiseOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateDateWiseOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateKamDashboardReport",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateKamDashboardReport",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAllOrgWiseOutletPricing",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllOrgWiseOutletPricing",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/generate_order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/generate_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_small_cart_config",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_small_cart_config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_sub_banner_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_banner_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_sub_sub_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_customer_type",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomerProductDetail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomerProductDetail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/assignDeliveryBoyToOrder",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/assignDeliveryBoyToOrder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/unreadAdminNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/unreadAdminNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_account_managers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_account_managers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/credit-notes/recalculate",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/credit-notes/recalculate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/create_standard_order_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_standard_order_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-return/save-reason",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-return/save-reason",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/add_remove_to_wishlistv3",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/add_remove_to_wishlistv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_all_category/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_category/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/add_update_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_sub_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_sub_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_sub_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_sub_sub_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/salesApp/getAllCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/salesApp/getAllCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateFirstOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateFirstOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/reconcile/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/reconcile/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_page_cms/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_page_cms/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/map-customer-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/map-customer-types",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/roles-cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/role/roles-cache",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_sub_area_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_area_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/change_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_product/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/get_all_product/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_sheet_data",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_sheet_data",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_customer_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_customer_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addEditCustomerAddress",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addEditCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/cart_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/cart_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/creditnotes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/creditnotes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_department",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_order_payables",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_order_payables",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_page_cms_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_page_cms_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update-zoho-invoice-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update-zoho-invoice-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_banner/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_banner/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_product_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/product/change_product_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_coupon/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_coupon/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_customer_type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllCustomerAddress",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/customer/getAllCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/detailCustomerAddress",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/detailCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/clear_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/clear_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getInventoryStockList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getInventoryStockList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getDashboardCountData",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getDashboardCountData",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateSCMOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateSCMOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/logout_all",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_refresh_tokens",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_sub_department",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_sub_department",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/get_sub_admins/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_sub_admins/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-page-cms-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-page-cms-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/wallet/rechargeWallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/wallet/rechargeWallet",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/create_quick_order_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_quick_order_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/systemuser/update-role-keycloak",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "identity-service-production-hdfhb4b8cpgta0be.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/systemuser/update-role-keycloak",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/customerNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/customerNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/customer_order_stats",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/customer_order_stats",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_banner_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_banner_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_brand/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_brand/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addCategoryWithExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addCategoryWithExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_all_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_assign_areas",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_assign_areas",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_coupon_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_coupon_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deletCustomerAddress",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/customer/deletCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/create-delivery-slot",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create-delivery-slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update-delivery-slot",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update-delivery-slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateProductExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateProductExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/customers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/customers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/get_all_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_measure_unit",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/initiate-tc/refunds/",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/initiate-tc/refunds/",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-return/reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-return/reasons",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/set_customer_profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/set_customer_profile",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_sub_area",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addAvailabilityArea",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addAvailabilityArea",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAvailabilityArea",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAvailabilityArea",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/change_brand_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_brand_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/add_update_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/remove_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/bulk_update_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/bulk_update_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomerProducts",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomerProducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_order_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/change_order_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/uploadDeliveryProof",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/uploadDeliveryProof",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllDeliverySlots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAllDeliverySlots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateReportExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateReportExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notification/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/notification/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notificationDetails",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/notificationDetails",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/invoices",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/invoices",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_storagetype",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_user/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_user/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/update_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_measure_unit",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_city/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_city/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get-page-cms-images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get-page-cms-images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_page_cms",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generate-custom-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/generate-custom-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_area_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_area_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_banner",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/removeTestimonials",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/removeTestimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deleteCartDiscount",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/deleteCartDiscount",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/product/get_product_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_role_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_role_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_user_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_user_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/regenerateInvoices",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/regenerateInvoices",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/adminNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/adminNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_department",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_sub_department",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_storagetype",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_storagetype",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/user-action/access",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user-action/access",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_page_banner",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_page_banner",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAllOrganisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllOrganisation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-brand-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-brand-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/bnpl-sr-approvals/",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/bnpl-sr-approvals/",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/get_all_wishlistv3",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_all_wishlistv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/get-customer-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get-customer-types",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/credit/settle-bill",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/credit/settle-bill",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/credit/settle-dues",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/credit/settle-dues",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/updateDeviceToken",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateDeviceToken",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_sub_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_banner",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_hub_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_hub_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_order_ids",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_order_ids",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/regenerateInvoice",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/regenerateInvoice",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addtoCartViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addtoCartViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addInventoryStock",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addInventoryStock",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getInventoryStock",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getInventoryStock",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/newProductRequest",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/newProductRequest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/additionalCharges",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/additionalCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_department",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_department",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/get_all_brand/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/brands/get_all_brand/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/pod-limit-config",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/pod-limit-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/newProductRequest",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/newProductRequest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_area",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/add_update_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_brand",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_all_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_customer",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/smallCartCharges",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/smallCartCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role_menu_action",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/add_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_measure_unit",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_warehouse_id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_warehouse_id",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_page_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/bulk_add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/bulk_add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_area",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_area",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/remove_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_product",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/product/get_all_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_product_v1",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/edit_product_v1",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_role",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_customer",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/update_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_customer",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/shippingCharges",
      "UpstreamHttpMethod": [
        "DELETE",
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/shippingCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_storagetype",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/tax_details/get_tax_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_tax_details",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/cash/initiate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/cash/initiate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/changePassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/changePassword",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_banner",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_sub_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_cms",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_product",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/product/remove_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_product_v1",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_product_v1",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_coupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/vehicleDetails",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/vehicleDetails",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/search_product",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/search_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateReport",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateReport",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_sub_admins",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/admin/get_sub_admins",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_department",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/vehicle/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/vehicle/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/uploadPodImage",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/uploadPodImage",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/bulkRankUpdate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/bulkRankUpdate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/cash/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/cash/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/link/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/link/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/rechargeWallet",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/rechargeWallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/get_all_orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/generate_order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/generate_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/systemuser/add-keycloak",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "identity-service-production-hdfhb4b8cpgta0be.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/systemuser/add-keycloak",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_state",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_state",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_banner",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_brand",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/coupon_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/coupon_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_coupon",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/customer_type",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/removeVehicle",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/removeVehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicket",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicket",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicket",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicket",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/vehicleStatus",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/vehicleStatus",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/resetPassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/resetPassword",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/walletHistory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/walletHistory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/walletByPayId",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/walletByPayId",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/qr/initiate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/qr/initiate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/walletHistory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/walletHistory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product/product_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_list",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_city",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_city",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_area",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/remove_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_brand",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/testimonials",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/testimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/cartDiscount",
      "UpstreamHttpMethod": [
        "POST",
        "PATCH",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/cartDiscount",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/edit_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/assign_areas",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/assign_areas",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_role",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_user",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_customer",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomers",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllCoupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAllCoupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/apply_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/apply_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notification",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/notification",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/credit-notes",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/credit-notes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_kam_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_kam_list",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order_status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_page",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/action",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user_actions",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/get_all_urls",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_urls",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/logs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/logs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/createHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/createHelper",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllCoupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllCoupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/apply_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/apply_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_area",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/add_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_hub",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_role",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/user_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_user",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoice/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoice/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/menu/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/menu/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/flush_cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/flush_cache",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_page",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_page",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/listHelpers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/listHelpers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/slot",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/po-number",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/po-number",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/cart_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/cart_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/appVersion",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/appVersion",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/appVersion",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/appVersion",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_hub",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/hub_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/hub_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_hub",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_order",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/edit_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deliveries",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/deliveries",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/get_all_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/brands/get_all_brand",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_state",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_state",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/getAllTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllTag",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/updateTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateTag",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/assign_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/assign_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/clearCart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/clearCart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/register",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/register",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_city",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_city",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_page",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_hub",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/vehicle",
      "UpstreamHttpMethod": [
        "POST",
        "PATCH",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/vehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoice",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoice",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/reorder",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/reorder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/reorder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/reorder",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/addTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addTag",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/logout",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/device",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/device",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/notify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/notify",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/wallet",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/wallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/logout",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/paymentPlatform",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/paymentPlatform",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/menu",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/menu",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/projects",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/projects",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/ean",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/ean",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE",
        "POST",
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/delete_product_image/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/delete_product_image/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/delete_product_slab/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/delete_product_slab/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{userId}/organisation/{orgId}/outlet-options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{userId}/organisation/{orgId}/outlet-options",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/warehouse/capacity/configuration/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/configuration/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/reconcile/mobile/{mobile}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/reconcile/mobile/{mobile}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/page_banner_mapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/page_banner_mapping/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/mapper/mobile/{mobile}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/mapper/mobile/{mobile}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/delivery/reset",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/delivery/reset",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/proofs/{transactionId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/proofs/{transactionId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/organisation/{orgId}/outlet-options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/organisation/{orgId}/outlet-options",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/categoryMapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/{methodId}/org/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/{methodId}/org/{orgId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/organisation/{orgId}/active-users",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/organisation/{orgId}/active-users",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation/{orgId}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/system_setting/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/system_setting/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse_zone/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse_zone/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/banner_mapping/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/banner_mapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/user_actions/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/action/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/order_status/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/order_status/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/approve",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/approve",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/user_field/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/user_field/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/admin",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/bnpl-sr-approvals/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/bnpl-sr-approvals/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_admin_user/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_admin_user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/pod-limit-config/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE",
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/pod-limit-config/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_sub_admin/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/admin/update_sub_admin/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/options/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/options/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob/{lobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob/{lobId}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_state/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_state/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_state/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_state/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/role/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/role/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-hshwh3a5ayb6b9cz.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/menu/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/menu/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/updateHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/updateHelper",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/removeHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/removeHelper",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/orders/{orderId}/ocr-bypass",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/orders/{orderId}/ocr-bypass",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_city/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_city/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_city/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_city/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/{id}/clone",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role/{id}/clone",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/delete_url/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_url/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/getHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/getHelper",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/paymentPlatform/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/paymentPlatform/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/menu/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/menu/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{id}/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{id}/status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/list_customer_organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/list_customer_organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/get-by-outlet-manager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/get-by-outlet-manager",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/admin/salesforce/sync",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/admin/salesforce/sync",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/update_active_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/update_active_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/user/kams-stats",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/user/kams-stats",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/business_type_department_mapper",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/business_type_department_mapper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/find-by-name",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/find-by-name",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/change_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/change_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/upload-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/upload-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update/b2b",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update/b2b",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update/b2c",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update/b2c",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllState",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllState",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/update-self",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/update-self",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/outlets",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/outlets",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/warehouse/capacity/daily/details/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/daily/details/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/validate-business-registration/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/validate-business-registration/{everything}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{outletId}/attachments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{outletId}/attachments",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/business_types/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/business_types/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CRM"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/business_type_department_mapper/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/business_type_department_mapper/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getCityFromState/{stateId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getCityFromState/{stateId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/get-by-org-id/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/get-by-org-id/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/update-mobile/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/update-mobile/{id}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{id}/verify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{id}/verify",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/outlet/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/outlet/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/update/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/update/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/user/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/search/add/sit/product/index/configuration​",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/search/add/sit/product/index/configuration​",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/search/update/sit/product/index/configuration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/search/update/sit/product/index/configuration",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{outletId}/delivery-charge",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{outletId}/delivery-charge",
      "UpstreamHttpMethod": [
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/paylater/manual-adjustment",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/manual-adjustment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/submit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/submit",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    }
  ],
  "GlobalConfiguration": {
    "BaseUrl": "https://ditapigatewayl1.deliverit.net.in"
  }
};
let qaRouteMap = {};
qa.Routes.map(route => {
  qaRouteMap[route.UpstreamPathTemplate] = route;
});

let prod = {
  "Routes": [
    {
      "UpstreamPathTemplate": "/api/paylater/reverse-payment",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/reverse-payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{outletId}/delivery-charge",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{outletId}/delivery-charge",
      "UpstreamHttpMethod": [
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/warehouse/capacity/daily/details/warehouse-cutoff-delivery-date",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/daily/details/warehouse-cutoff-delivery-date",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/create_order_qr_code_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/create_order_qr_code_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/create_payment_link_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/create_payment_link_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/collection-products-by-subcategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/collection-products-by-subcategory",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/delivery_boy_payment/get_cash_for_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/delivery_boy_payment/get_cash_for_order",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/upload-csv",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/upload-csv",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/enterprise/applicable-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/enterprise/applicable-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/top-buys-sub-category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/top-buys-sub-category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/cross-sell",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/cross-sell",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/upsell",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/upsell",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/swap",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/swap",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/similar-products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/similar-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/v1/recommendations/previously-bought",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/recommendations/previously-bought",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/validateCampaignRuleset",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/validateCampaignRuleset",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/get-products-by-codes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/get-products-by-codes",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/discount-condition-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/discount-condition-types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/pageBanner/get_all_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/pageBanner/get_all_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/reassign_banners_to_warehouse",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/reassign_banners_to_warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/get_all_vehicle_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/get_all_vehicle_details",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/partner/confirm-delivery/verify-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/partner/confirm-delivery/verify-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_warehouse_map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_warehouse_map",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/list_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/list_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/cartItemsCounter",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/cartItemsCounter",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-mapper/sync-mappers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-mapper/sync-mappers",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/get_delivery_time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/get_delivery_time",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-payments/getAllOrderPayments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/getAllOrderPayments",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/partner/confirm-delivery/send-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/partner/confirm-delivery/send-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/details_with_customer_type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/details_with_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/verify-admin-otp-sales-app",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/verify-admin-otp-sales-app",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/collection-by-cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/collection-by-cms",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/check-location",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/check-location",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_refresh_token_customer",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/get_refresh_token_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/select_address",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/select_address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/get_all_orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-filterable/fields",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-filterable/fields",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/upload-deal-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/upload-deal-products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations/scope/active",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations/scope/active",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/get_all_vehicle_types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/get_all_vehicle_types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/filter-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/filter-products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/delivery-date-time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/delivery-date-time",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/update_route_tasks_sequence",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/update_route_tasks_sequence",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/get_orders_eta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/get_orders_eta",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/applicable-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/applicable-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bill-settlement-admin",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/bill-settlement-admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/settle-dues-admin",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/settle-dues-admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/refunds/order/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/refunds/order/{orderId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/updateCustomersViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/updateCustomersViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/user/kams-stats",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/user/kams-stats",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/get_recommended_products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_recommended_products",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_delivery_boy_profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_delivery_boy_profile",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/deliveryBoy/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/deliveryBoy/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/categories/all_with_subcategories",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/categories/all_with_subcategories",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/zohoEditProductWebhook",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zohoEditProductWebhook",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_banners_sub_banners",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_banners_sub_banners",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/updateProductsViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/updateProductsViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/order/payment/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/order/payment/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/deal-product/rank",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/deal-product/rank",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/add-update",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/add-update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/executions/logs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/executions/logs",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/billing-frequencies",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/billing-frequencies",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/transaction-reasons",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/transaction-reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_catalog_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/change_catalog_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/sync-product-to-azure",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/sync-product-to-azure",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/get-slots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/get-slots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/createTemplate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/createTemplate",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/verifyRazorPayPayment",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/verifyRazorPayPayment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/upload_product_image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/upload_product_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/mapping/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/mapping/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/add_to_cart_validator/validate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/add_to_cart_validator/validate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/auth/salesforce/generate-token",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-integration-api-prod-esg5cafxargdg8hu.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/auth/salesforce/generate-token",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/getOutletUser",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/getOutletUser",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/create_product_slab",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_product_slab",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_banner_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_banner_image",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/toggle-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/toggle-status",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/verify-coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/verify-coupon",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/templimit/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/templimit/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/pickingslip/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/pickingslip/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_system_settings",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_system_settings",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/getAllDeliverySlots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/getAllDeliverySlots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/payment",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/upload-pod-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/upload-pod-image",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/customer/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/customer/address",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/unrouted_quick_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/unrouted_quick_orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/request",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/request",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/approve",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/approve",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/pending",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/pending",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/service-area-polygons/getall",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/service-area-polygons/getall",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "serviceability-service-production-dufud3etc0hvg6d2.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/getTemplate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/getTemplate",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_slabs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_slabs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/deliveries/calc",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/deliveries/calc",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/TradeCredit/preapproval",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/TradeCredit/preapproval",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/customer",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff/reject",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff/reject",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/get-coupons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/get-coupons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/auth/unblock-user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/auth/unblock-user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/executions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/executions",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/sub_categories/getAllSubCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllSubCategory",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/category_products",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/category_products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/page/get_page_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/page/get_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/verify_payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/verify_payment",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/logs/createLog",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/logs/createLog",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/verify-admin-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/verify-admin-otp",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/user-roles/cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user-roles/cache",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/scheduler",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/scheduler",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/cash/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deliveryagent/cash/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/get_warehouse_id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get_warehouse_id",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/search_productv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/search_productv3",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/customer_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/customer_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/user/deals",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/user/deals",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/refresh-captcha",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/refresh-captcha",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/refunds/outlet-config",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/refunds/outlet-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/forgotPassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/forgotPassword",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/detailProductv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/detailProductv3",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/uploadProducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/uploadProducts",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/search-product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/search-product",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/sync-to-search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-qa-api.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/sync-to-search",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/create_route_task",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_route_task",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-payments/verify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/verify",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/order-comment/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/vendors/validate-gst",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "vendor-service-qa.calmpebble-cd76aefa.centralindia.azurecontainerapps.io"
        }
      ],
      "UpstreamPathTemplate": "/api/vendors/validate-gst",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/refresh-captcha",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/refresh-captcha",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/categories/getAllCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllCategory",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/token_refresh",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/token_refresh",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/token_refresh",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/token_refresh",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_images",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/url_shortener",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/url_shortener",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/settlements/outstanding",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/outstanding",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/product/seo/allproducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/product/seo/allproducts",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/search/products/details",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/search/products/details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/download_file",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/download_file",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/products-rfq/add-quotes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/products-rfq/add-quotes",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllProduct",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllProduct",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/deliveries",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/deliveries",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/autocomplete",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/autocomplete",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/stop_all_routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/stop_all_routes",
      "UpstreamHttpMethod": [
        "patch"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment-type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/order-comment-type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/testimonials",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/testimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payments/status/order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payments/status/order",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/product_list",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/product_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/order-sequence",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/order-sequence",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/rider/update_location",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/rider/update_location",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/activate_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/activate_route",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/meta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/meta",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/Pharma/invice/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/Pharma/invice/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_file",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_file",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/update-self",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/update-self",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/paylater",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/paylater",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/clock-in",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/clock-in",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllBrand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllBrand",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/quick-deals/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/quick-deals/products",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/collection",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/collection",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/chat/completions",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/chat/completions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/options",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/discardRoute",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/discardRoute",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/places/autocomplete",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/places/autocomplete",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/pricing/compare",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/pricing/compare",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/search/products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/search/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/{organizationId}/remaining-pod-limit",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/{organizationId}/remaining-pod-limit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/pod-limit-config",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/pod-limit-config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/pod-limit-config/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE",
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/pod-limit-config/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/verifyOtp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/verifyOtp",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/contactUs",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/contactUs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/partner/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/logout",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/azure/suggest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/azure/suggest",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types/create",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/edit_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/edit_route",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/sync/products",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/sync/products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/bulk-upload-data",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/DataUpload",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-prod-utils-hffueyc6ahaucah8.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/captcha/generate",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/captcha/generate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "identity-service-production-hdfhb4b8cpgta0be.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/login",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/login",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/payments/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payments/status",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/geocode/reverse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/geocode/reverse",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/user/login",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/login",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/rider/overview",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/rider/overview",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/places/details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/places/details",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widgets-pages",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widgets-pages",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/bnpl-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/bnpl-status",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/deal-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deal-types",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/sessions",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/sessions",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/update_vehicle_details?id={id}&vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/update_vehicle_details?id={id}&vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/create_vehicle_details?vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/create_vehicle_details?vendorName={vendorName}&vehicleRegNumber={vehicleRegNumber}&vehicleTypeId={vehicleTypeId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/draft_route_tasks?jobId={jobId}&resourceName={resourceName}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/draft_route_tasks?jobId={jobId}&resourceName={resourceName}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/billing-frequencies/{frequencyId}/update-graceDays",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/billing-frequencies/{frequencyId}/update-graceDays",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/download-csv/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/download-csv/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/get_available_vehicles?warehouseId={warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/get_available_vehicles?warehouseId={warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/update_vehicle_type?name={name}&id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/update_vehicle_type?name={name}&id={id}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/change_route_status/{routeId}?status={status}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/change_route_status/{routeId}?status={status}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/cash/validate-limit/{agentId}/{amount}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/deliveryagent/cash/validate-limit/{agentId}/{amount}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/details_with_warehouse_status/{bannerId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/details_with_warehouse_status/{bannerId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/list_draft_routes?warehouseId={warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/list_draft_routes?warehouseId={warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_small_cart_config_detail?id={id}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/get_small_cart_config_detail?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-details/delete_vehicle_details?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-details/delete_vehicle_details?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/customer-type-mapping/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/customer-type-mapping/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/specific-customers/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/specific-customers/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/create_vehicle_type?name={name}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/create_vehicle_type?name={name}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/delivery-date-time",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/delivery-date-time",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/get_editable_route_tasks/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/get_editable_route_tasks/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/warehouse/{warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/warehouse/{warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/credit-payment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/credit-payment",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_small_cart_config?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_small_cart_config?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse/role/{userId}/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse/role/{userId}/mapping",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/vehicle-types/delete_vehicle_type?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/vehicle-types/delete_vehicle_type?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/total-outstanding",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/total-outstanding",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/settlement-preview",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/settlement-preview",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/suspend-customer",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/suspend-customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/reset/delivery",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/reset/delivery",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/get-bill-history",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/get-bill-history",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/creditnote/{invoiceid}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/creditnote/{invoiceid}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/order-after",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/order-after",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products/{dealProductId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products/{dealProductId}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/outlets/mobile/{mobileNo}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/outlets/mobile/{mobileNo}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/role_menu_action?roleId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action?roleId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders/outlet/{outletId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders/outlet/{outletId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}/grace-date",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}/grace-date",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/measure_unit/delete_measure_unit?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_measure_unit?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_page_cms_detail?id={id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_page_cms_detail?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/order_timeline?orderId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order_timeline?orderId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/complete_route_admin/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/complete_route_admin/{routeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/toggle-status/{creditId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/toggle-status/{creditId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/invoice/{invoiceid}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/invoice/{invoiceid}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products-csv/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products-csv/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/refunds/outlet-config/{outletId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/refunds/outlet-config/{outletId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_product_image/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_product_image/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/list_new_routes/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/list_new_routes/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_product_slab/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_product_slab/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/wallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/wallet",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/mapping/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/mapping/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/start_route_admin/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/start_route_admin/{routeId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/channel/{channel}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/channel/{channel}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/delete_page_cms?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/delete_page_cms?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/riders/available?warehouseId={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/riders/available?warehouseId={id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/delete/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/delete/{couponId}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/customer-coupon/detail/{couponId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "promotion-service-production-f3fpakeaejamftee.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-coupon/detail/{couponId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/templimit/{creditId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/templimit/{creditId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_logs/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/get_logs/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/app",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/app",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/job-status/{warehouseId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/job-status/{warehouseId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/complete_route/{riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/complete_route/{riderId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/da",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/da",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/update-mappings",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/update-mappings",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/url_shortener/{code}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/url_shortener/{code}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/jobs/{jobId}/retry-poll",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/jobs/{jobId}/retry-poll",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collection-mapper/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collection-mapper/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/list-jobs/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/list-jobs/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/ignored_orders/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/ignored_orders/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{creditId}/bills",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{creditId}/bills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/unrouted/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/unrouted/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/start_route/{riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/start_route/{riderId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}/status",
      "UpstreamHttpMethod": [
        "PATCH"
      ]
    },
    {
      "DownstreamPathTemplate": "/collection_tags/deleteTag?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/deleteTag?id={id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/inventory_reservations/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/inventory_reservations/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/order-comment/{orderId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/order-comment/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/bills/{billId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/bills/{billId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/activateJob/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/activateJob/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/{daId}/blocking",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/{daId}/blocking",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/discardJob/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/discardJob/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ext/sales/orders/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/ext/sales/orders/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/user/get_cms?id={id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_cms?id={id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/delivery-eta-config/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/delivery-eta-config/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{id}/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/paylater/{id}/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/sastokenurl/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-common-service-dev-dwemdxb6h2hxatd9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/sastokenurl/{everything}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/widget-collections/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widget-collections/{id}",
      "UpstreamHttpMethod": [
        "DELETE",
        "GET",
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/mapping",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/routes/tag-rules/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/tag-rules/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Notification/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Notification/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}/rules",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}/rules",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/widgets/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/widgets/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/ean/status/{active}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/ean/status/{active}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE",
        "POST",
        "PUT"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/paylater/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/da-ledger/{daId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-ledger/{daId}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_warehouse_map",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_warehouse_map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_warehouse_map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-product-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-product-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/list_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/list_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_catalog_mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_catalog_mapping",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_warehouse_maps",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_warehouse_maps",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payment_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payment_details",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-item-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/zoho-product-mapping/update-zoho-item-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/change_catalog_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/change_catalog_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/get-all-customer-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/get-all-customer-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/upload_product_image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/upload_product_image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/previous-month-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/previous-month-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_wallet_offer_cashback_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_wallet_offer_cashback_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/create_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/create_product_slab",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/update_product_slab",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/update_product_slab",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/current-month-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/current-month-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_service_area_ploygon_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_service_area_ploygon_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfigurationSalesApp",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfigurationSalesApp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/get_delivery_boy_payments",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/get_product_images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/get_product_slabs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/get_product_slabs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateProductExcelWithCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateProductExcelWithCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-delivery-executive-images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-delivery-executive-images",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_small_cart_config/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_small_cart_config/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_small_cart_config_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_small_cart_config_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/dashboard-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/dashboard-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_sub_sub_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/api/change_sub_sub_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product/get_all_for_collections/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_for_collections/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/products/inventory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/products/inventory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/get-all-targets",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/get-all-targets",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/wallet_offer_cashback_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/wallet_offer_cashback_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_wallet_offer_cashback",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_wallet_offer_cashback",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_small_cart_config",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_small_cart_config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_service_area_polygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_service_area_polygon",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_all_sub_category/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_category/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_sub_sub_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_sub_sub_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_sub_sub_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse/role/user/mapping",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse/role/user/mapping",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/updateOutletSpecificPricing",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateOutletSpecificPricing",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/create_order_with_razor_pay",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/create_order_with_razor_pay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/unreadCustomerNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/unreadCustomerNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/daily-metrics",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/daily-metrics",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/create-target",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/create-target",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-person/update-target",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-person/update-target",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addAvailabilityAreaPolygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addAvailabilityAreaPolygon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAvailabilityAreaPolygon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAvailabilityAreaPolygon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/change_sub_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoiceAndGstConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/quickDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/salesApp/getAllSubCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/salesApp/getAllSubCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateDateWiseOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateDateWiseOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateKamDashboardReport",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateKamDashboardReport",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketConverstation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAllOrgWiseOutletPricing",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllOrgWiseOutletPricing",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/generate_order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/generate_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_small_cart_config",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_small_cart_config",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_sub_banner_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_banner_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_sub_sub_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_customer_type",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomerProductDetail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomerProductDetail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/assignDeliveryBoyToOrder",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/assignDeliveryBoyToOrder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/unreadAdminNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/unreadAdminNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_account_managers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_account_managers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/credit-notes/recalculate",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/credit-notes/recalculate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/create_standard_order_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_standard_order_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/add_remove_to_wishlistv3",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/add_remove_to_wishlistv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_all_category/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_category/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/add_update_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_sub_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_sub_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_sub_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_sub_sub_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_sub_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/salesApp/getAllCategory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/salesApp/getAllCategory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateFirstOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateFirstOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/reconcile/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/reconcile/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_page_cms/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_page_cms/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/map-customer-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/map-customer-types",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_sub_area_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_sub_area_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/change_category_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_category_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_product/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/get_all_product/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_sheet_data",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_product_sheet_data",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_customer_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_customer_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addEditCustomerAddress",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addEditCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/cart_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/cart_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/creditnotes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/creditnotes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_department",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_order_payables",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_order_payables",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_page_cms_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_page_cms_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update-zoho-invoice-id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update-zoho-invoice-id",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_banner/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_banner/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_product_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/product/change_product_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_coupon/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_coupon/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_customer_type",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllCustomerAddress",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/customer/getAllCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/detailCustomerAddress",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/detailCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/enterprise/clear_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/enterprise/clear_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getInventoryStockList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getInventoryStockList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getDashboardCountData",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getDashboardCountData",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateSCMOrderExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateSCMOrderExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/logout_all",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_refresh_tokens",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation/{orgId}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/organisation/{id}/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/organisation/{id}/lob",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/lob/{lobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/lob/{lobId}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant/test-connection",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant/test-connection",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_sub_department",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_sub_department",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/get_sub_admins/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_sub_admins/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-page-cms-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-page-cms-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/wallet/rechargeWallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/wallet/rechargeWallet",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/create_quick_order_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/create_quick_order_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/systemuser/update-role-keycloak",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "identity-service-production-hdfhb4b8cpgta0be.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/systemuser/update-role-keycloak",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/customerNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/customerNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/customer_order_stats",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/customer_order_stats",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_banner_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_banner_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_brand/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_brand/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addCategoryWithExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addCategoryWithExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/get_all_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_assign_areas",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_assign_areas",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_coupon_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_coupon_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deletCustomerAddress",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/customer/deletCustomerAddress",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/create-delivery-slot",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/create-delivery-slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update-delivery-slot",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/update-delivery-slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateProductExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateProductExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/customers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/customers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/get_all_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_measure_unit",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/initiate-tc/refunds/",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/initiate-tc/refunds/",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/set_customer_profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/set_customer_profile",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_sub_area",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/addAvailabilityArea",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addAvailabilityArea",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAvailabilityArea",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAvailabilityArea",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/change_brand_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_brand_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/add_update_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_category",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_category_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_category_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/sub_categories/remove_sub_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/bulk_update_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/bulk_update_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomerProducts",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomerProducts",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_order_status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/change_order_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/uploadDeliveryProof",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/uploadDeliveryProof",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllDeliverySlots",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAllDeliverySlots",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateReportExcel",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateReportExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notification/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/notification/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notificationDetails",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/notificationDetails",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/invoices",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/invoices",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_storagetype",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_user/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_user/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/update_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_measure_unit",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_city/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_city/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get-page-cms-images",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get-page-cms-images",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_page_cms",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generate-custom-otp",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/generate-custom-otp",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/change_area_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/change_area_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_banner",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/removeTestimonials",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/removeTestimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deleteCartDiscount",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/deleteCartDiscount",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_product_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/product/get_product_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_role_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_role_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_user_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_user_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/regenerateInvoices",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/regenerateInvoices",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/adminNotifications",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/adminNotifications",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_department",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_sub_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_sub_department",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_storagetype",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_storagetype",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/user-action/access",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user-action/access",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_page_banner",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_page_banner",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/getAllOrganisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllOrganisation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload-brand-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload-brand-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/bnpl-sr-approvals/",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/bnpl-sr-approvals/",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/get_all_wishlistv3",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_all_wishlistv3",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/get-customer-types",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/get-customer-types",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/credit/settle-bill",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/credit/settle-bill",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/credit/settle-dues",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/credit/settle-dues",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/updateDeviceToken",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateDeviceToken",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_sub_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_banner",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/change_hub_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/change_hub_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_order_ids",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_order_ids",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/regenerateInvoice",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/regenerateInvoice",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addtoCartViaExcel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addtoCartViaExcel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/addInventoryStock",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/addInventoryStock",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getInventoryStock",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getInventoryStock",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/newProductRequest",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/newProductRequest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/additionalCharges",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/additionalCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicketList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicketList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/zoho/synch/orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/zoho/synch/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_department",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_department",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/get_all_brand/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/brands/get_all_brand/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/newProductRequest",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/newProductRequest",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_sub_area",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/add_update_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_brand",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/get_all_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_category",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_customer",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/smallCartCharges",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/smallCartCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouseManager",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouseManager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role_menu_action",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/measure_unit/add_measure_unit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_measure_unit",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_warehouse_id",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_warehouse_id",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_page_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_page_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/bulk_add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/bulk_add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_area",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_sub_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_sub_area",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/remove_category",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_category",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_product",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/product/get_all_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_product_v1",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/edit_product_v1",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_update_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_update_role",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_customer",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/update_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_customer",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/shippingCharges",
      "UpstreamHttpMethod": [
        "DELETE",
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/shippingCharges",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_storagetype",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_storagetype",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_page_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_page_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/tax_details/get_tax_details",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_tax_details",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/cash/initiate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/cash/initiate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/changePassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/changePassword",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_banner",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_sub_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_sub_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_update_cms",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_update_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_product",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/product/remove_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_product_v1",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_product_v1",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_coupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/vehicleDetails",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/vehicleDetails",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_all_orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/search_product",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/search_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/generateReport",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/generateReport",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_sub_admins",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/admin/get_sub_admins",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_department",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_department",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/vehicle/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/vehicle/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/uploadPodImage",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/uploadPodImage",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/bulkRankUpdate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/bulkRankUpdate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/cash/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/cash/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/link/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/link/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/rechargeWallet",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/rechargeWallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/get_all_orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/get_all_orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/generate_order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/generate_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/systemuser/add-keycloak",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "identity-service-production-hdfhb4b8cpgta0be.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/systemuser/add-keycloak",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_state",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_state",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_banner",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_brand",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/coupon_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/coupon_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_coupon",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/customer_type",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/customer_type",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/removeVehicle",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/removeVehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicket",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicket",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/supportTicket",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/supportTicket",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/vehicleStatus",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/vehicleStatus",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/resetPassword",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/resetPassword",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/walletHistory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/walletHistory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/walletByPayId",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/walletByPayId",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/qr/initiate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/qr/initiate",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/walletHistory",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/walletHistory",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product/product_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_list",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_city",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_city",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_area",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/remove_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_brand",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/testimonials",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/testimonials",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/cartDiscount",
      "UpstreamHttpMethod": [
        "POST",
        "PATCH",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/cartDiscount",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/edit_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/assign_areas",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/assign_areas",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_role",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_user",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_customer",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/add_customer",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/leaCustomers",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/leaCustomers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/slot",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/slot",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/getAllCoupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/getAllCoupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/apply_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/apply_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/notification",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/notification",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/credit-notes",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/credit-notes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_kam_list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_kam_list",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order_status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_page",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/action",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user_actions",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/get_all_urls",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_urls",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/logs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/logs",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/createHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/createHelper",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllCoupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllCoupon",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/order_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/order_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/apply_coupon",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/apply_coupon",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_area",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_area",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/add_product",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/product/add_product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/get_all_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/get_all_hub",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_role",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/user_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/user_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_user",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoice/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoice/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/menu/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/menu/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/flush_cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/flush_cache",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/roles-cache/rebuild",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/role/roles-cache/rebuild",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/roles-cache",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/role/roles-cache",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_page",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/delete_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_page",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/listHelpers",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/listHelpers",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getAllState",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getAllState",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/add_to_cart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/add_to_cart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/cart_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/cart_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_banner",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_banner",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/appVersion",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/appVersion",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/appVersion",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/appVersion",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_hub",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/hub_detail",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/hub_detail",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_hub",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/edit_order",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/edit_order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/deliveries",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/deliveries",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settlements/writeoff",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settlements/writeoff",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/brands/get_all_brand",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/brands/get_all_brand",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_state",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_state",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/getAllTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/getAllTag",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/updateTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/updateTag",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-filterable",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-filterable",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/routes/assign_route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/routes/assign_route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/clearCart",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/user/clearCart",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/register",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/register",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_city",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_city",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_page",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_page",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/admin/profile",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/profile",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/get_cms",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/get_cms",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/add_hub",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/add_hub",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/vehicle",
      "UpstreamHttpMethod": [
        "POST",
        "PATCH",
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/vehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/invoice",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/invoice",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/reorder",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/reorder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/reorder",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/reorder",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/collection_tags/addTag",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/addTag",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/logout",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/device",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/device",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/notify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/notify",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/wallet",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/wallet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/logout",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/logout",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "CustomerAuth",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/paymentPlatform",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/paymentPlatform",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role/{id}/clone",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role/{id}/clone",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/menu",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/menu",
      "UpstreamHttpMethod": [
        "POST",
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/ean",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/ean",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE",
        "POST",
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/product_mapping/delete_product_image/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/delete_product_image/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/product_mapping/delete_product_slab/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/product_mapping/delete_product_slab/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/warehouse/capacity/configuration/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/configuration/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/reconcile/mobile/{mobile}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/reconcile/mobile/{mobile}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/page_banner_mapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/page_banner_mapping/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/trade-credit/admin/mapper/mobile/{mobile}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/trade-credit/admin/mapper/mobile/{mobile}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/delivery/reset",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/delivery/reset",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/proofs/{transactionId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/proofs/{transactionId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/categories/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/categoryMapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/{methodId}/org/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/{methodId}/org/{orgId}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/system_setting/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/system_setting/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/business_types/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/business_types/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CRM"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/warehouse_zone/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/warehouse_zone/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/banner_mapping/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/banner_mapping/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/user/getCityFromState/{stateId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/user/getCityFromState/{stateId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/user_actions/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/action/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/order_status/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/order_status/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/approve",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/approve",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/reasons",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/user_field/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/user_field/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/order/{orderId}/address",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/admin",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/admin",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/bnpl-sr-approvals/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/bnpl-sr-approvals/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/remove_admin_user/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/remove_admin_user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/products/{dealId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/products/{dealId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/update_sub_admin/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/admin/update_sub_admin/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}/pdf",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/payments/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/payments/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/role_menu_action/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/role_menu_action/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/options/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/options/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_state/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_state/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_state/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_state/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/role/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/role/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-hshwh3a5ayb6b9cz.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/menu/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/api/admin/menu/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/credit-notes/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/credit-notes/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/updateHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/updateHelper",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/removeHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/removeHelper",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/update_city/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/update_city/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/remove_city/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/remove_city/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/url/delete_url/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/delete_url/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/{id}/getHelper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/{id}/getHelper",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-payments/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-payments/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-rewards/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-rewards/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/paymentPlatform/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/paymentPlatform/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/menu/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/menu/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/manage/auth-tenant/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/manage/auth-tenant/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaign-deals/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaign-deals/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/campaigns/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/campaigns/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/list_customer_organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/list_customer_organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/get-by-outlet-manager",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/get-by-outlet-manager",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/admin/salesforce/sync",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/admin/salesforce/sync",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/update_active_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/update_active_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/business_type_department_mapper",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/business_type_department_mapper",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/find-by-name",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/find-by-name",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/change_status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/change_status",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/upload-image",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/upload-image",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update/b2b",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update/b2b",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update/b2c",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update/b2c",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/create",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/create",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/update",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/update-self",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/update-self",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/outlets",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/outlets",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-user",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/warehouse/capacity/daily/details/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/warehouse/capacity/daily/details/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/validate-business-registration/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/validate-business-registration/{everything}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{outletId}/attachments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{outletId}/attachments",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/business_type_department_mapper/{id}",
      "UpstreamHttpMethod": [
        "PUT",
        "DELETE"
      ],
      "DownstreamPathTemplate": "/business_type_department_mapper/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/get-by-org-id/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/get-by-org-id/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/update-mobile/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/update-mobile/{id}",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{id}/verify",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{id}/verify",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/outlet/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/outlet/{id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/update/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/update/{id}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/orders/{orderId}/ocr-bypass",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/orders/{orderId}/ocr-bypass",
      "UpstreamHttpMethod": [
        "PATCH"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/user/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/settings-metadata/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/settings-metadata/{id}",
      "UpstreamHttpMethod": [
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/customer-outlet/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/customer-outlet/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PATCH",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/outlet-products/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/outlet-products/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/organisation/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/organisation/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{id}",
      "UpstreamHttpMethod": [
        "GET",
        "PUT",
        "DELETE"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak",
          "CustomerAuth"
        ],
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/v1/customers/recency",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/v1/customers/recency",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "ai-apis-production.delightfulsand-d2ec02c0.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/riders/locations/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/riders/locations/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "rider-locations-python-svc.wonderfulbush-e800230b.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/hrone/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-common-service-dev-dwemdxb6h2hxatd9.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/hrone/{everything}",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/upload_with_latlong",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "cms-service-production-eehfb0b3ekbvckdq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/upload_with_latlong",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/dn",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ],
      "DownstreamPathTemplate": "/api/dn",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/dn/{id}/settle",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/dn/{id}/settle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/collection-by-payment-mode",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/collection-by-payment-mode",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/inventory-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/inventory-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/finance-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/finance-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/dns-reconciliation",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/dns-reconciliation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/close",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/close",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ledger/refund-settled",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/ledger/refund-settled",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/ledger/return-verified",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/ledger/return-verified",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/routes-count",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/routes-count",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/settled-routes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/settled-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/unsettled-routes",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/unsettled-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/feature/warehouse-closure/status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/feature/warehouse-closure/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/closure-status",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/closure-status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/reasons",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/mark",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/mark",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/reattempt/stop-trip",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/reattempt/stop-trip",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/prevent-navigation",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/prevent-navigation",
      "UpstreamHttpMethod": [
        "GET",
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/orders",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/replace",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/replace",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/da/payment/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/da/payment/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/payment/neft/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/payment/neft/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/payment/card_swipe/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/payment/card_swipe/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-payments/neft/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-payments/neft/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/da-payments/card-swipe/collect",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/da-payments/card-swipe/collect",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/user/projects",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/projects",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/search",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/organisation/{orgId}/active-users",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/organisation/{orgId}/active-users",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{userId}/organisation/{orgId}/outlet-options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{userId}/organisation/{orgId}/outlet-options",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/organisation/{orgId}/outlet-options",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/organisation/{orgId}/outlet-options",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/user/{id}/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-customer-api-prod-h0hqfpd8dqejbgfc.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/user/{id}/status",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKeys": [
          "Keycloak"
        ],
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/payment-methods/org/{orgId}/sales",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "payment-service-prod-d4ancnarg6crascq.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/payment-methods/org/{orgId}/sales",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/warehouse-closure/route-settlement-check/{order_id}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/warehouse-closure/route-settlement-check/{order_id}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "warehouse-dashboard-prod-api.proudbeach-8bfde218.centralindia.azurecontainerapps.io"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/reattempt/edit",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/reattempt/edit",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/products-rfq/list",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "catalog-service-production-a6gvefdthde5etf6.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/products-rfq/list",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/manage/page-field/permission",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/page-field/permission",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/manage/page-field/permissions/bulk",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/manage/page-field/permissions/bulk",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "usermanager-service-production-h6gdexgbc3bxhwa9.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/orders/unrouted-orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/unrouted-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/drafted-orders",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/drafted-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/ignored-orders/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/ignored-orders/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/order-clusters",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/order-clusters",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/getAllOrderClusters",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/getAllOrderClusters",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/cache-order",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/cache-order",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/unclustered-orders",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/orders/unclustered-orders",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/orders/cluster-by-order-ids",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/orders/cluster-by-order-ids",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/vehicles/unrouted-vehicles",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/vehicles/unrouted-vehicles",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/vehicles/drafted-vehicles",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/vehicles/drafted-vehicles",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/warehouse-routes",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/warehouse-routes",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-clustered-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-clustered-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/edit-route/{jobId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/edit-route/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/status/{routeId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/status/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/create-routes-from-excel",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/create-routes-from-excel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/discard-draft-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/routes/discard-draft-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/end-all-running",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/routes/end-all-running",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/drafted-jobs",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/drafted-jobs",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/search-draft-job-meta",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/search-draft-job-meta",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/discard-job/{jobId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/jobs/discard-job/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/save-job/{jobId}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/save-job/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/status/{jobId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/jobs/status/{jobId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/jobs/search",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/jobs/search",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/routes/newList",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/routes/newList",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/editable-route-tasks/{routeId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/editable-route-tasks/{routeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/assign-route",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/assign-route",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/all-vehicle",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/all-vehicle",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/order-sequence?riderId={riderId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/order-sequence?riderId={riderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/rider-delay",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/rider-delay",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/task/status/{orderId}",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/rider/task/status/{orderId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/get_available_riders/{warehouseid}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/rider/get_available_riders/{warehouseid}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/rider/route/trip/{riderId}/{type}",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/rider/route/trip/{riderId}/{type}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-all-skills",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-all-skills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/add-update-skills",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/skills/add-update-skills",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-skills/status",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/skills/update-skills/status",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-all-customer-type-skill-map",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-all-customer-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-customer-type-skill-map/{customerTypeId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-customer-type-skill-map/{customerTypeId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-customer-type-skill-map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/skills/update-customer-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-routing-status?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-routing-status?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-routing-orders-status?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-routing-orders-status?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/dashboard/get-delayed-routes?WarehouseId={WarehouseId}&Date={Date}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/dashboard/get-delayed-routes?WarehouseId={WarehouseId}&Date={Date}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/routes/{routeId}/assignment",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/routes/{routeId}/assignment",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/get-vehicle-type-skill-map/{vehicleId}",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/skills/get-vehicle-type-skill-map/{vehicleId}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "UpstreamPathTemplate": "/skills/update-vehicle-type-skill-map",
      "UpstreamHttpMethod": [
        "PUT"
      ],
      "DownstreamPathTemplate": "/skills/update-vehicle-type-skill-map",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "lumi-service-production-fcc6cdfhfaf5a4av.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/trip/start",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/trip/start",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/deliveryagent/trip/stop",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "deliveryagent-service-production-h9eddsaqfsebhjdh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/partner/trip/stop",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/petpooja/{everything}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-backend-api-prod-arddbsefhea0bhg3.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/petpooja/{everything}",
      "UpstreamHttpMethod": [
        "GET",
        "POST",
        "PUT",
        "DELETE"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-return/save-reason",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-return/save-reason",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/sales-return/reasons",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/sales-return/reasons",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "DownstreamPathTemplate": "/api/admin/customer_priority/evaluate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/admin/customer_priority/evaluate",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/Document/cashcollectionstatement/pdf",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "scheduler.deliverit.net.in"
        }
      ],
      "UpstreamPathTemplate": "/api/Document/cashcollectionstatement/pdf",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/admin/standardDeliveryConfiguration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ],
      "AuthenticationOptions": {
        "AuthenticationProviderKey": "Keycloak",
        "AllowedScopes": []
      }
    },
    {
      "UpstreamPathTemplate": "/api/user/standardDeliveryConfiguration/active",
      "UpstreamHttpMethod": [
        "GET"
      ],
      "DownstreamPathTemplate": "/api/user/standardDeliveryConfiguration/active",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "order-service-production-dkg5c2hdd6hsb7gh.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/api/paylater/{creditId}/templimit/{tempLimitId}/deactivate",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/paylater/{creditId}/templimit/{tempLimitId}/deactivate",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/paylater/{creditId}/templmit/update",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/paylater/{creditId}/templmit/update",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/confirm",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/confirm",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/orders/cancel",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/credit/bulk-payments/{uploadNumber}/orders/cancel",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "UpstreamPathTemplate": "/api/paylater/sync-bill-payments",
      "UpstreamHttpMethod": [
        "POST"
      ],
      "DownstreamPathTemplate": "/api/paylater/sync-bill-payments",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "dit-dis-payment-production-h9fmg8aza6dsdhfs.centralindia-01.azurewebsites.net"
        }
      ]
    },
    {
      "DownstreamPathTemplate": "/search/add/sit/product/index/configuration​",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "sit-search-service-production-gne0ftbzbmhsasey.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/search/add/sit/product/index/configuration​",
      "UpstreamHttpMethod": [
        "POST"
      ]
    },
    {
      "DownstreamPathTemplate": "/search/update/sit/product/index/configuration",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "sit-search-service-production-gne0ftbzbmhsasey.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/search/update/sit/product/index/configuration",
      "UpstreamHttpMethod": [
        "PUT"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/sit/search/autocomplete/stream",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "sit-search-service-production-gne0ftbzbmhsasey.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/sit/search/autocomplete/stream",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/sit/search-product",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "sit-search-service-production-gne0ftbzbmhsasey.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/sit/search-product",
      "UpstreamHttpMethod": [
        "GET"
      ]
    },
    {
      "DownstreamPathTemplate": "/api/search/autocomplete/stream",
      "DownstreamScheme": "https",
      "DownstreamHostAndPorts": [
        {
          "Host": "search-service-production-f2awc9b5ejgjcabz.centralindia-01.azurewebsites.net"
        }
      ],
      "UpstreamPathTemplate": "/api/search/autocomplete/stream",
      "UpstreamHttpMethod": [
        "GET"
      ]
    }
  ],
  "GlobalConfiguration": {
    "BaseUrl": "https://ditapigatewayl1.deliverit.net.in"
  }
};
let prodRouteMap = {};
prod.Routes.map((route) => {
  prodRouteMap[route.UpstreamPathTemplate] = route;
});

for (let key in qaRouteMap) {
  if (!prodRouteMap[key]) {
    console.log(`Route ${key} is present in QA but not in PROD`);
  }
}