const fs = require('fs/promises');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'profiles.json');

async function readAll() {
  const raw = await fs.readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeAll(profiles) {
  await fs.writeFile(DATA_PATH, JSON.stringify(profiles, null, 2), 'utf8');
}

async function findAll() {
  return readAll();
}

async function findById(id) {
  const profiles = await readAll();
  return profiles.find((p) => String(p.id) === String(id)) || null;
}

async function create({ name, email, title, bio }) {
  const profiles = await readAll();
  const nextId =
    profiles.length > 0
      ? String(Math.max(...profiles.map((p) => Number(p.id) || 0)) + 1)
      : '1';

  const newProfile = {
    id: nextId,
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim(),
  };

  profiles.push(newProfile);
  await writeAll(profiles);
  return newProfile;
}

async function updateById(id, { name, email, title, bio }) {
  const profiles = await readAll();
  const index = profiles.findIndex((p) => String(p.id) === String(id));
  if (index === -1) return null;

  const updated = {
    id: profiles[index].id,
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim(),
  };

  profiles[index] = updated;
  await writeAll(profiles);
  return updated;
}

async function deleteById(id) {
  const profiles = await readAll();
  const index = profiles.findIndex((p) => String(p.id) === String(id));
  if (index === -1) return false;

  profiles.splice(index, 1);
  await writeAll(profiles);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
};