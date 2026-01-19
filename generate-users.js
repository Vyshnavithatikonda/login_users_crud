const fs = require('fs');

const TOTAL = 100000;
const users = [];

for (let i = 1; i <= TOTAL; i++) {
  users.push({
    id: i,
    name: `User ${i}`,
    type: 'External',
    description: `user${i}@company.com`,
    parentGroupId: i % 2 === 0 ? 'sub_ne_1' : 'sub_ne_2'
  });
}

fs.writeFileSync(
  'db.json',
  JSON.stringify({ users }, null, 2)
);

console.log('✅ db.json generated with', TOTAL, 'users');
