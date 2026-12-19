INSERT INTO "Match" ("id", "homeTeam", "awayTeam", "date", "startTime", "status", "createdAt", "updatedAt")
VALUES ('match-barca-sociedad-001', 'Barcelona', 'Real Sociedad', '2026-12-19 21:00:00', '2026-12-19 21:00:00', 'UPCOMING', NOW(), NOW());

INSERT INTO "StadiumSection" ("id", "name", "category", "totalCapacity", "soldTickets", "pricePerTicket", "matchId", "createdAt", "updatedAt")
VALUES 
('section-north-001', 'North', 'Cat1', 1000, 0, 50, 'match-barca-sociedad-001', NOW(), NOW()),
('section-south-001', 'South', 'Cat1', 1000, 0, 50, 'match-barca-sociedad-001', NOW(), NOW()),
('section-west-001', 'West', 'Cat2', 800, 0, 75, 'match-barca-sociedad-001', NOW(), NOW()),
('section-east-001', 'East', 'Cat2', 800, 0, 75, 'match-barca-sociedad-001', NOW(), NOW()),
('section-vip-001', 'VIP', 'Cat1Premium', 500, 0, 150, 'match-barca-sociedad-001', NOW(), NOW());
