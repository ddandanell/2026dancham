-- ============================================
-- DanCham Database Content Update
-- Add all photos, events, testimonials, news
-- ============================================

USE dancham;

-- ============================================
-- UPDATE BOARD MEMBERS with Photos & Bios
-- ============================================

UPDATE board_members SET 
  photo = '/images/board-member-1.jpg',
  title = 'Chairman, DanCham Indonesia',
  bio = 'Experienced business leader with deep expertise in Danish-Indonesian trade relations. Jakob has been instrumental in shaping DanCham\'s strategic direction and expanding its membership base across both nations.',
  linkedin_url = 'https://linkedin.com/in/jakob-friis-soerensen',
  display_order = 1
WHERE id = 1;

UPDATE board_members SET 
  photo = '/images/board-member-2.jpg',
  title = 'Treasurer, DanCham Indonesia',
  bio = 'William brings strong financial acumen and governance experience to the board. He oversees DanCham\'s financial operations ensuring transparency and sustainable growth for the chamber.',
  linkedin_url = 'https://linkedin.com/in/william-with',
  display_order = 2
WHERE id = 2;

UPDATE board_members SET 
  photo = '/images/board-member-4.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'Morten is a seasoned executive with extensive experience in Southeast Asian markets. His insights into regional business dynamics help guide DanCham\'s advocacy and partnership initiatives.',
  linkedin_url = 'https://linkedin.com/in/morten-kruse',
  display_order = 3
WHERE id = 3;

UPDATE board_members SET 
  photo = '/images/board-member-3.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'Dr. Bjarne brings academic rigor and research expertise to the board. His background in international business development supports DanCham\'s knowledge-sharing mission and policy recommendations.',
  linkedin_url = 'https://linkedin.com/in/bjarne-lykke-sorensen',
  display_order = 4
WHERE id = 4;

UPDATE board_members SET 
  photo = '/images/board-member-5.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'Primadi is a key connector between Danish and Indonesian business communities. His deep understanding of local markets and regulatory frameworks makes him invaluable for member companies entering Indonesia.',
  linkedin_url = 'https://linkedin.com/in/primadi-wahyuwidagdo',
  display_order = 5
WHERE id = 5;

UPDATE board_members SET 
  photo = '/images/board-member-6.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'Jesper has built a strong reputation in sustainable business practices across Asia. He champions DanCham\'s ESG initiatives and green partnership programs between Denmark and Indonesia.',
  linkedin_url = 'https://linkedin.com/in/jesper-brandborg',
  display_order = 6
WHERE id = 6;

UPDATE board_members SET 
  photo = '/images/board-member-7.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'With a background in international trade and logistics, Jesper helps members navigate complex supply chain challenges. He is passionate about creating tangible business outcomes through networking.',
  linkedin_url = 'https://linkedin.com/in/jesper-gram',
  display_order = 7
WHERE id = 7;

UPDATE board_members SET 
  photo = '/images/board-member-8.jpg',
  title = 'Board Member, DanCham Indonesia',
  bio = 'Sreerekha brings diverse perspectives and strong organizational skills to the board. She leads DanCham\'s diversity and inclusion initiatives while driving member engagement programs.',
  linkedin_url = 'https://linkedin.com/in/sreerekha-sreenivasan',
  display_order = 8
WHERE id = 8;

-- ============================================
-- INSERT ADDITIONAL EVENTS with Real Photos
-- ============================================

