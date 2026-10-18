PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_projects` (
	`project_name` text NOT NULL,
	`user_id` text NOT NULL,
	`size` integer DEFAULT 0 NOT NULL,
	PRIMARY KEY(`project_name`, `user_id`),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_projects`("project_name", "user_id", "size") SELECT "project_name", "user_id", "size" FROM `projects`;--> statement-breakpoint
DROP TABLE `projects`;--> statement-breakpoint
ALTER TABLE `__new_projects` RENAME TO `projects`;--> statement-breakpoint
PRAGMA foreign_keys=ON;