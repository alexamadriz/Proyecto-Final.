import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const targetPath = fileURLToPath(
  new URL('../node_modules/postman-collection/lib/superstring/dynamic-variables.js', import.meta.url),
);
const marker = 'Faker v10 compatibility shim';
const originalImport = "var faker = require('@faker-js/faker/locale/en'),";
const replacement = `var faker = (() => {
        // ${marker}: postman-collection 4.4 expects the pre-v10 Faker API.
        const module = require('@faker-js/faker/locale/en');
        const base = module.faker || module;
        const bindModule = (source, aliases = {}) => new Proxy(source, {
            get(target, key) {
                if (Object.hasOwn(aliases, key)) return aliases[key];
                const value = Reflect.get(target, key, target);
                return typeof value === 'function' ? value.bind(target) : value;
            }
        });

        return new Proxy(base, {
            get(target, key) {
                if (key === 'address') return bindModule(target.location);
                if (key === 'name') return bindModule(target.person, {
                    findName: target.person.fullName.bind(target.person),
                });
                if (key === 'datatype') return {
                    number: (options) => target.number.int(options),
                    uuid: () => target.string.uuid(),
                    boolean: () => target.helpers.arrayElement([true, false]),
                };
                if (key === 'random') return {
                    arrayElement: (...args) => target.helpers.arrayElement(...args),
                    word: (...args) => target.lorem.word(...args),
                    alphaNumeric: (...args) => target.string.alphanumeric(...args),
                };
                if (key === 'phone') return bindModule(target.phone, {
                    phoneNumberFormat: () => target.phone.number(),
                });

                const value = Reflect.get(target, key, target);
                return typeof value === 'function' ? value.bind(target) : value;
            }
        });
    })(),`;

let source = await readFile(targetPath, 'utf8');
if (source.includes(marker)) {
  process.exit(0);
}
if (!source.includes(originalImport)) {
  throw new Error(
    'Expected postman-collection 4.4 Faker import was not found; review the Newman dependency before changing this patch.',
  );
}

source = source.replace(originalImport, replacement);
await writeFile(targetPath, source);
console.log('Applied the Newman Faker compatibility shim.');
