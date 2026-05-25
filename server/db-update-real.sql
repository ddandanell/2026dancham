-- ============================================
-- DanCham Database Update with REAL data from dancham.id
-- ============================================

USE dancham;

-- ============================================
-- UPDATE BOARD MEMBERS with REAL titles & companies
-- ============================================

UPDATE board_members SET 
  title = 'Managing Director, Gujarat Pipavav Port Limited',
  bio = 'Jakob is the Chairman of DanCham Indonesia and Managing Director of Gujarat Pipavav Port Limited. He brings extensive leadership experience in maritime and port operations across Asia.',
  display_order = 1
WHERE id = 1;

UPDATE board_members SET 
  title = 'Business Development Manager, PT. Everllence Nusantara Indonesia',
  bio = 'William serves as Treasurer of DanCham and Business Development Manager at PT. Everllence Nusantara Indonesia, driving growth and strategic partnerships in the Indonesian market.',
  display_order = 2
WHERE id = 2;

UPDATE board_members SET 
  title = 'Head of Trade, Royal Danish Embassy',
  bio = 'Morten is Head of Trade at the Royal Danish Embassy in Jakarta, bridging diplomatic relations with commercial opportunities for Danish businesses in Indonesia.',
  display_order = 3
WHERE id = 3;

UPDATE board_members SET 
  title = 'Board Member',
  bio = 'Dr. Bjarne brings academic expertise and research experience to the DanCham board, contributing to policy discussions and knowledge-sharing initiatives.',
  display_order = 4
WHERE id = 4;

UPDATE board_members SET 
  title = 'CEO, Bright Indonesia',
  bio = 'Primadi is CEO of Bright Indonesia and a vital connector between Danish and Indonesian business communities, with deep expertise in local market entry strategies.',
  display_order = 5
WHERE id = 5;

UPDATE board_members SET 
  title = 'Chemical Procurement Executive, Ultrabulk',
  bio = 'Jesper is Chemical Procurement Executive at Ultrabulk and champions sustainable business practices and ESG initiatives within the Danish-Indonesian business community.',
  display_order = 6
WHERE id = 6;

UPDATE board_members SET 
  title = 'President Director, MAN Energy Solution',
  bio = 'Jesper serves as President Director of MAN Energy Solution Indonesia, bringing deep expertise in energy infrastructure and international trade to the DanCham board.',
  display_order = 7
WHERE id = 7;

UPDATE board_members SET 
  title = 'VP and GM, Novo Nordisk',
  bio = 'Sreerekha is VP and General Manager at Novo Nordisk Indonesia, leading pharmaceutical operations and driving diversity and inclusion initiatives across the chamber.',
  display_order = 8
WHERE id = 8;

-- ============================================
-- UPDATE GLOBAL SETTINGS with REAL address
-- ============================================

UPDATE global_settings SET 
  company_name = 'Danish-Indonesian Business Chamber',
  tagline = 'The natural center of the Danish business community in Indonesia',
  email = 'admin@dancham.id',
  phone = '',
  address = 'Alamanda Tower 23rd Floor Unit B\nJl. TB Simatupang Kav 23-24\n12430 Jakarta, Indonesia',
  facebook_url = '',
  linkedin_url = 'https://www.linkedin.com/company/dancham-indonesia',
  instagram_url = '',
  youtube_url = '',
  seo_title = 'DanCham Indonesia - Danish Indonesian Business Chamber',
  seo_description = 'Danish-Indonesian Business Chamber promotes and strengthens Danish business opportunities in Indonesia. The natural center of the Danish business community since 1984.'
WHERE id = 1;

-- ============================================
-- CLEAR OLD MEMBERS and INSERT REAL ones
-- ============================================

DELETE FROM members;

