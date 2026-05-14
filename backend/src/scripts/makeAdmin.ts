import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

async function makeAdmin(email: string) {
  try {
    const db = await open({
      filename: './database.sqlite',
      driver: sqlite3.Database
    });

    // Update the user to be admin
    await db.run('UPDATE users SET isAdmin = true WHERE email = ?', [email]);
    
    // Verify the change
    const user = await db.get('SELECT id, email, isAdmin FROM users WHERE email = ?', [email]);
    
    if (user) {
      console.log('User updated successfully:', user);
    } else {
      console.log('No user found with that email');
    }

    await db.close();
  } catch (error) {
    console.error('Error:', error);
  }
}

// Get email from command line argument
const email = process.argv[2];
if (!email) {
  console.log('Please provide an email address');
  process.exit(1);
}

makeAdmin(email); 