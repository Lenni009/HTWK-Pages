PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_api_tokens` (
	`token_hash` text PRIMARY KEY NOT NULL,
	`token_name` text NOT NULL,
	`user_id` text NOT NULL,
	`project_name` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`expires_at` integer,
	`last_used` integer,
	FOREIGN KEY (`user_id`,`project_name`) REFERENCES `projects`(`user_id`,`project_name`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_api_tokens`("token_hash", "token_name", "user_id", "project_name", "created_at", "expires_at", "last_used") SELECT "token_hash", "token_name", "user_id", "project_name", "created_at", "expires_at", "last_used" FROM `api_tokens`;--> statement-breakpoint
DROP TABLE `api_tokens`;--> statement-breakpoint
ALTER TABLE `__new_api_tokens` RENAME TO `api_tokens`;--> statement-breakpoint
PRAGMA foreign_keys=ON;