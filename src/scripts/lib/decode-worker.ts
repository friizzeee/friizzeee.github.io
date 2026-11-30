/**
 * Décode les images du plan-séquence hors de la page (scripts/modules/take.ts) et renvoie l'image prête à dessiner.
 * Safari décode un createImageBitmap(blob) sur le fil qui l'appelle : ici, ce n'est plus celui du défilement.
 * Échec (format, mémoire) : `bmp` vaut null, la page décode elle-même.
 */
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<{ id: number; blob: Blob }>) => void) | null;
  postMessage(message: { id: number; bmp: ImageBitmap | null }, transfer?: Transferable[]): void;
};

scope.onmessage = ({ data: { id, blob } }) => {
  createImageBitmap(blob).then(
    (bmp) => scope.postMessage({ id, bmp }, [bmp]),
    () => scope.postMessage({ id, bmp: null }),
  );
};
