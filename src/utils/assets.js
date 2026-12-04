const imageModules = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
});

export function getImageAsset(filename) {
  const key = `../assets/images/${filename}`;
  return imageModules[key] ?? null;
}
