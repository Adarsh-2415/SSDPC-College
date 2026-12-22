import mysql, { type Pool, type RowDataPacket } from 'mysql2/promise';
import { hashPassword } from './auth';

let pool: Pool | null = null;
let schemaInitialized = false;

function getMysqlUrl(): string | undefined {
	return import.meta.env.MYSQL_URL || process.env.MYSQL_URL;
}

export function isDatabaseConfigured(): boolean {
	return Boolean(getMysqlUrl());
}

export function getDbPool(): Pool {
	const uri = getMysqlUrl();
	if (!uri) {
		throw new Error('MYSQL_URL is not configured in environment variables.');
	}
	if (!pool) {
		pool = mysql.createPool({
			uri,
			waitForConnections: true,
			connectionLimit: 10,
			queueLimit: 0,
			enableKeepAlive: true
		});
	}
	return pool;
}

export async function ensureDatabaseSchema(): Promise<void> {
	if (schemaInitialized) return;
	const db = getDbPool();

	await db.execute(`
		CREATE TABLE IF NOT EXISTS admins (
			id INT AUTO_INCREMENT PRIMARY KEY,
			email VARCHAR(255) NOT NULL UNIQUE,
			password_hash VARCHAR(255) NOT NULL,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS notices (
			id INT AUTO_INCREMENT PRIMARY KEY,
			title VARCHAR(300) NOT NULL,
			category ENUM('spotlight', 'news') NOT NULL,
			department VARCHAR(120) NOT NULL,
			summary TEXT NULL,
			published_at DATE NOT NULL,
			attachment_url VARCHAR(500) NULL,
			external_url VARCHAR(500) NULL,
			is_new TINYINT(1) NOT NULL DEFAULT 1,
			is_pinned TINYINT(1) NOT NULL DEFAULT 0,
			is_published TINYINT(1) NOT NULL DEFAULT 1,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			INDEX idx_notices_pub_cat (is_published, category, is_pinned, published_at)
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS hero_slides (
			id INT AUTO_INCREMENT PRIMARY KEY,
			image_url VARCHAR(500) NOT NULL,
			title VARCHAR(200) NULL,
			subtitle VARCHAR(300) NULL,
			alt_text VARCHAR(255) NULL,
			sort_order INT NOT NULL DEFAULT 0,
			is_active TINYINT(1) NOT NULL DEFAULT 1,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			INDEX idx_hero_slides_order (is_active, sort_order, id)
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS page_contents (
			id INT AUTO_INCREMENT PRIMARY KEY,
			slug VARCHAR(120) NOT NULL UNIQUE,
			title VARCHAR(255) NOT NULL,
			eyebrow VARCHAR(120) NULL,
			subtitle VARCHAR(500) NULL,
			draft_html LONGTEXT NULL,
			content_html LONGTEXT NULL,
			status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
			updated_by VARCHAR(255) NULL,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
	`);

	// Safely add draft_html & status columns if page_contents was created earlier
	try {
		await db.execute('ALTER TABLE page_contents ADD COLUMN draft_html LONGTEXT NULL');
	} catch {}
	try {
		await db.execute("ALTER TABLE page_contents ADD COLUMN status ENUM('draft', 'published') NOT NULL DEFAULT 'draft'");
	} catch {}

	await db.execute(`
		CREATE TABLE IF NOT EXISTS uploaded_files (
			id INT AUTO_INCREMENT PRIMARY KEY,
			filename VARCHAR(255) NOT NULL,
			mime_type VARCHAR(120) NOT NULL,
			size_bytes INT NOT NULL,
			data LONGBLOB NOT NULL,
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
	`);

	// Bootstrap initial admin account only if `admins` table is empty
	const [rows] = await db.execute<RowDataPacket[]>('SELECT COUNT(*) AS cnt FROM admins');
	const count = Number(rows[0]?.cnt ?? 0);

	if (count === 0) {
		const email = (
			import.meta.env.ADMIN_BOOTSTRAP_EMAIL ||
			process.env.ADMIN_BOOTSTRAP_EMAIL ||
			''
		)
			.trim()
			.toLowerCase();
		const password =
			import.meta.env.ADMIN_BOOTSTRAP_PASSWORD || process.env.ADMIN_BOOTSTRAP_PASSWORD || '';

		if (email && password.length >= 8) {
			const passwordHash = hashPassword(password);
			await db.execute('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [
				email,
				passwordHash
			]);
		}
	}

	schemaInitialized = true;
}
