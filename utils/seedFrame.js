// The seed frame of a shot, given the files in public/frames: the stock photo (.jpg)
// wins over the pixel-art (.png); with neither, the shot has no frame yet.
const EXTENSIONS = ['jpg', 'png'];

function seedFrame(slug, files) {
  const ext = EXTENSIONS.find((e) => files.includes(`${slug}.${e}`));
  return ext ? `/frames/${slug}.${ext}` : null;
}

export default seedFrame;
