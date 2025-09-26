const db = require('./db');
const { faker } = require('@faker-js/faker');

async function seed() {
  // Clear existing data
  await db('users').del();
  await db('revenue').del();
  await db('usage').del();
  await db('marketing').del();

  // Helper data
  const subscriptionTiers = ['Free', 'Pro', 'Enterprise'];
  const countries = ['US', 'UK', 'IN', 'DE', 'FR', 'CA', 'AU'];
  const campaigns = ['Spring Sale', 'Summer Launch', 'Black Friday', 'Referral Program'];
  const channels = ['Email', 'Social Media', 'Ads', 'Organic'];

  const users = [];
  for (let i = 0; i < 500; i++) {
    users.push({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      subscription_tier: faker.helpers.arrayElement(subscriptionTiers),
      signup_date: faker.date.between({ from: '2024-03-01', to: '2025-09-01' }),
      churned: faker.datatype.boolean({ probability: 0.2 }),
      country: faker.helpers.arrayElement(countries),
    });
  }

  const userIds = await db('users').insert(users).returning('id');
  const normalizedUserIds = userIds.map((u) => (u.id ? u.id : u)); // normalize SQLite vs Postgres return

  const revenue = [];
  normalizedUserIds.forEach((userId) => {
    const months = faker.number.int({ min: 3, max: 10 });
    for (let j = 0; j < months; j++) {
      revenue.push({
        user_id: userId,
        date: faker.date.between({ from: '2024-03-01', to: '2025-09-01' }),
        amount: Number(faker.finance.amount({ min: 10, max: 200, dec: 2 })),
        type: faker.helpers.arrayElement(['mrr', 'one-time', 'refund']),
      });
    }
  });
  await db.batchInsert('revenue', revenue, 100);

  const usage = [];
  normalizedUserIds.forEach((userId) => {
    for (let k = 0; k < 20; k++) {
      usage.push({
        user_id: userId,
        date: faker.date.between({ from: '2024-03-01', to: '2025-09-01' }),
        logins: faker.number.int({ min: 0, max: 20 }),
        feature_a: faker.number.int({ min: 0, max: 10 }),
        feature_b: faker.number.int({ min: 0, max: 10 }),
        support_tickets: faker.number.int({ min: 0, max: 5 }),
      });
    }
  });
  await db.batchInsert('usage', usage, 100);

  const marketing = [];
  for (let i = 0; i < 500; i++) {
    marketing.push({
      campaign: faker.helpers.arrayElement(campaigns),
      channel: faker.helpers.arrayElement(channels),
      date: faker.date.between({ from: '2024-03-01', to: '2025-09-01' }),
      leads: faker.number.int({ min: 10, max: 200 }),
      conversions: faker.number.int({ min: 1, max: 50 }),
    });
  }
  await db.batchInsert('marketing', marketing, 100);

  console.log('Database seeded with 500 users + related data!');
  process.exit();
}

seed();