INSERT INTO events (title, slug, description, short_description, featured_image, event_type, venue, address, start_date, end_date, registration_deadline, max_attendees, price, currency, is_published, is_featured, agenda, speakers, tags)
VALUES 
(
  'EuroCham Nordic Business Panel 2025',
  'eurocham-nordic-business-panel-2025',
  '<p>DanCham co-hosted the EuroCham Nordic Business Panel alongside the Ministry of Trade of Indonesia, the Embassy of Sweden, and Ericsson. The panel brought together Nordic business leaders and Indonesian government officials to discuss trade facilitation, digital infrastructure, and sustainable investment.</p><p>Key topics included the EU-Indonesia CEPA negotiations, green energy partnerships, and opportunities for Danish companies in Indonesia\'s digital transformation.</p>',
  'Nordic business leaders and Indonesian officials discuss trade, digital infrastructure, and green energy partnerships.',
  '/images/event-1.jpg',
  'Business Forum',
  'The Ritz-Carlton Jakarta',
  'Jl. DR. Ide Anak Agung Gde Agung Kav. E.1.1 No. 1, Jakarta Selatan',
  '2025-09-12 09:00:00',
  '2025-09-12 15:00:00',
  '2025-09-10',
  200,
  0.00,
  'IDR',
  1,
  1,
  '[{"time":"09:00","title":"Opening Remarks"},{"time":"09:30","title":"Keynote: EU-Indonesia Trade Relations"},{"time":"11:00","title":"Panel: Digital Infrastructure Investment"},{"time":"13:30","title":"Networking Lunch"},{"time":"14:30","title":"Closing & Partnership Announcements"}]',
  '[{"name":"Jakob Friis Soerensen","title":"Chairman, DanCham Indonesia"},{"name":"H.E. Ambassador Marina Berg","title":"Embassy of Sweden, Jakarta"},{"name":"Mark Lempp","title":"Business Editor, Jakarta Post"}]',
  'eurocham,nordic,panel,trade,digital'
),
(
  'DanCham Annual Summer Dinner 2025',
  'dancham-summer-dinner-2025',
  '<p>An elegant evening celebrating the Danish-Indonesian business community at one of Bali\'s finest resorts. Members and guests enjoyed a curated dinner featuring Nordic and Indonesian cuisine, live entertainment, and an awards ceremony recognizing outstanding business achievements.</p><p>The event strengthened bonds between members and provided a relaxed setting for high-level networking among executives from both countries.</p>',
  'An elegant evening of dining, awards, and networking celebrating Danish-Indonesian business excellence in Bali.',
  '/images/event-2.jpg',
  'Gala',
  'The Apurva Kempinski Bali',
  'Jl. Raya Nusa Dua Selatan, Benoa, Bali',
  '2025-07-18 18:00:00',
  '2025-07-18 23:00:00',
  '2025-07-15',
  120,
  1500000.00,
  'IDR',
  1,
  1,
  '[{"time":"18:00","title":"Welcome Cocktails & Canapés"},{"time":"19:00","title":"Gala Dinner"},{"time":"20:30","title":"Business Excellence Awards"},{"time":"21:30","title":"Entertainment & Dancing"}]',
  '[{"name":"Jakob Friis Soerensen","title":"Chairman, DanCham Indonesia"},{"name":"William With","title":"Treasurer, DanCham Indonesia"}]',
  'gala,dinner,awards,networking,bali'
),
(
  'Grundfos Facility Visit & Knowledge Exchange',
  'grundfos-facility-visit-2025',
  '<p>Members were invited to an exclusive tour of Grundfos Indonesia\'s state-of-the-art facility in Cikarang. The visit showcased Danish pump technology, sustainable water management solutions, and manufacturing excellence.</p><p>The knowledge exchange session covered topics including industrial water efficiency, smart pumping systems, and opportunities for Danish-Indonesian collaboration in clean water infrastructure.</p>',
  'Exclusive tour of Grundfos Indonesia\'s facility showcasing Danish pump technology and sustainable water solutions.',
  '/images/event-3.jpg',
  'Field Trip',
  'Grundfos Indonesia, Cikarang',
  'Kawasan Industri Jababeka, Cikarang, Bekasi',
  '2025-06-05 09:00:00',
  '2025-06-05 14:00:00',
  '2025-06-01',
  50,
  0.00,
  'IDR',
  1,
  0,
  '[{"time":"09:00","title":"Welcome & Introduction"},{"time":"09:30","title":"Facility Tour"},{"time":"11:00","title":"Technology Demonstration"},{"time":"12:00","title":"Lunch & Networking"},{"time":"13:00","title":"Knowledge Exchange Session"}]',
  '[{"name":"Klaus Jensen","title":"Country Manager, Grundfos Indonesia"}]',
  'grundfos,manufacturing,water,field-trip,sustainability'
),
(
  'DanCham Networking Pub Night',
  'dancham-networking-pub-night-2025',
  '<p>A relaxed evening of networking at one of Jakarta\'s popular venues. Members gathered for drinks, casual conversation, and business introductions in an informal atmosphere.</p><p>The pub night format encourages open dialogue and relationship-building across industries, from shipping and energy to technology and consumer goods.</p>',
  'A relaxed evening of drinks and casual networking for DanCham members across all industries.',
  '/images/event-4.jpg',
  'Networking',
  'The Duck King, SCBD',
  'Pacific Place, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan',
  '2025-05-22 18:00:00',
  '2025-05-22 21:00:00',
  '2025-05-20',
  80,
  0.00,
  'IDR',
  1,
  0,
  '[{"time":"18:00","title":"Check-in & Welcome Drinks"},{"time":"18:30","title":"Informal Networking"},{"time":"20:00","title":"Member Introductions & Spotlight"}]',
  '[{"name":"Morten Kruse","title":"Board Member, DanCham Indonesia"}]',
  'networking,social,pub-night,casual'
),
(
  'DanCham-IndoCham Bilateral Business Dialogue',
  'dancham-indocham-dialogue-2025',
  '<p>A high-level business dialogue between DanCham and the Indonesian Chamber of Commerce (IndoCham), focusing on regulatory reforms, investment incentives, and bilateral trade expansion.</p><p>The dialogue featured presentations from government representatives and Q&A sessions addressing key concerns of Danish investors in Indonesia.</p>',
  'High-level dialogue between DanCham and IndoCham on regulatory reforms and bilateral trade expansion.',
  '/images/event-5.jpg',
  'Business Forum',
  'The Hermitage Jakarta',
  'Jl. Cilacap No. 1, Menteng, Jakarta Pusat',
  '2025-04-15 09:00:00',
  '2025-04-15 12:00:00',
  '2025-04-10',
  100,
  0.00,
  'IDR',
  1,
  0,
  '[{"time":"09:00","title":"Opening Remarks"},{"time":"09:30","title":"Regulatory Update Presentation"},{"time":"10:30","title":"Q&A with Government Representatives"},{"time":"11:30","title":"Networking Coffee"}]',
  '[{"name":"Primadi Wahyuwidagdo","title":"Board Member, DanCham Indonesia"},{"name":"Dr. Bjarne Lykke Sorensen","title":"Board Member, DanCham Indonesia"}]',
  'dialogue,regulatory,investment,bilateral,government'
),
(
  'Cross-Cultural Business Workshop',
  'cross-cultural-business-workshop-2025',
  '<p>An interactive workshop exploring the nuances of doing business across Danish and Indonesian cultures. The session covered communication styles, negotiation tactics, relationship-building, and leadership approaches in multicultural environments.</p><p>Participants gained practical insights to improve collaboration and avoid common cultural pitfalls in bilateral business relationships.</p>',
  'Interactive workshop on Danish-Indonesian business culture, communication, and collaboration strategies.',
  '/images/event-6.jpg',
  'Workshop',
  'DanCham Office, Jakarta',
  'Alamanda Tower, Jl. TB Simatupang Kav. 23-24, Jakarta Selatan',
  '2025-03-20 13:00:00',
  '2025-03-20 17:00:00',
  '2025-03-15',
  40,
  500000.00,
  'IDR',
  1,
  0,
  '[{"time":"13:00","title":"Introduction & Ice Breaker"},{"time":"13:30","title":"Cultural Dimensions Presentation"},{"time":"14:30","title":"Case Study: Danish-Indonesian Joint Ventures"},{"time":"15:30","title":"Role-Play Exercise"},{"time":"16:30","title":"Wrap-up & Takeaways"}]',
  '[{"name":"Sreerekha Sreenivasan","title":"Board Member, DanCham Indonesia"}]',
  'workshop,culture,communication,leadership,joint-venture'
),
(
  'ISS Indonesia Sustainability Talks 2024',
  'iss-sustainability-talks-2024',
  '<p>DanCham partnered with ISS Indonesia for the 2nd Sustainability Talks, focusing on reinvigorating facility management with sustainability and outcome-focused strategies. The event brought together facility managers, sustainability officers, and business leaders.</p><p>Panel discussions covered green building certifications, energy-efficient operations, and the business case for sustainable facility management in Indonesia\'s growing commercial real estate sector.</p>',
  'Panel discussions on sustainable facility management strategies in partnership with ISS Indonesia.',
  '/images/event-7.jpg',
  'Business Forum',
  'InterContinental Jakarta, Pondok Indah',
  'Jl. Metro Pondok Indah, Jakarta Selatan',
  '2024-09-05 09:00:00',
  '2024-09-05 15:00:00',
  '2024-09-01',
  150,
  0.00,
  'IDR',
  1,
  0,
  '[{"time":"09:00","title":"Opening & Keynote"},{"time":"10:00","title":"Panel: Green Building Certifications"},{"time":"11:30","title":"Case Study: ISS Sustainability Journey"},{"time":"13:00","title":"Networking Lunch"},{"time":"14:00","title":"Workshop: Outcome-Focused FM Strategy"}]',
  '[{"name":"Jesper Brandborg","title":"Board Member, DanCham Indonesia"},{"name":"Jesper Gram","title":"Board Member, DanCham Indonesia"}]',
  'iss,sustainability,facility-management,green-building,partnership'
);

