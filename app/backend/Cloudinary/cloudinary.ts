import imageCompression from "browser-image-compression";

const cloudName = import.meta.env.VITE_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_UPLOAD_PRESET;

const uploadImage = async (file: File) => {
  if (!file.type.startsWith("image/")) {
    throw new Error("El archivo debe ser una imagen");
  }

  // Comprimir
  const compressedFile = await imageCompression(file, {
    maxSizeMB: 0.3,
    maxWidthOrHeight: 1600,
    useWebWorker: true,
    fileType: "image/webp",
  });

  const formData = new FormData();
  formData.append("file", compressedFile);
  formData.append("upload_preset", uploadPreset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!res.ok) {
    throw new Error("Error subiendo imagen");
  }

  const data = await res.json();

  return {
    url: data.secure_url as string,
    public_id: data.public_id as string,
    width: data.width as number,
    height: data.height as number,
  };
};

export type DeleteImagesInput = {
  public_id: string;
  carroceria_usada_id: string;
};

export type DeleteImageItemStatus =
  | "deleted"
  | "already_absent"
  | "not_registered"
  | "wrong_carroceria"
  | "ambiguous_record"
  | "cloudinary_error"
  | "not_processed"
  | "timeout";

export type DeleteImageItemResult = {
  public_id: string;
  status: DeleteImageItemStatus;
};

export type DeleteImagesResponse = {
  results: DeleteImageItemResult[];
  summary: { succeeded: number; failed: number };
};

const DELETE_IMAGES_ENDPOINT = "/.netlify/functions/delete-image";
const CLOUDINARY_SUCCESS_STATUSES: ReadonlySet<DeleteImageItemStatus> =
  new Set(["deleted", "already_absent"]);

function getGoogleAccessToken(): string {
  const raw = localStorage.getItem("google_auth_token");
  if (!raw) {
    throw new Error("No hay sesión de Google activa");
  }
  try {
    const token = JSON.parse(raw) as { access_token?: string };
    if (!token.access_token) {
      throw new Error("No hay token de acceso de Google");
    }
    return token.access_token;
  } catch {
    throw new Error("No hay token de acceso de Google");
  }
}

const isCloudinarySuccess = (status: DeleteImageItemStatus): boolean =>
  CLOUDINARY_SUCCESS_STATUSES.has(status);

/**
 * Elimina imágenes vía Netlify Function (el API Secret nunca sale del servidor).
 * Devuelve resultado individual por public_id.
 */
const deleteImages = async (
  images: DeleteImagesInput[],
): Promise<DeleteImagesResponse> => {
  if (!images || images.length === 0) {
    throw new Error("No hay imágenes para eliminar");
  }

  const accessToken = getGoogleAccessToken();

  let res: Response;
  try {
    res = await fetch(DELETE_IMAGES_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ images }),
    });
  } catch {
    throw new Error("No se pudo contactar con el servidor de eliminación");
  }

  const data = (await res.json().catch(() => null)) as
    | DeleteImagesResponse
    | { code?: string; error?: string }
    | null;

  if (!res.ok) {
    const message =
      data && "error" in data && data.error
        ? data.error
        : "Error eliminando imágenes";
    throw new Error(message);
  }

  if (!data || !Array.isArray((data as DeleteImagesResponse).results)) {
    throw new Error("Respuesta inválida del servidor de eliminación");
  }

  return data as DeleteImagesResponse;
};

export { uploadImage, deleteImages, isCloudinarySuccess };
