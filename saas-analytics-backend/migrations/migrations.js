const db = require('../db');

async function migrate() {
  await db.schema.dropTableIfExists('users');
  await db.schema.dropTableIfExists('revenue');
  await db.schema.dropTableIfExists('usage');
  await db.schema.dropTableIfExists('marketing');

  // Users Table
  await db.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('name');
    table.string('email');
    table.string('subscription_tier');
    table.date('signup_date');
    table.boolean('churned').defaultTo(false);
    table.string('country');
  });

  // Revenue Table
  await db.schema.createTable('revenue', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users');
    table.date('date');
    table.float('amount');
    table.string('type'); // "mrr", "one-time", "refund"
  });

  // Usage Table
  await db.schema.createTable('usage', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users');
    table.date('date');
    table.integer('logins');
    table.integer('feature_a');
    table.integer('feature_b');
    table.integer('support_tickets');
  });

  // Marketing Table
  await db.schema.createTable('marketing', (table) => {
    table.increments('id').primary();
    table.string('campaign');
    table.string('channel');
    table.date('date');
    table.integer('leads');
    table.integer('conversions');
  });

  console.log('Database migrated!');
  process.exit();
}

migrate();