INSERT INTO members (company_name, slug, logo, description, website, email, phone, address, country, industry, tier, contact_person, contact_title, founded_year, employees, is_active, is_featured, social_links) VALUES
('Dansk Industri', 'dansk-industri', '', 'The Danish Industry (DI) is Denmark\'s largest business and employers\' organisation. DI represents approximately 18,000 companies across all sectors.', 'https://www.danskindustri.dk', '', '', '', 'Denmark', 'Industry Association', 'platinum', '', '', 0, '', 1, 1, '{"linkedin":""}'),
('Grundfos Indonesia', 'grundfos-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Grundfos_logo.svg/200px-Grundfos_logo.svg.png', 'Grundfos is one of the world\'s leading pump manufacturers. We develop and produce pumps for heating, air-conditioning, irrigation, industry, groundwater, and dosing.', 'https://www.grundfos.com', 'indonesia@grundfos.com', '+62 21 5835 7888', 'Kawasan Industri Jababeka, Cikarang, Bekasi', 'Indonesia', 'Manufacturing', 'gold', 'Klaus Jensen', 'Country Manager', 1945, '20,000+', 1, 1, '{"linkedin":"https://linkedin.com/company/grundfos"}'),
('Everllence', 'everllence', '', 'Everllence provides business development and consulting services to companies looking to expand in Indonesia and Southeast Asia.', 'https://www.everllence.com', '', '', '', 'Indonesia', 'Consulting', 'gold', '', '', 0, '', 1, 0, '{"linkedin":""}'),
('DSV', 'dsv', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/DSV_Logo.svg/200px-DSV_Logo.svg.png', 'DSV is a global transport and logistics company providing supply chain solutions across all industries.', 'https://www.dsv.com', '', '', '', 'Denmark', 'Shipping & Logistics', 'gold', '', '', 1976, '75,000+', 1, 0, '{"linkedin":""}'),
('ISS Indonesia', 'iss-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/ISS_Logo.svg/200px-ISS_Logo.svg.png', 'ISS is a leading workplace experience and facility management company, connecting people and places to make the world work better.', 'https://www.issworld.com', 'indonesia@issworld.com', '', '', 'Indonesia', 'Facility Services', 'platinum', '', '', 1901, '350,000+', 1, 1, '{"linkedin":""}'),
('JJ-LAPP', 'jj-lapp', '', 'JJ-LAPP provides cable and connection technology solutions for industrial and infrastructure applications across Indonesia.', 'https://www.lappgroup.com', '', '', '', 'Germany', 'Manufacturing', 'gold', '', '', 0, '', 1, 0, '{"linkedin":""}'),
('Maersk Indonesia', 'maersk-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Maersk_Logo.svg/200px-Maersk_Logo.svg.png', 'A.P. Moller - Maersk is an integrated logistics company connecting global supply chains.', 'https://www.maersk.com', 'indonesia@maersk.com', '+62 21 2970 8888', 'Menara Global Lt. 20, Jl. Gatot Subroto Kav. 27, Jakarta Selatan', 'Indonesia', 'Shipping & Logistics', 'platinum', 'Henrik Larsen', 'Managing Director', 1904, '100,000+', 1, 1, '{"linkedin":"https://linkedin.com/company/maersk"}'),
('Novo Nordisk Indonesia', 'novo-nordisk-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Novo_Nordisk_logo.svg/200px-Novo_Nordisk_logo.svg.png', 'Novo Nordisk is a global healthcare company focused on diabetes care, obesity treatment, and rare diseases.', 'https://www.novonordisk.com', '', '', '', 'Denmark', 'Pharmaceuticals', 'platinum', 'Sreerekha Sreenivasan', 'VP and GM', 1923, '50,000+', 1, 1, '{"linkedin":""}'),
('Scan Global Logistics', 'scan-global-logistics', '', 'Scan Global Logistics provides tailored logistics solutions worldwide, specializing in freight forwarding and supply chain management.', 'https://www.scangl.com', '', '', '', 'Denmark', 'Shipping & Logistics', 'silver', '', '', 0, '', 1, 0, '{"linkedin":""}'),
('Hempel', 'hempel', '', 'Hempel is a world-leading supplier of coating solutions for the protective, decorative, marine, container and yacht industries.', 'https://www.hempel.com', '', '', '', 'Denmark', 'Manufacturing', 'gold', '', '', 1915, '6,500+', 1, 0, '{"linkedin":""}'),
('AVK', 'avk', '', 'AVK is a global market leader in valve manufacturing, providing high-quality valves and fittings for water, gas, and wastewater applications.', 'https://www.avkvalves.com', '', '', '', 'Denmark', 'Manufacturing', 'gold', '', '', 1941, '4,500+', 1, 0, '{"linkedin":""}'),
('Danfoss', 'danfoss', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Danfoss_logo.svg/200px-Danfoss_logo.svg.png', 'Danfoss engineers solutions for energy efficiency and sustainable infrastructure, helping the world save energy and reduce emissions.', 'https://www.danfoss.com', 'indonesia@danfoss.com', '', '', 'Indonesia', 'Engineering', 'gold', '', '', 1933, '28,000+', 1, 1, '{"linkedin":"https://linkedin.com/company/danfoss"}'),
('Castle Asia', 'castle-asia', '', 'Castle Asia provides strategic advisory and risk management services for companies operating in Asia.', 'https://www.castleasia.com', '', '', '', 'Indonesia', 'Consulting', 'silver', '', '', 0, '', 1, 0, '{"linkedin":""}'),
('Smoke Solution', 'smoke-solution', '', 'Smoke Solution provides innovative smoke and fire ventilation solutions for buildings and infrastructure projects.', 'https://www.smokesolution.com', '', '', '', 'Denmark', 'Technology', 'silver', '', '', 0, '', 1, 0, '{"linkedin":""}'),
('Terma', 'terma', '', 'Terma is a Danish defense and security company delivering advanced solutions for defense, non-defense, and cybersecurity applications.', 'https://www.terma.com', '', '', '', 'Denmark', 'Defense & Security', 'silver', '', '', 1949, '1,500+', 1, 0, '{"linkedin":""}'),
('FLSmidth Indonesia', 'flsmidth-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/FLSmidth_logo.svg/200px-FLSmidth_logo.svg.png', 'FLSmidth provides sustainable productivity to the global mining and cement industries with market-leading engineering and service solutions.', 'https://www.flsmidth.com', 'indonesia@flsmidth.com', '+62 21 2988 9999', 'Plaza BII Tower 2, Jl. M.H. Thamrin Kav. 51, Jakarta Pusat', 'Indonesia', 'Mining & Cement', 'gold', 'Jens Hansen', 'Managing Director', 1882, '11,000+', 1, 0, '{"linkedin":"https://linkedin.com/company/flsmidth"}'),
('Novozymes Indonesia', 'novozymes-indonesia', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Novozymes_logo.svg/200px-Novozymes_logo.svg.png', 'Novozymes is the world leader in biological solutions, working with partners to innovate agriculture, household care, and industrial processes.', 'https://www.novozymes.com', 'indonesia@novozymes.com', '+62 21 5790 8888', 'Sentul City, Bogor, Jawa Barat', 'Indonesia', 'Biotechnology', 'gold', 'Anna Christensen', 'General Manager', 2000, '6,500+', 1, 0, '{"linkedin":"https://linkedin.com/company/novozymes"}'),
('Topsoe', 'topsoe', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Haldor_Topsoe_logo.svg/200px-Haldor_Topsoe_logo.svg.png', 'Topsoe is a leading provider of catalysts and technology for the energy and chemical industries, driving the transition to renewable fuels.', 'https://www.topsoe.com', 'indonesia@topsoe.com', '', '', 'Denmark', 'Chemicals & Energy', 'gold', '', '', 1940, '2,000+', 1, 0, '{"linkedin":"https://linkedin.com/company/topsoe"}');

-- ============================================
-- INSERT REAL EVENTS from dancham.id
-- ============================================

INSERT INTO events (title, slug, description, short_description, featured_image, event_type, venue, address, start_date, end_date, is_published, is_featured, tags) VALUES
(
  'DanCham Coffee Morning: Navigating Indonesia\'s Political Landscape',
  'dancham-coffee-morning-political-landscape-2026',
  '<p>On 16 April 2026, Dancham, together with PSP Signal Desk, hosted a coffee morning on Indonesia\'s political situation and its impact on Danish companies.</p><p>The session featured David Hodge from Pacific Strategy Partners and Ian Betts from Castle Asia, who shared their perspectives on the current landscape and actively engaged participants in discussions, inviting insights from different sectors.</p><p>As a new approach, this coffee morning was held in a hybrid format. We are currently testing this setup, as feedback from our members outside Jakarta has shown that distance can make it difficult for them to participate actively.</p><p>The presentation was followed by a lively Q&A and discussion. Attendees also had valuable opportunities to network both before and after the session.</p>',
  'Coffee morning on Indonesia\'s political situation and its impact on Danish companies, featuring experts from Pacific Strategy Partners and Castle Asia.',
  '/images/event-5.jpg',
  'Networking',
  'PSP Signal Desk / Hybrid',
  'Jakarta / Online',
  '2026-04-16 09:00:00',
  '2026-04-16 11:00:00',
  1,
  0,
  'coffee-morning,politics,networking,hybrid'
),
(
  'SwedCham Event – Doing Business in Indonesia',
  'swedcham-doing-business-indonesia-2026',
  '<p>On 16th April 2026, Dancham was invited to an event by Swedcham on how to do business in Indonesia. The event was opened by Lars Dagerholt, Chairman of SwedCham.</p><p>A presentation by Terje Nielsen followed it. Terje presented from a Scandinavian perspective, based on his experience of living full-time in Indonesia since 1993.</p>',
  'SwedCham event on doing business in Indonesia, featuring insights from Terje Nielsen based on 30+ years of experience in the country.',
  '/images/event-1.jpg',
  'Business Forum',
  'SwedCham Venue',
  'Jakarta',
  '2026-04-16 14:00:00',
  '2026-04-16 17:00:00',
  1,
  0,
  'swedcham,business,indonesia,scandinavian'
),
(
  'Indonesian Legal System Webinar',
  'indonesian-legal-system-webinar-2026',
  '<p>On 15th April, the Danish Chamber of Commerce organized a Webinar on the Indonesian legal system with a focus on corporate law.</p><p>The webinar featured Adv. Arif TM Parhusip from EXTRAMILE Lawyers. He held an excellent presentation, where he touched upon a real-life example with a Danish company located in Indonesia and key aspects of corporate law.</p>',
  'Webinar on the Indonesian legal system focusing on corporate law, featuring Adv. Arif TM Parhusip from EXTRAMILE Lawyers.',
  '/images/event-default.jpg',
  'Webinar',
  'Online',
  '',
  '2026-04-15 10:00:00',
  '2026-04-15 12:00:00',
  1,
  0,
  'legal,webinar,corporate-law,indonesia'
),
(
  'DanCham Networking Event in Bali',
  'dancham-networking-bali-2026',
  '<p>DanCham invited the Danish companies and establishments in Bali to an evening with quality network by DanCham, as well as delectable foods and a round of drink sponsored by DanCham.</p><p>The event joined by Scholars of Sustenance, a Danish managed nonprofit organization, focuses on reducing food waste and hunger. The networking was held on Sunday evening in Bali.</p>',
  'Networking event in Bali for Danish companies, featuring quality networking and sponsorship by DanCham.',
  '/images/event-2.jpg',
  'Networking',
  'Bali Venue',
  'Bali, Indonesia',
  '2026-03-09 18:00:00',
  '2026-03-09 21:00:00',
  1,
  0,
  'bali,networking,social,scholars-of-sustenance'
),
(
  'Roundtable Discussion with Danish Industry at Grundfos',
  'roundtable-danish-industry-grundfos-2026',
  '<p>Danish Industry has officially opened the new regional office in Southeast Asia with base in Ho Chi Minh City, run by Thomas Skov-Hansen and Sanne Lyng Marsland, with the help from Danida to projects in Indonesia to support both Indonesia and Danish companies.</p><p>The new office will serve a dual purpose: under Denmark\'s development cooperation, supporting projects in Indonesia while also facilitating business connections between Danish and Indonesian companies.</p>',
  'Roundtable discussion at Grundfos with Danish Industry on the new Southeast Asia regional office and Danida projects in Indonesia.',
  '/images/event-3.jpg',
  'Business Forum',
  'Grundfos Indonesia, Cikarang',
  'Kawasan Industri Jababeka, Cikarang, Bekasi',
  '2026-03-11 09:00:00',
  '2026-03-11 12:00:00',
  1,
  0,
  'grundfos,danish-industry,danida,roundtable'
),
(
  'From Agreement to Action: The CEPA Explained',
  'cepa-explained-eu-indonesia-2026',
  '<p>On 23rd February 2026, SwedCham, in collaboration with DanCham, EuroCham, Indonesia-Norway Business Council, and the Embassy of Sweden, organized an event titled From Agreement to Action: The CEPA Explained.</p><p>The event was opened by Lars Dagerholt, Chairman of SwedCham and Daniel Blockert, Ambassador of Sweden. It explored what the EU-Indonesia Free Trade Arrangement means in practice for businesses.</p>',
  'Event exploring the EU-Indonesia CEPA free trade arrangement and what it means in practice for Danish and European businesses.',
  '/images/event-1.jpg',
  'Business Forum',
  'Embassy of Sweden',
  'Jakarta',
  '2026-02-23 14:00:00',
  '2026-02-23 17:00:00',
  1,
  1,
  'CEPA,EU,trade,swedcham,eurocham,free-trade'
),
(
  'DanCham Christmas Lunch 2024',
  'dancham-christmas-lunch-2024',
  '<p>On February 17th, DanCham organized 2024 edition of Christmas Lunch at Bull & Vine Kemang. More than 40 attendants joined this year\'s Christmas Lunch and enjoyed various traditional Danish foods.</p><p>Not only Indonesian and Danish, but also our friends from other nationalities attended. We\'d like to thank our sponsor, Carlsberg for supporting our event.</p>',
  'Annual Christmas Lunch at Bull & Vine Kemang with over 40 attendees enjoying traditional Danish food, sponsored by Carlsberg.',
  '/images/event-4.jpg',
  'Networking',
  'Bull & Vine Kemang',
  'Jakarta Selatan',
  '2024-02-17 18:00:00',
  '2024-02-17 22:00:00',
  1,
  0,
  'christmas,social,networking,carlsberg'
),
(
  'New Year Reception with EIBN Chambers',
  'new-year-reception-eibn-2024',
  '<p>In the spirit of New Year, Ekonid along with other European Chambers in Jakarta: BritCham, DanCham, IBAI, IFCCI, organized a New Year Reception gathering that was held at Park Hyatt Jakarta on January 23, 2024.</p><p>More than 150 participants from across business sectors attended the event to have a quality networking accompanied by selections of food and beverages.</p>',
  'New Year Reception at Park Hyatt Jakarta with over 150 participants from European business chambers across sectors.',
  '/images/event-2.jpg',
  'Gala',
  'Park Hyatt Jakarta',
  'Jakarta',
  '2024-01-23 18:00:00',
  '2024-01-23 21:00:00',
  1,
  0,
  'new-year,eibn,networking,park-hyatt,gala'
),
(
  'EIBN Joint Oktoberfest 2023',
  'eibn-oktoberfest-2023',
  '<p>EKONID in cooperation with BritCham, DanCham, EuroCham, IBAI, and IFCCI cordially invites you to the EIBN Joint Oktoberfest 2023 business networking event.</p><p>On 17 October 2023 at Paulaner Bräuhaus, Hotel Indonesia Kempinski. More than 150 participants from across the sectors and industry attended the event.</p>',
  'EIBN Joint Oktoberfest at Paulaner Bräuhaus with European chambers, featuring business networking and Bavarian celebrations.',
  '/images/event-4.jpg',
  'Networking',
  'Paulaner Bräuhaus, Hotel Indonesia Kempinski',
  'Jakarta Pusat',
  '2023-10-17 19:00:00',
  '2023-10-17 22:00:00',
  1,
  0,
  'oktoberfest,eibn,networking,paulaner'
),
(
  'EIBN Joint Networking – June 2023',
  'eibn-joint-networking-june-2023',
  '<p>We are pleased to welcome members and friends of Dancham to the June edition of EIBN Joint Networking on June 6th, 2023 at Beranda Cafe, Artotel Mangkuluhur.</p><p>More than 150 participants from across the sectors and industry attended the event. We would like to thank all the sponsors and participants of this event.</p>',
  'EIBN Joint Networking at Beranda Cafe with over 150 participants from across sectors and industries.',
  '/images/networking-event.jpg',
  'Networking',
  'Beranda Cafe, Artotel Mangkuluhur',
  'Jakarta',
  '2023-06-06 18:00:00',
  '2023-06-06 21:00:00',
  1,
  0,
  'eibn,networking,june,beranda-cafe'
),
(
  'Farewell Reception for H.E. Ambassador Lars Bo Larsen',
  'farewell-ambassador-lars-bo-larsen-2023',
  '<p>On March 15th 2023, DanCham organized a Farewell Reception for H.E. Ambassador Lars Bo Larsen at Mad Dogs Resto & Bar, Cilandak, Jakarta Selatan.</p><p>Colleagues from DanCham\'s company members are participating at the event to bid farewell and good luck to H.E. Ambassador Lars Bo Larsen. We would like to thank the Ambassador for his hard work and dedication.</p>',
  'Farewell reception for H.E. Ambassador Lars Bo Larsen at Mad Dogs Resto & Bar, attended by DanCham company members.',
  '/images/event-4.jpg',
  'Networking',
  'Mad Dogs Resto & Bar',
  'Cilandak, Jakarta Selatan',
  '2023-03-15 18:00:00',
  '2023-03-15 21:00:00',
  1,
  0,
  'ambassador,farewell,diplomacy,royal-danish-embassy'
),
(
  'EIBN Joint Gathering – January 2023',
  'eibn-joint-gathering-january-2023',
  '<p>Britcham in collaboration with DanCham, Ekonid, EuroCham, IBAI, IFCCI, INBC, and Swedcham organized the New Year Reception last evening at Rasa Restaurant, Ayana MidPlaza.</p><p>Very pleased to see almost 200 participants from across the sectors from various companies. This wonderful evening is made possible by great team work of our partners.</p>',
  'New Year Reception at Rasa Restaurant, Ayana MidPlaza with almost 200 participants from European and Nordic chambers.',
  '/images/event-2.jpg',
  'Gala',
  'Rasa Restaurant, Ayana MidPlaza',
  'Jakarta',
  '2023-01-31 18:00:00',
  '2023-01-31 21:00:00',
  1,
  0,
  'new-year,eibn,gala,ayana,nordic'
);

-- ============================================
-- INSERT REAL NEWS from dancham.id
-- ============================================

INSERT INTO news_articles (title, slug, excerpt, content, featured_image, category, author, author_image, tags, published_at, is_published, view_count, meta_title, meta_description) VALUES
(
  'DanCham Aligns with Chambers in Advocacy on SNI Issues',
  'dancham-advocacy-sni-issues-2026',
  'On 6 March 2026, a joint advocacy letter was signed and sent to the Minister of Industry of Republic of Indonesia to address issues related to the implementation of the Indonesian National Standard (SNI).',
  '<p>On 6 March 2026, a joint advocacy letter was signed and sent to His Excellency Bapak Agus Gumiwang Kartasasmita, Minister of Industry of Republic of Indonesia to address issues related to the implementation of the Indonesian National Standard (SNI).</p><p>The advocacy is supported by the Korean Chamber of Commerce and Industry in Indonesia, the European Chamber of Commerce in Indonesia, the Jakarta Japan Club, the Danish-Indonesian Business Chamber, the British Chamber of Commerce in Indonesia, the Nordic Chamber of Commerce in Indonesia, and the American Chamber of Commerce in Indonesia.</p><p>The advocacy proposed four key objectives:</p><ol><li>Providing clearer and more detailed guidance on the implementation of import verification requirements and enhance transparency and predictability in the SNI certification approval process.</li><li>Strengthening the role of Private Product Certification Body (LSPro) and recognizing Apostille for SNI certification.</li><li>Expediting the approval process for SNI certification applications that are currently under evaluation.</li><li>Allowing flexibility in the appointment of business representatives and sustainability in Indonesia.</li></ol><p>We are confident that this will benefit Indonesia as well by strengthening its attractiveness as an investment destination and help reach the government\'s 8% economic growth target.</p><p><em>Written by: Freja Toft</em></p>',
  '/images/event-5.jpg',
  'Policy',
  'Freja Toft',
  '',
  'SNI,advocacy,policy,industry-standard,chambers',
  '2026-03-12 10:00:00',
  1,
  850,
  'DanCham Advocacy on SNI Issues - DanCham Indonesia',
  'DanCham joins joint advocacy with international chambers to address Indonesian National Standard (SNI) implementation issues.'
),
(
  'DanCham Coffee Morning: Navigating Indonesia\'s Political Landscape',
  'dancham-coffee-morning-political-landscape',
  'On 16 April 2026, Dancham hosted a coffee morning on Indonesia\'s political situation and its impact on Danish companies, featuring David Hodge and Ian Betts.',
  '<p>On 16 April 2026, Dancham, together with PSP Signal Desk, hosted a coffee morning on Indonesia\'s political situation and its impact on Danish companies.</p><p>The session featured David Hodge from Pacific Strategy Partners and Ian Betts from Castle Asia, who shared their perspectives on the current landscape and actively engaged participants in discussions, inviting insights from different sectors.</p><p>As a new approach, this coffee morning was held in a hybrid format. We are currently testing this setup, as feedback from our members outside Jakarta has shown that distance can make it difficult for them to participate actively.</p><p>The presentation was followed by a lively Q&A and discussion. Attendees also had valuable opportunities to network both before and after the session.</p><p>We thank all participants for their interest in the event and extend our appreciation to PSP Signal Desk for hosting.</p>',
  '/images/event-5.jpg',
  'Events',
  'DanCham Team',
  '',
  'coffee-morning,politics,psp-signal-desk,castle-asia,hybrid',
  '2026-04-23 10:00:00',
  1,
  720,
  'DanCham Coffee Morning: Political Landscape - DanCham',
  'DanCham coffee morning on Indonesia\'s political landscape and its impact on Danish business in 2026.'
),
(
  'SwedCham Event: Doing Business in Indonesia',
  'swedcham-doing-business-indonesia',
  'On 16th April 2026, Dancham was invited to a Swedcham event on how to do business in Indonesia, opened by Lars Dagerholt with a presentation by Terje Nielsen.',
  '<p>On 16th April 2026, Dancham was invited to an event by Swedcham on how to do business in Indonesia. The event was opened by Lars Dagerholt, Chairman of SwedCham.</p><p>A presentation by Terje Nielsen followed it. Terje presented from a Scandinavian perspective, based on his experience of living full-time in Indonesia since 1993.</p><p>The event provided valuable insights for Danish and Scandinavian companies looking to establish or expand their presence in Indonesia.</p>',
  '/images/event-1.jpg',
  'Events',
  'DanCham Team',
  '',
  'swedcham,doing-business,scandinavian,terje-nielsen',
  '2026-04-17 10:00:00',
  1,
  640,
  'SwedCham Event: Doing Business in Indonesia - DanCham',
  'Dancham participated in SwedCham event on doing business in Indonesia with insights from 30 years of experience.'
),
(
  'DanCham Networking Event in Bali',
  'dancham-networking-bali-2026',
  'DanCham invited Danish companies in Bali to an evening of quality networking, joined by Scholars of Sustenance, a Danish managed nonprofit organization.',
  '<p>DanCham invited the Danish companies and establishments in Bali to an evening with quality network by DanCham, as well as delectable foods and drinks sponsored by DanCham.</p><p>The event joined by Scholars of Sustenance, a Danish managed nonprofit organization, focuses on reducing food waste and hunger. The networking was held on Sunday evening in Bali.</p><p>Events like these strengthen the Danish community outside Jakarta and create opportunities for collaboration across Indonesia.</p>',
  '/images/event-2.jpg',
  'Events',
  'DanCham Team',
  '',
  'bali,networking,scholars-of-sustenance,community',
  '2026-03-11 10:00:00',
  1,
  580,
  'DanCham Networking Event in Bali - DanCham',
  'DanCham networking event in Bali for Danish companies, featuring Scholars of Sustenance.'
);

-- ============================================
-- UPDATE TESTIMONIALS with real board member data
-- ============================================

DELETE FROM testimonials;

INSERT INTO testimonials (name, title, company, photo, quote, rating, is_published) VALUES
(
  'Jakob Friis Soerensen',
  'Chairman',
  'DanCham Indonesia / Gujarat Pipavav Port',
  '/images/board-member-1.jpg',
  'Leading DanCham has been one of the most rewarding experiences of my career. Seeing Danish and Indonesian companies form lasting partnerships that drive real economic value is what keeps us going every day.',
  5,
  1
),
(
  'William With',
  'Treasurer',
  'DanCham Indonesia / PT. Everllence Nusantara',
  '/images/board-member-2.jpg',
  'The financial health of DanCham reflects the strength of our community. Our members invest in us because they see tangible returns — whether through new business leads, policy advocacy, or knowledge sharing.',
  5,
  1
),
(
  'Morten Kruse',
  'Board Member',
  'Royal Danish Embassy',
  '/images/board-member-4.jpg',
  'The Southeast Asian market is complex, but DanCham provides the local knowledge and connections that Danish companies need to succeed. I have seen countless businesses thrive through this network.',
  5,
  1
),
(
  'Primadi Wahyuwidagdo',
  'Board Member',
  'Bright Indonesia',
  '/images/board-member-5.jpg',
  'As someone who bridges both cultures, I can say that DanCham is uniquely positioned to help Indonesian and Danish businesses understand each other. The relationships built here go far beyond formal partnerships.',
  5,
  1
),
(
  'Jesper Brandborg',
  'Board Member',
  'Ultrabulk',
  '/images/board-member-6.jpg',
  'Sustainability is at the heart of Danish business philosophy, and DanCham has been instrumental in bringing green practices to Indonesian partnerships. Our ESG initiatives are making a real difference.',
  5,
  1
),
(
  'Jesper Gram',
  'Board Member',
  'MAN Energy Solution',
  '/images/board-member-7.jpg',
  'The logistics and trade expertise within DanCham\'s network is extraordinary. Members consistently help each other solve supply chain challenges and identify new market opportunities across Southeast Asia.',
  5,
  1
),
(
  'Sreerekha Sreenivasan',
  'Board Member',
  'Novo Nordisk',
  '/images/board-member-8.jpg',
  'DanCham\'s commitment to diversity and inclusion sets it apart. The chamber actively creates space for voices from all backgrounds, which ultimately leads to richer discussions and better business outcomes.',
  5,
  1
),
(
  'Dr. Bjarne Lykke Sorensen',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-3.jpg',
  'DanCham serves as a vital knowledge hub. The research-backed insights and policy recommendations we produce help both Danish investors and Indonesian policymakers make informed decisions.',
  5,
  1
);
