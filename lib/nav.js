export const sections = ['Dashboard','Publishers','Vertical Inventory','Buyer Requirements','Publisher Matching','Communication History','Negotiation History','Analytics & Reports','Notifications','User Management','Integrations','Settings']
  .map((label) => ({ label, slug: label.toLowerCase().replace(/[^a-z]+/g, '-') }));
