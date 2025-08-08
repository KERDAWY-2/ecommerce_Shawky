"use server";

export async function uploadImageToImgBB(file: File): Promise<string> {
  const apiKey = process.env.CLIENT_IMAGE_API_KEY;
  if (!apiKey) throw new Error("Missing ImgBB API key");

  const formData = new FormData();
  const buffer = await file.arrayBuffer();
  const base64Image = Buffer.from(buffer).toString("base64");

  formData.append("image", base64Image);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData as FormData,
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.error?.message || "Failed to upload to ImgBB");
  }

  return data.data.url;
}

export async function uploadMultipleImagesToImgBB(
  files: File[]
): Promise<string[]> {
  const uploadPromises = files.map(uploadImageToImgBB);

  return await Promise.all(uploadPromises);
}
