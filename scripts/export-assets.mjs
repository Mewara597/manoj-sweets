// Exports the images used by the site from the Figma archive
// (../design-reference/images, files named by content hash) into
// public/images as resized, web-friendly files.
// Usage: npm run assets
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(root, '../../design-reference/images');
const OUT = path.resolve(root, '../public/images');

// [hash prefix (full hash), output path, max width, format]
const A = [
  // Brand
  ['6f42076163f1def0c30f56c5209db7fc07574c7e', 'brand/logo.png', 480, 'png'],
  ['e4392e838e5dd9c7fc8c54683097a5224b6d5a9d', 'brand/mark-maroon.webp', 800, 'webp'],
  ['e4392e838e5dd9c7fc8c54683097a5224b6d5a9d', 'brand/mark-maroon-sm.png', 64, 'png'],
  ['e09054e3afd88702b8c7bac259874dec853ba76b', 'brand/mark-white.png', 200, 'png'],
  ['b83f2120a70542bbb787c2b636cea3689d6fe510', 'brand/mark-alt.png', 200, 'png'],
  ['171fb8bc6c7b2a7a906ab63e9d11154091373b7c', 'brand/logo-footer.png', 360, 'png'],
  ['7e89433d2f2dd99f5060cf75ad34fb888cde7feb', 'brand/pattern-footer.webp', 1240, 'webp'],
  ['e816b4b17fd5bae4a73626f4069c78dc58988717', 'brand/brand-manoj.png', 300, 'png'],
  ['f5b1b2edb8b75e1b38176f827b1eb2fd1ec5c4bb', 'brand/brand-mbakes.png', 460, 'png'],
  ['f734b50a55a643bcff958107bd6374b0ba0b987d', 'brand/brand-third.png', 620, 'png'],

  // Hero
  ['16282be19cf9d58257009bb4f0373c62f30d934f', 'hero/hero-desktop.webp', 1920, 'webp'],
  ['6ac628c7f28f8a5082ad60cd21535eb8b73aa794', 'hero/hero-mobile.webp', 880, 'webp'],

  // Categories
  ['1e41cac852a691bf10c1f7d09612d8d4d0fcea4e', 'categories/dryfruit-sweets.webp', 800, 'webp'],
  ['786a0f10e1c0a98fc35f3d531a61a082bf4f69fc', 'categories/indian-sweets.webp', 800, 'webp'],
  ['0f079bcb45b347b057a4810a7717f8b367698be0', 'categories/diabetic-friendly.webp', 800, 'webp'],
  ['749c9176412ee62e3e79d57528d6e4224503e902', 'categories/namkeen.webp', 800, 'webp'],
  ['0fd2352bdc4602330117a501e3deb4117ac4ed49', 'categories/bakery.webp', 800, 'webp'],
  ['877e53b7ff05b1cc36a74704adc231d08e439f9b', 'categories/snacks.webp', 800, 'webp'],

  // About / story
  ['a372f7745266260decf638397d4f2a331472e9cb', 'about/anjeer-gulab.webp', 1000, 'webp'],
  ['a156fbc8f6589bafa61ba736f2978f0eaa4c0106', 'about/kitchen.webp', 1600, 'webp'],
  ['cc374b550863f2293bd6367233a582e00332158f', 'about/quality.webp', 1920, 'webp'],
  ['f7259163b78b64b18b63a8b8f5732ce02fd87d90', 'decor/vanilla-1.webp', 400, 'webp'],
  ['77f55dc104f4f5ea7bd8674c97ea845c35c3e25d', 'decor/vanilla-2.webp', 400, 'webp'],
  ['4f5c65494f392f98eac026afc01a160d88e83089', 'decor/pista.webp', 240, 'webp'],
  ['e2bb7b2870c3d6f5729038eaeb0142503b92d2e3', 'decor/pista-paan.webp', 640, 'webp'],
  ['cf6246d9dee1a11c66d5b395942a81f2f04f31d1', 'decor/chana-laddu.webp', 700, 'webp'],
  ['72576e812008f92b389fbe71074e8a7620e24eda', 'decor/rose-petals.webp', 700, 'webp'],

  // Why us
  ['0b42b6b7723c1247c70555c587d46917c4552762', 'why/why-bg.webp', 1920, 'webp'],
  ['48946f488fc09009f1b13cfd2be22a0883b0f662', 'why/why-bg-mobile.webp', 880, 'webp'],
  ['23093bb63615b685ea81e3acfdab34945afbc8cf', 'why/why-platter.webp', 800, 'webp', { left: 244, top: 199, width: 786, height: 783 }],
  ['d479f4b0dcf7ffcc16e66d287b5e6c61e8bde9d5', 'icons/handcrafted.png', 170, 'png'],
  ['8161d2d2762dad9ad7748912a1bb533373131ce1', 'icons/ingredients.png', 170, 'png'],
  ['ae5cd29a1d79da29c821c307633fe9c5c405fb74', 'icons/hygienic.png', 170, 'png'],
  ['0bea47f45bc7d2c3a8812910316139d9962d1f65', 'icons/delivery.png', 170, 'png'],
  ['272a0362492e785fa1384dbd28501c65cd66a1b9', 'icons/secure.png', 170, 'png'],
  ['ccc8b34ba1003b561eb7e490f3645e9e13a397eb', 'icons/gifting.png', 170, 'png'],

  // Promo banner
  ['3fac8b5513796582f5c12843ffd8e659e96613c4', 'promo/crafted-fresh.webp', 1600, 'webp'],

  // Products (two shots each: primary + hover)
  ['03e1e9f73715c0374b74ab7dbfc84d9b88405550', 'products/almond-ball-1.webp', 600, 'webp'],
  ['cc9b79f039b0e2bf1991d7a71aeafb9c52652e7c', 'products/almond-ball-2.webp', 600, 'webp'],
  ['e68453f996ced19c44d2a432541ca66ec4fd9005', 'products/almond-bite-1.webp', 600, 'webp'],
  ['004fe9af64f67c9ed766a9c917552a4b5a90a2d2', 'products/almond-bite-2.webp', 600, 'webp'],
  ['16fc5b3d1c487ff008b09360bb743cc00d03bc8d', 'products/anjeer-gulab-1.webp', 600, 'webp'],
  ['afba431125db931e2cfe99d72aa8fdb7e58ddee4', 'products/anjeer-gulab-2.webp', 600, 'webp'],
  ['47020521ae50b659dd70ef1d8ad1c1404025d3d0', 'products/kaju-kalash-1.webp', 600, 'webp'],
  ['0913084134ed5c0f4dff30be92f6dc198c45f8f7', 'products/kaju-kalash-2.webp', 600, 'webp'],
  ['b2ac7c7e8b9e8c43d095e1fabf4abfe927611928', 'products/kaju-gujiya-1.webp', 600, 'webp'],
  ['c5dac87815bd53abaf12e8e5c1118ca6d360685b', 'products/kaju-gujiya-2.webp', 600, 'webp'],
  ['aabd15c36caf7b0d4984481772d987075c2c9fb5', 'products/kaju-honey-bhog-1.webp', 600, 'webp'],
  ['4f45e76d74546274c0135124c332ec929ce38ef4', 'products/kaju-honey-bhog-2.webp', 600, 'webp'],
  ['a4c16f71ec71caa342e1c2a1aed289685cf1559b', 'products/anjeer-patra-1.webp', 600, 'webp'],
  ['c5f907073d52d153ee1a915f7fea7be944522c25', 'products/anjeer-patra-2.webp', 600, 'webp'],
  ['84f50d819c215407692230d28ad2ab5562f4c4ac', 'products/kaju-modak-1.webp', 600, 'webp'],
  ['6bc501587bc5f9c566f2d2075eda7d238c0548ee', 'products/kaju-modak-2.webp', 600, 'webp'],
  ['41104fd7fb76dec5b960383511d109faff189444', 'products/kesar-modak-1.webp', 600, 'webp'],
  ['0f848f98e59c82f52dfef764c4cf999dc74feb88', 'products/kesar-modak-2.webp', 600, 'webp'],
  ['7ccfb770fc7d0d8131a5bd20e295e5bdeb7630c1', 'products/khoya-modak-1.webp', 600, 'webp'],
  ['ff1e6c50baf407c9d3d013c8270058574f489e3b', 'products/khoya-modak-2.webp', 600, 'webp'],
  ['849f39b2bc988c40ff8797e6f2b107a5b3187cf4', 'products/bundi-modak-1.webp', 600, 'webp'],
  ['c47be58df4401466ae8ceb2b29f1102498904ef5', 'products/bundi-modak-2.webp', 600, 'webp'],
  ['b7d72cceb011f67a66eff58897b00962215211c8', 'products/rock-salt-makhana.webp', 600, 'webp'],
  ['bf049f25ad3c1699cc16fc3782bf19d299868299', 'products/pudina-makhana.webp', 600, 'webp'],
  ['72fd101e79037ce4eeab4fae97cfa57730f46959', 'products/lemon-chilli-makhana.webp', 600, 'webp'],
  ['100f23cae295b9b989623e67f5af96e38204663f', 'products/black-pepper-makhana.webp', 600, 'webp'],
  ['6db85982506a087ca093610b4e1cee4586cf62a1', 'products/ragi-chipstix.webp', 600, 'webp'],
  ['1bfd086f80436dd74aedbae4b579e4b2ee81345b', 'products/makhana-chips.webp', 600, 'webp'],
  ['b5c5bcb71901fc1a82356d7ab0ee5037c26f780b', 'products/malai-ghewar.webp', 600, 'webp'],
  ['6cd960702c735e164f3ad398274a8642a1f7a204', 'products/maal-puda.webp', 600, 'webp'],
  ['fa62ea350b942f0fa9eb751784c8ae1be034cd29', 'products/coconut-burfi.webp', 600, 'webp'],
  ['191f07f79d7085d0128cc56624d9b22bfa0c2149', 'products/chena-toast.webp', 600, 'webp'],

  // Gifting
  ['6a8909d261ef30c107e1ca924804413ded48f47e', 'gifting/assorted-sweets.webp', 800, 'webp'],
  ['f21954cac54806430c1d16e2039a0cbba58bd475', 'gifting/dry-fruit-boxes.webp', 800, 'webp'],
  ['2a063d1d230bbaf6c9a8dcddc78a154a170bff72', 'gifting/curated-combos.webp', 800, 'webp'],
  ['fc16da051d052bce11508878b11eb6c46c9dad8c', 'gifting/corporate.webp', 800, 'webp'],
  ['3dcf25cf0a1bd44ef9b75c821ed936b8f3faa99d', 'gifting/wedding.webp', 800, 'webp'],
  ['098308f191f07180f739fd3f6f91732eb61308b7', 'icons/logo-printing.png', 200, 'png'],
  ['ab023d1f2bc9cef3a942989b3a0750b390fd9e19', 'icons/theme-boxes.png', 200, 'png'],
  ['d812c464b440c328d135e64aeb38ee5b25be23bb', 'icons/volume-pricing.png', 200, 'png'],
  ['2db446f180f8b3775ca190f4cd4c4d2b1d1dfa37', 'icons/step-select.png', 160, 'png'],
  ['33880064c9840144dd166ee18967c8811482e922', 'icons/step-personal.png', 160, 'png'],
  ['ae95629dd82eb37a3377bdd1230cfc1f51e10d51', 'icons/step-bulk.png', 160, 'png'],
  ['1eb31a482a6cd255b1915898916949cbc25471e5', 'icons/step-delivery.png', 160, 'png'],

  // Contact / footer
  ['3fd2a5f71490a315d4d19be9c4b30b1e07d638cf', 'contact/map.webp', 1600, 'webp'],
  ['15d459562cee6086dbe487c96f3ed8d6018f0a85', 'icons/help-faq.png', 160, 'png'],
  ['842ab4adb4c44b50cc350405a2f8bbe0d7528c56', 'icons/help-assist.png', 160, 'png'],
  ['c87755132a905da1b1e411ac6669464ff00dc343', 'icons/help-stores.png', 160, 'png'],
];

let total = 0;
for (const [hash, out, width, fmt, crop] of A) {
  const dest = path.join(OUT, out);
  await mkdir(path.dirname(dest), { recursive: true });
  let img = sharp(path.join(SRC, hash), { limitInputPixels: false }).rotate();
  if (crop) img = img.extract(crop);
  img = img.resize({ width, withoutEnlargement: true });
  img = fmt === 'png' ? img.png({ compressionLevel: 9, palette: false }) : img.webp({ quality: 80 });
  await img.toFile(dest);
  const { size } = await stat(dest);
  total += size;
  console.log(`${out.padEnd(42)} ${(size / 1024).toFixed(0).padStart(5)} KB`);
}
console.log(`\n${A.length} files, ${(total / 1024 / 1024).toFixed(2)} MB total`);
