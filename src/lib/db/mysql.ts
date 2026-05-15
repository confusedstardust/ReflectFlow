import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",
  port: parseInt(process.env.MYSQL_PORT || "3306"),
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "reflectflow",
  waitForConnections: true,
  connectionLimit: 5,
});

export async function query<T = any>(
  sql: string,
  params?: any[]
): Promise<[T[], mysql.FieldPacket[]]> {
  return pool.query(sql, params) as Promise<[T[], mysql.FieldPacket[]]>;
}

export async function queryOne<T = any>(
  sql: string,
  params?: any[]
): Promise<T | null> {
  const [rows] = await pool.query(sql, params) as any;
  return rows[0] ?? null;
}

export default pool;
