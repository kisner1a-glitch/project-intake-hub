INSERT INTO intakes (client_name, contact_email, project_type, status, submitted_at, notes) VALUES
    ('Harbor & Finch Interiors', 'jules.finch@harborfinch.com', 'Website Redesign', 'Pending', now() - interval '1 day', 'Wants a moodboard review before kickoff. Prefers async communication over calls.'),
    ('Nolan Ridge Logistics', 'operations@nolanridge.com', 'Internal Tooling', 'In Review', now() - interval '3 days', 'Needs SSO integration with their existing Okta setup. Flagged as high priority by sales.'),
    ('Café Lumière', 'maria@cafelumiere.co', 'Brand Identity', 'Approved', now() - interval '6 days', 'Signed off on the proposal. Kickoff call scheduled for next Monday.'),
    ('Briarcliff Wealth Partners', 'contact@briarcliffwealth.com', 'Client Portal', 'Rejected', now() - interval '9 days', 'Budget did not align with scope. May revisit in Q3 with a reduced feature set.'),
    ('Pinewood Veterinary Group', 'admin@pinewoodvet.com', 'Mobile App', 'Pending', now() - interval '12 hours', 'Referral from an existing client. No notes yet, awaiting discovery call.'),
    ('Solstice Outdoor Co.', 'hello@solsticeoutdoor.com', 'E-commerce Platform', 'In Review', now() - interval '2 days', 'Migrating from Shopify. Needs inventory sync with their warehouse system.');
