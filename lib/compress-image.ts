import imageCompression from "compressorjs";

export async function compressImage(file: File): Promise<File> {
  return new Promise((resolve, reject) => {
    imageCompression(file, {
      quality: 0.8,
      maxWidth: 1200,
      maxHeight: 1200,
      success(result) {
        const compressedFile = new File([result], file.name, {
          type: result.type || file.type,
          lastModified: Date.now(),
        });

        resolve(compressedFile);
      },
      error(error) {
        reject(error);
      },
    });
  });
}
