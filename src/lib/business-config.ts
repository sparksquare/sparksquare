export const businessConfig = {
  displayName: "Spark Square Farms",
  legalEntityName: null,
  address: null,
  operatingState: "Texas",
  location: "Texas, USA",
  supportEmail: "sparksquarefarms@gmail.com",
  supportPhone: null,
  openStatus: "OPEN 24/7",
  onlineOrdersMessage: "Online Orders Accepted Around the Clock",
  effectiveDate: "December 29, 2026",
  checkoutEnabled: false,
  taxConfirmed: false,
  paymentProcessingConfigured: false,
  fulfillmentConfigured: false,
} as const;

export const checkoutReady =
  businessConfig.checkoutEnabled &&
  businessConfig.taxConfirmed &&
  businessConfig.paymentProcessingConfigured &&
  businessConfig.fulfillmentConfigured;