-- ============================================
-- INSERT ADDITIONAL TESTIMONIALS
-- ============================================

INSERT INTO testimonials (name, title, company, photo, quote, rating, is_published)
VALUES 
(
  'Jakob Friis Soerensen',
  'Chairman',
  'DanCham Indonesia',
  '/images/board-member-1.jpg',
  'Leading DanCham has been one of the most rewarding experiences of my career. Seeing Danish and Indonesian companies form lasting partnerships that drive real economic value is what keeps us going every day.',
  5,
  1
),
(
  'William With',
  'Treasurer',
  'DanCham Indonesia',
  '/images/board-member-2.jpg',
  'The financial health of DanCham reflects the strength of our community. Our members invest in us because they see tangible returns — whether through new business leads, policy advocacy, or knowledge sharing.',
  5,
  1
),
(
  'Primadi Wahyuwidagdo',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-5.jpg',
  'As someone who bridges both cultures, I can say that DanCham is uniquely positioned to help Indonesian and Danish businesses understand each other. The relationships built here go far beyond formal partnerships.',
  5,
  1
),
(
  'Sreerekha Sreenivasan',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-8.jpg',
  'DanCham\'s commitment to diversity and inclusion sets it apart. The chamber actively creates space for voices from all backgrounds, which ultimately leads to richer discussions and better business outcomes.',
  5,
  1
),
(
  'Jesper Brandborg',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-6.jpg',
  'Sustainability is at the heart of Danish business philosophy, and DanCham has been instrumental in bringing green practices to Indonesian partnerships. Our ESG initiatives are making a real difference.',
  5,
  1
),
(
  'Jesper Gram',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-7.jpg',
  'The logistics and trade expertise within DanCham\'s network is extraordinary. Members consistently help each other solve supply chain challenges and identify new market opportunities across Southeast Asia.',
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
),
(
  'Morten Kruse',
  'Board Member',
  'DanCham Indonesia',
  '/images/board-member-4.jpg',
  'The Southeast Asian market is complex, but DanCham provides the local knowledge and connections that Danish companies need to succeed. I have seen countless businesses thrive through this network.',
  5,
  1
);

