import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcrypt';

async function createAdmin() {
  try {
    const db = await open({
      filename: './database.sqlite',
      driver: sqlite3.Database
    });

    // Create admin credentials
    const email = 'admin@admin.com';
    const password = 'admin123';
    const fullName = 'Admin';

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Check if admin already exists
    const existingAdmin = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existingAdmin) {
      console.log('Admin user already exists');
      return;
    }

    // Insert admin user
    await db.run(
      'INSERT INTO users (fullName, email, password, isAdmin) VALUES (?, ?, ?, ?)',
      [fullName, email, hashedPassword, true]
    );
    
    console.log('Admin user created successfully');
    console.log('Email:', email);
    console.log('Password:', password);

    await db.close();
  } catch (error) {
    console.error('Error:', error);
  }
}

createAdmin(); 