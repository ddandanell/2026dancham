CREATE TABLE `event_registrations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`event_id` int NOT NULL,
	`first_name` varchar(255) NOT NULL,
	`last_name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(100),
	`company` varchar(255),
	`job_title` varchar(255),
	`dietary_requirements` text,
	`status` enum('pending','confirmed','cancelled','attended') DEFAULT 'pending',
	`notes` text,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `event_registrations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(500) NOT NULL,
	`slug` varchar(500) NOT NULL,
	`description` text NOT NULL,
	`short_description` text,
	`featured_image` varchar(500),
	`event_type` varchar(100),
	`venue` varchar(500),
	`address` text,
	`start_date` datetime NOT NULL,
	`end_date` datetime,
	`registration_deadline` datetime,
	`max_attendees` int,
	`price` decimal(10,2) DEFAULT '0',
	`currency` varchar(10) DEFAULT 'IDR',
	`is_published` boolean DEFAULT false,
	`is_featured` boolean DEFAULT false,
	`agenda` text,
	`speakers` text,
	`tags` text,
	`created_at` timestamp DEFAULT (now()),
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `events_id` PRIMARY KEY(`id`),
	CONSTRAINT `events_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `global_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`company_name` varchar(255),
	`tagline` varchar(500),
	`email` varchar(255),
	`phone` varchar(100),
	`address` text,
	`facebook_url` varchar(500),
	`linkedin_url` varchar(500),
	`instagram_url` varchar(500),
	`youtube_url` varchar(500),
	`bank_name` varchar(255),
	`bank_account` varchar(255),
	`bank_swift` varchar(100),
	`seo_title` varchar(255),
	`seo_description` text,
	`seo_keywords` text,
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `global_settings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `media_library` (
	`id` int AUTO_INCREMENT NOT NULL,
	`filename` varchar(255) NOT NULL,
	`original_name` varchar(255),
	`mime_type` varchar(100),
	`size` int,
	`url` varchar(500) NOT NULL,
	`alt` varchar(255),
	`folder` varchar(100) DEFAULT 'general',
	`uploaded_by` int,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `media_library_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`company_name` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`logo` varchar(500),
	`description` text,
	`website` varchar(500),
	`email` varchar(255),
	`phone` varchar(100),
	`address` text,
	`country` varchar(100),
	`industry` varchar(100),
	`tier` enum('platinum','gold','silver','bronze','startup') DEFAULT 'bronze',
	`contact_person` varchar(255),
	`contact_title` varchar(255),
	`founded_year` int,
	`employees` varchar(100),
	`is_active` boolean DEFAULT true,
	`is_featured` boolean DEFAULT false,
	`social_links` text,
	`created_at` timestamp DEFAULT (now()),
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `members_id` PRIMARY KEY(`id`),
	CONSTRAINT `members_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `news_articles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(500) NOT NULL,
	`slug` varchar(500) NOT NULL,
	`excerpt` text,
	`content` text NOT NULL,
	`featured_image` varchar(500),
	`category` varchar(100),
	`author` varchar(255),
	`author_image` varchar(500),
	`tags` text,
	`published_at` datetime,
	`is_published` boolean DEFAULT false,
	`view_count` int DEFAULT 0,
	`meta_title` varchar(255),
	`meta_description` text,
	`created_at` timestamp DEFAULT (now()),
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `news_articles_id` PRIMARY KEY(`id`),
	CONSTRAINT `news_articles_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `page_content` (
	`id` int AUTO_INCREMENT NOT NULL,
	`page_key` varchar(100) NOT NULL,
	`title` varchar(500),
	`subtitle` varchar(500),
	`content` text,
	`meta_data` text,
	`images` text,
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `page_content_id` PRIMARY KEY(`id`),
	CONSTRAINT `page_content_page_key_unique` UNIQUE(`page_key`)
);
--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`title` varchar(255),
	`company` varchar(255),
	`photo` varchar(500),
	`quote` text NOT NULL,
	`rating` int DEFAULT 5,
	`is_published` boolean DEFAULT true,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(255) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`role` enum('admin','editor') NOT NULL DEFAULT 'editor',
	`avatar` varchar(500),
	`last_login` datetime,
	`created_at` timestamp DEFAULT (now()),
	`updated_at` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