-- ============================================
-- INSERT ADDITIONAL NEWS ARTICLES
-- ============================================

INSERT INTO news_articles (title, slug, excerpt, content, featured_image, category, author, author_image, tags, published_at, is_published, view_count, meta_title, meta_description)
VALUES 
(
  'EuroCham Nordic Panel: Strengthening EU-Indonesia Trade Ties',
  'eurocham-nordic-panel-trade-ties',
  'DanCham co-hosted the EuroCham Nordic Business Panel with the Ministry of Trade, bringing together Nordic leaders and Indonesian officials to advance bilateral trade discussions.',
  '<p>The EuroCham Nordic Business Panel, co-hosted by DanCham alongside the Ministry of Trade of the Republic of Indonesia, the Embassy of Sweden, and Ericsson, marked a significant milestone in EU-Indonesia trade relations.</p><p>The panel featured high-level discussions on the EU-Indonesia Comprehensive Economic Partnership Agreement (CEPA), digital infrastructure investment, and green energy collaboration. Danish companies were well-represented, with delegates from Grundfos, Maersk, and Vestas participating actively.</p><p>"Events like this demonstrate the strong commitment from both sides to deepen economic cooperation," said DanCham Chairman Jakob Friis Soerensen. "Danish companies bring world-class technology and sustainable solutions that align perfectly with Indonesia\'s development priorities."</p><p>Key outcomes included renewed commitments from the Indonesian government to streamline licensing procedures for Nordic investors and a pledge to establish a dedicated Nordic business desk within the Ministry of Trade.</p>',
  '/images/event-1.jpg',
  'Events',
  'Sarah Wijaya',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
  'eurocham,nordic,trade,CEPA,government',
  '2025-09-15 10:00:00',
  1,
  1100,
  'EuroCham Nordic Panel Strengthens EU-Indonesia Trade - DanCham',
  'DanCham co-hosted the EuroCham Nordic Business Panel, advancing EU-Indonesia trade relations and highlighting Danish business opportunities.'
),
(
  'DanCham Summer Dinner Celebrates Business Excellence in Bali',
  'dancham-summer-dinner-bali-2025',
  'The annual DanCham Summer Dinner brought together 120 members and guests in Bali for an evening of awards, fine dining, and high-level networking.',
  '<p>The Danish-Indonesian Business Chamber held its annual Summer Dinner at The Apurva Kempinski Bali, bringing together 120 members, dignitaries, and business leaders for an unforgettable evening.</p><p>The event featured the presentation of the DanCham Business Excellence Awards, recognizing outstanding contributions by member companies in the categories of Sustainability, Innovation, and Partnership of the Year.</p><p>Vestas Wind Systems took home the Sustainability Award for its 500MW offshore wind project, while Blue Ocean Tech received the Innovation Award for its AI-driven supply chain platform. The Partnership of the Year Award went to Maersk Indonesia for its collaboration with local port authorities.</p><p>"These awards celebrate not just business success, but the spirit of collaboration that defines our chamber," said Treasurer William With during his remarks.</p>',
  '/images/event-2.jpg',
  'Chamber News',
  'Anders Nielsen',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  'summer-dinner,bali,awards,excellence,networking',
  '2025-07-22 09:00:00',
  1,
  980,
  'DanCham Summer Dinner Celebrates Excellence in Bali - DanCham',
  'DanCham\'s annual Summer Dinner in Bali recognized outstanding member companies with Business Excellence Awards.'
),
(
  'Danish Water Technology Showcased at Grundfos Facility Tour',
  'grundfos-facility-tour-water-technology',
  'DanCham members visited Grundfos Indonesia\'s Cikarang facility for an exclusive tour of Danish pump technology and sustainable water management solutions.',
  '<p>A select group of DanCham members were invited to an exclusive tour of Grundfos Indonesia\'s state-of-the-art manufacturing facility in Cikarang, West Java. The visit offered a behind-the-scenes look at Danish water technology and sustainable pumping solutions.</p><p>Participants witnessed live demonstrations of Grundfos\'s intelligent pumping systems, which use IoT sensors and AI to optimize water distribution and reduce energy consumption by up to 30%.</p><p>"Water security is one of Indonesia\'s most pressing challenges, and Danish technology offers proven solutions," said Klaus Jensen, Country Manager of Grundfos Indonesia. "We are proud to showcase how our innovations can support Indonesia\'s clean water goals."</p><p>The event concluded with a knowledge exchange session where members discussed potential partnerships in water infrastructure projects across Indonesia\'s growing cities.</p>',
  '/images/event-3.jpg',
  'Sustainability',
  'Maya Sari',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  'grundfos,water-technology,sustainability,manufacturing,clean-water',
  '2025-06-12 08:00:00',
  1,
  750,
  'Danish Water Technology at Grundfos Facility Tour - DanCham',
  'Exclusive tour of Grundfos Indonesia\'s facility showcasing Danish water technology and sustainable pumping solutions.'
),
(
  'ISS Indonesia and DanCham Host 2nd Sustainability Talks',
  'iss-dancham-sustainability-talks-2024',
  'The 2nd Sustainability Talks focused on reinvigorating facility management with sustainability strategies, drawing 150 business leaders and facility managers.',
  '<p>DanCham partnered with ISS Indonesia for the second edition of the Sustainability Talks, held at the InterContinental Jakarta Pondok Indah. The event brought together 150 facility managers, sustainability officers, and business leaders to discuss the future of green facility management.</p><p>The panel explored topics including green building certifications, energy-efficient operations, waste reduction strategies, and the business case for sustainable facility management in Indonesia\'s booming commercial real estate sector.</p><p>"Sustainability is no longer a nice-to-have — it is a business imperative," said a panelist from ISS Indonesia. "Companies that invest in green facilities see lower operating costs, higher employee satisfaction, and stronger brand reputation."</p><p>DanCham Board Members Jesper Brandborg and Jesper Gram moderated the discussions, emphasizing the role of Danish expertise in supporting Indonesia\'s sustainability transition.</p>',
  '/images/event-7.jpg',
  'Sustainability',
  'Sarah Wijaya',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
  'iss,sustainability,facility-management,green-building,partnership',
  '2024-09-10 11:00:00',
  1,
  620,
  'ISS Indonesia & DanCham Sustainability Talks 2024 - DanCham',
  'DanCham and ISS Indonesia hosted the 2nd Sustainability Talks on green facility management strategies.'
);
