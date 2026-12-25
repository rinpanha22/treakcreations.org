// Downloads the website photos from the current Wix site into site/images/
// Run once, while the Wix site is still online:  node get-photos.mjs   (Node 18 or newer)
import { mkdir, writeFile } from 'node:fs/promises';

const photos = [
  // file name, Wix photo id, width, height
  ['workshop-team.jpg', 'd294e1_418737ec45f840249c1faa4850a0c12b~mv2.png', 1600, 900],
  ['wrap-dress.jpg', 'd294e1_1dc88bd89c384ca389ca84373508912d~mv2.jpg', 900, 1200],
  ['short-sleeved-shirt.jpg', 'd294e1_9ec8bf389acf4147b6ba37fdff9798df~mv2.jpg', 900, 1200],
  ['striped-dungarees.jpg', 'd294e1_d4e432cef7164beb827af78a7c2b038e~mv2.jpg', 900, 1200],
  ['apron.jpg', 'd294e1_3731970a351d45589134280c07d74a17~mv2.png', 900, 1600],
  ['tote-bag-finished.jpg', 'a84a6c_959514cbe529440a825f64ab80b1b07e~mv2.jpg', 900, 1200],
  ['class-tea-break.jpg', 'a84a6c_69d3d87d468a4623bfb3e5ca0dac263d~mv2.jpg', 1400, 1050],
  ['class-at-machine.jpg', 'd294e1_d0126c3d2bfc4c09aef7a65ae6522845~mv2.jpg', 1600, 1200],
  ['class-learning.jpg', 'a84a6c_54f91e7ad82a4986b479cef89c4d119b~mv2.jpg', 900, 1200],
  ['walk-red-road.jpg', 'd294e1_b3d4ddaf6d6940528e62aab6738fdf51~mv2.jpg', 1200, 1600],
  ['walk-pagoda-talk.jpg', 'd294e1_0ce9abbab3554c0baf5d3d3b2bca7f9d~mv2.jpg', 1200, 1600],
  ['walk-temple.jpg', 'd294e1_adff8258508a406eac479cee472de4d5~mv2.jpeg', 900, 1600],
  ['shop-path.jpg', 'a84a6c_9e613aac9c5d42d3bb4d516e3c4f5d31~mv2.jpg', 1600, 1200],
  ['shop-front.jpg', 'a84a6c_c6a628febe1d448d977600486a6c79cb~mv2.jpg', 1600, 1200],
  ['shop-opening-team.jpg', 'a84a6c_696d1fb809114843b9a5531b41dcd306~mv2.jpg', 1600, 1200],
  ['school-gate.jpg', 'd294e1_3916ae55a6ce494686c544cc6901c8f8~mv2.jpg', 1000, 1476],
  ['salin.jpg', 'd294e1_bd1b2839f4cc40d78cf3b10c8d239f26~mv2.png', 286, 406],
  ['laura.jpg', 'd294e1_81425356e9af4b85837f763dc9da1b8f~mv2.png', 175, 262],
  ['logo-original.jpg', 'a84a6c_f72f548c035a4a6e83666fed82e7d78a~mv2.jpg', 1000, 992],
];

const folder = new URL('./site/images/', import.meta.url);
await mkdir(folder, { recursive: true });
let failed = 0;
for (const [name, id, w, h] of photos) {
  const url = `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_85/${name}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = Buffer.from(await res.arrayBuffer());
    await writeFile(new URL(name, folder), data);
    console.log(`ok      ${name}  ${Math.round(data.length / 1024)} KB`);
  } catch (err) {
    failed++;
    console.log(`FAILED  ${name}  ${err.message}`);
  }
}
console.log(failed ? `${failed} photo(s) failed.` : 'All photos downloaded.');
process.exitCode = failed ? 1 : 0;
